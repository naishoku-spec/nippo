(function (global) {
    'use strict';

    const TYPE_IDS = Object.freeze(Array.from({ length: 9 }, (_, index) => `type-${index + 1}`));
    const PAGES = Object.freeze({
        'saitai-box': {
            title: '臍帯箱',
            typeNames: Object.fromEntries(TYPE_IDS.map((id, index) => [id, `種類${index + 1}`]))
        },
        'saitai-box-kiri': { title: '桐製臍帯箱', typeNames: { 'type-1': '鶴亀社名無し' } }
    });
    const MAX_COUNT = 999_999_999;
    const NAME_LIMIT = 40;
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2199;
    const RECORD_LABELS = {
        completed: '完成品',
        stockUsed: '在庫使用数',
        defects: '不良',
        finishedDefects: '完成不良',
        rework: '削り直し'
    };
    const PRODUCT_RECORDS = ['completed', 'stockUsed'];
    const ADJUSTMENT_RECORDS = ['defects', 'finishedDefects', 'rework'];
    const RECORDS = ['completed', 'defects', 'finishedDefects', 'stockUsed', 'rework'];
    const MONTH_TOTAL_RECORDS = RECORDS.filter(record => record !== 'finishedDefects');
    const sum = counts => Object.values(counts).reduce((total, count) => total + count, 0);
    const isCount = value => Number.isInteger(value) && value >= 0 && value <= MAX_COUNT;
    const isEntryId = value => typeof value === 'string' && /^entry-[a-z0-9-]{1,64}$/.test(value);
    const cleanName = value => typeof value === 'string' ? value.trim().slice(0, NAME_LIMIT) : '';
    const dateKey = (year, month, day) => `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

    function isDateKey(value) {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const [year, month, day] = value.split('-').map(Number);
        return year >= MIN_YEAR && year <= MAX_YEAR && month >= 1 && month <= 12
            && day >= 1 && day <= daysInMonth(year, month);
    }

    function normalizeCounts(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
        return Object.fromEntries(Object.entries(value).filter(([day, count]) => isDateKey(day) && isCount(count)));
    }

    const isTypeMode = mode => mode === 'completed' || mode === 'stockUsed';
    const stockBalance = (offset, used) => offset === null ? null : offset - used;
    const isLegacyPlanRef = value => typeof value === 'string' && value.length > 0 && value.length <= 160;

    function productNames(types, page) {
        return Object.fromEntries(Object.entries(PAGES[page].typeNames).map(([id, fallback]) =>
            [id, cleanName(types?.[id]?.name) || fallback]));
    }

    function normalizeExtraEntries(value, records) {
        const days = {};
        for (const [day, entries] of Object.entries(value ?? {})) {
            if (!isDateKey(day)) continue;
            const valid = {};
            for (const [id, entry] of Object.entries(entries ?? {})) {
                if (!isEntryId(id)) continue;
                const counts = Object.fromEntries(records.filter(record => isCount(entry?.[record])).map(record => [record, entry[record]]));
                if (!Object.keys(counts).length) continue;
                const source = entry.legacyFinishedDefect;
                if (isCount(counts.finishedDefects) && TYPE_IDS.includes(source?.typeId) && isEntryId(source?.id) && isLegacyPlanRef(source?.ref)) {
                    counts.legacyFinishedDefect = { typeId: source.typeId, id: source.id, ref: source.ref };
                }
                valid[id] = counts;
            }
            if (Object.keys(valid).length) days[day] = valid;
        }
        return days;
    }

    function importFinishedDefects(extraEntries, types, typeIds) {
        // Carry the retired plan-linked records into the daily log without changing their dates or counts.
        for (const typeId of typeIds) {
            for (const [id, entry] of Object.entries(types?.[typeId]?.finishedDefects ?? {})) {
                if (!isEntryId(id) || !isDateKey(entry?.day) || !isLegacyPlanRef(entry?.ref) || !isCount(entry?.count)) continue;
                const entries = extraEntries[entry.day] ??= {};
                let slot = id;
                let n = 0;
                while (Object.hasOwn(entries, slot)) {
                    const source = entries[slot].legacyFinishedDefect;
                    if (source?.typeId === typeId && source.id === id) break;
                    slot = `entry-old-${++n}-${id.slice(-48)}`;
                }
                if (!Object.hasOwn(entries, slot)) {
                    entries[slot] = { finishedDefects: entry.count, legacyFinishedDefect: { typeId, id, ref: entry.ref } };
                }
            }
        }
    }

    function recordOwner(data, mode, id) {
        if (isTypeMode(mode) && Object.hasOwn(data.types, id)) return data.types[id];
        if (ADJUSTMENT_RECORDS.includes(mode)) return data;
    }
    const entryCount = (owner, mode, day, entryId) => entryId ? owner.extraEntries[day]?.[entryId]?.[mode] : owner[mode][day];

    function recordCounts(owner, mode) {
        const extraDays = Object.keys(owner.extraEntries);
        if (!extraDays.length) return owner[mode];
        const counts = { ...owner[mode] };
        for (const day of extraDays) {
            for (const entry of Object.values(owner.extraEntries[day])) {
                if (entry[mode] !== undefined) counts[day] = (counts[day] ?? 0) + entry[mode];
            }
        }
        return counts;
    }

    const stockUsedTotal = type => sum(recordCounts(type, 'stockUsed'));
    const withStockBalance = type => ({ ...type, stock: stockBalance(type.stockOffset, stockUsedTotal(type)) });

    function normalizeType(type, name) {
        const normalized = {
            name,
            completed: normalizeCounts(type?.completed),
            stockUsed: normalizeCounts(type?.stockUsed),
            extraEntries: normalizeExtraEntries(type?.extraEntries, PRODUCT_RECORDS)
        };
        const used = stockUsedTotal(normalized);
        const savedStock = Number.isSafeInteger(type?.stock) ? type.stock : null;
        const hadAutomaticStock = Array.isArray(type?.stockSurplusPlans) && type.stockSurplusPlans.length > 0;
        // Preserve the last saved balance, including any surplus already credited under the old rules.
        const stockOffset = Number.isSafeInteger(type?.stockOffset) && !(hadAutomaticStock && savedStock !== null)
            ? type.stockOffset : savedStock === null ? null : savedStock + used;
        return { ...normalized, stockOffset, stock: stockBalance(stockOffset, used) };
    }

    function normalize(value, page = 'saitai-box') {
        const rawTypes = value?.types;
        const names = productNames(rawTypes, page);
        const extraEntries = normalizeExtraEntries(value?.extraEntries, ADJUSTMENT_RECORDS);
        importFinishedDefects(extraEntries, rawTypes, Object.keys(names));
        // Keep empty collections in the merge baseline, even when Firebase omits them.
        return {
            unfinishedOffset: Number.isSafeInteger(value?.unfinishedOffset) ? value.unfinishedOffset : 0,
            types: Object.fromEntries(Object.entries(names).map(([id, name]) => [id, normalizeType(rawTypes?.[id], name)])),
            defects: normalizeCounts(value?.defects),
            finishedDefects: normalizeCounts(value?.finishedDefects),
            rework: normalizeCounts(value?.rework),
            extraEntries
        };
    }

    function unfinishedTotal(data) {
        const completed = Object.values(data.types).reduce((total, type) => total + sum(recordCounts(type, 'completed')), 0);
        return data.unfinishedOffset - completed - sum(recordCounts(data, 'defects')) + sum(recordCounts(data, 'rework'));
    }

    function setUnfinishedTotal(data, count) {
        const current = unfinishedTotal(data);
        if (!isCount(count) || count === current) return data;
        // A manual correction changes the balance without rewriting any daily records.
        return { ...data, unfinishedOffset: data.unfinishedOffset + (count - current) };
    }

    const withType = (data, id, type) => ({ ...data, types: { ...data.types, [id]: type } });

    function setStock(data, id, count) {
        if (!Object.hasOwn(data.types, id) || (count !== null && !isCount(count))) return data;
        const type = data.types[id];
        if (count === type.stock) return data;
        const stockOffset = count === null ? null : count + stockUsedTotal(type);
        return withType(data, id, { ...type, stock: count, stockOffset });
    }

    function getCounts(data, mode, id) {
        const owner = recordOwner(data, mode, id);
        if (owner) return recordCounts(owner, mode);
    }

    function stockUsageError(type, previous, count) {
        const difference = (count ?? 0) - (previous ?? 0);
        if (type.stock === null) return difference > 0 ? '先にこの製品の在庫数を入力してください' : '';
        const remaining = type.stock - difference;
        if (difference > 0 && remaining < 0) return '在庫数が足りません。使用数を確認してください';
        return remaining > MAX_COUNT ? '訂正後の在庫数が入力できる上限を超えます' : '';
    }

    function setExtraEntry(owner, day, entryId, entry) {
        const extraEntries = { ...owner.extraEntries };
        const entries = { ...extraEntries[day] };
        if (entry) entries[entryId] = entry;
        else delete entries[entryId];
        if (Object.keys(entries).length) extraEntries[day] = entries;
        else delete extraEntries[day];
        return { ...owner, extraEntries };
    }

    function setEntryCount(owner, mode, day, entryId, count) {
        if (!entryId) {
            const counts = { ...owner[mode] };
            if (count === null) delete counts[day];
            else counts[day] = count;
            return { ...owner, [mode]: counts };
        }
        const entry = { ...owner.extraEntries[day]?.[entryId] };
        if (count === null) {
            delete entry[mode];
            if (mode === 'finishedDefects') delete entry.legacyFinishedDefect;
        } else entry[mode] = count;
        return setExtraEntry(owner, day, entryId, Object.keys(entry).length ? entry : null);
    }

    function setDailyCount(data, mode, id, day, count, entryId = '') {
        if (!isDateKey(day) || (count !== null && !isCount(count)) || (entryId !== '' && !isEntryId(entryId))) return data;
        const before = recordOwner(data, mode, id);
        if (!before) return data;
        const previous = entryCount(before, mode, day, entryId) ?? null;
        if (previous === count || (mode === 'stockUsed' && stockUsageError(before, previous, count))) return data;
        const owner = setEntryCount(before, mode, day, entryId, count);
        if (!isTypeMode(mode)) return owner;
        return withType(data, id, mode === 'stockUsed' ? withStockBalance(owner) : owner);
    }

    function removeDailyEntry(data, mode, id, day, entryId) {
        if (!isDateKey(day) || !isEntryId(entryId)) return data;
        const before = recordOwner(data, mode, id);
        if (!before?.extraEntries[day]?.[entryId]) return data;
        const owner = setExtraEntry(before, day, entryId, null);
        return isTypeMode(mode) ? withType(data, id, withStockBalance(owner)) : owner;
    }

    function removeVisibleEntry(data, id, day, entryId) {
        if (!Object.hasOwn(data.types, id)) return data;
        const next = removeDailyEntry(data, 'completed', id, day, entryId);
        return removeDailyEntry(next, 'defects', id, day, entryId);
    }

    function rebaseExtraEntries(base, local, remote, reapplyDraft) {
        const merged = { ...remote };
        for (const day of new Set([...Object.keys(base), ...Object.keys(local)])) {
            const before = base[day] ?? {};
            const draft = local[day] ?? {};
            const latest = remote[day] ?? {};
            const entries = { ...latest };
            for (const id of new Set([...Object.keys(before), ...Object.keys(draft)])) {
                // Removing the last value from a row must not erase a concurrent value in another column.
                const entry = reapplyDraft(before[id] ?? {}, draft[id] ?? {}, latest[id] ?? {});
                if (Object.keys(entry).length) entries[id] = entry;
                else delete entries[id];
            }
            if (Object.keys(entries).length) merged[day] = entries;
            else delete merged[day];
        }
        return merged;
    }

    function rebaseBoxDraft(base, local, remote, reapplyDraft) {
        const merged = reapplyDraft(base, local, remote);
        merged.extraEntries = rebaseExtraEntries(base.extraEntries, local.extraEntries, remote.extraEntries, reapplyDraft);
        for (const [id, type] of Object.entries(merged.types)) {
            const extraEntries = rebaseExtraEntries(base.types[id].extraEntries, local.types[id].extraEntries,
                remote.types[id].extraEntries, reapplyDraft);
            merged.types[id] = withStockBalance({ ...type, extraEntries });
        }
        return merged;
    }

    function mount(root, { database, path, page = 'saitai-box', sharedSync = global.SharedSync, now = new Date(), isHoliday = () => false }) {
        const { title, typeNames } = PAGES[page];
        const typeIds = Object.keys(typeNames);
        const normalizePage = value => normalize(value, page);
        const storageKey = path.split('/').pop();
        const snapshotKey = `${storageKey}_server_snapshot`;
        const doc = root.ownerDocument;
        root.replaceChildren(doc.getElementById('saitai-box-page-template').content.cloneNode(true));
        const $ = selector => root.querySelector(selector);
        const pageSwitch = $('[data-saitai-page-switch]');
        const yearSelect = $('[data-saitai-year]');
        const monthSelect = $('[data-saitai-month]');
        const typeTabs = $('[data-saitai-types]');
        const stockLabel = $('[data-saitai-stock-label]');
        const unfinishedInput = $('[data-saitai-edit="unfinished"]');
        const stockInput = $('[data-saitai-edit="stock"]');
        const summaryInputs = [unfinishedInput, stockInput];
        const status = $('[data-saitai-status]');
        const logStatus = $('[data-saitai-log-status]');
        const logTable = $('table');
        const header = logTable.tHead.rows[0];
        const footer = logTable.tFoot.rows[0];
        const rows = $('tbody');

        root.setAttribute('aria-label', title);
        unfinishedInput.id = `${page}-unfinished`;
        stockInput.id = `${page}-stock`;
        $('[data-saitai-total-label]').textContent = `無地${title}残数`;
        typeTabs.toggleAttribute('data-single-type', typeIds.length === 1);

        const otherPage = page === 'saitai-box' ? 'saitai-box-kiri' : 'saitai-box';
        pageSwitch.href = `index.html?view=${otherPage}`;
        pageSwitch.textContent = `${PAGES[otherPage].title}へ`;
        pageSwitch.dataset.saitaiPageLink = otherPage;

        let data = normalizePage(sharedSync?.readLocalJson(snapshotKey, null).value);
        const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(now);
        let [year, month] = today.split('-').map(Number);
        let typeId = typeIds[0];
        const dayRows = new Map();
        let message = '';
        let saved = false;
        let hasConfirmedData = false;
        let sync;

        const canEdit = () => Boolean(hasConfirmedData && sync?.isReady() && sharedSync.canWrite());
        const setText = (element, value) => {
            if (element.textContent !== value) element.textContent = value;
        };
        const setInput = (input, value, force) => {
            if (!force && input === doc.activeElement && (input.value !== input.defaultValue || input.validity.badInput)) return;
            const text = String(value ?? '');
            if (input.value !== text || input.validity.badInput) input.value = text;
            if (input.defaultValue !== text) input.defaultValue = text;
        };

        const fieldLabel = record => `<span class="saitai-box-field-label" data-saitai-field-label="${record}" aria-hidden="true">${RECORD_LABELS[record]}</span>`;

        function dailyFields(day, label, entryId = '') {
            return RECORDS.map((record, i) => {
                const input = `<input type="number" inputmode="numeric" min="0" max="${MAX_COUNT}" step="1" data-saitai-edit="daily" data-saitai-daily-mode="${record}" data-date="${day}" data-saitai-entry="${entryId}" aria-label="${label} ${RECORD_LABELS[record]}" autocomplete="off" disabled>`;
                const caption = fieldLabel(record);
                if (i) return `<td>${caption}${input}</td>`;
                const action = entryId
                    ? `<button type="button" class="saitai-box-entry-action" data-saitai-remove-entry="${entryId}" data-date="${day}" title="記入枠を削除" disabled><span aria-hidden="true">×</span></button>`
                    : `<button type="button" class="saitai-box-entry-action" data-saitai-add-day="${day}" aria-label="${label}の記入枠を追加" title="記入枠を追加" disabled><span aria-hidden="true">+</span></button>`;
                return `<td class="saitai-box-entry-column">${caption}<div class="saitai-box-entry-controls">${action}${input}</div></td>`;
            }).join('');
        }

        function renderExtraRows(editable) {
            const productEntries = data.types[typeId].extraEntries;
            for (const [day, { row, label, button, extras, drafts }] of dayRows) {
                button.disabled = !editable;
                // Combine saved fields by slot ID without pairing or renumbering the underlying records.
                const ids = new Set([...Object.keys(productEntries[day] ?? {}), ...Object.keys(data.extraEntries[day] ?? {}), ...drafts]);
                for (const [id, extra] of extras) {
                    if (extra.contains(doc.activeElement)) ids.add(id);
                    if (ids.has(id)) continue;
                    extra.remove();
                    extras.delete(id);
                }
                let previous = row;
                let number = 2;
                for (const id of [...ids].sort()) {
                    let extra = extras.get(id);
                    if (!extra) {
                        extra = doc.createElement('tr');
                        extra.className = `${row.className} saitai-box-extra-row`;
                        extra.innerHTML = `<td class="saitai-box-entry-number" aria-hidden="true"></td>${dailyFields(day, label, id)}`;
                        extras.set(id, extra);
                    }
                    if (extra.previousElementSibling !== previous) previous.after(extra);
                    setText(extra.firstElementChild, `${number}枠目`);
                    const remove = extra.querySelector('[data-saitai-remove-entry]');
                    remove.disabled = !editable;
                    remove.setAttribute('aria-label', `${label} ${number}枠目を削除`);
                    for (const input of extra.querySelectorAll('input')) {
                        const name = `${label} ${number}枠目 ${RECORD_LABELS[input.dataset.saitaiDailyMode]}`;
                        if (input.getAttribute('aria-label') !== name) input.setAttribute('aria-label', name);
                    }
                    previous = extra;
                    number++;
                }
            }
        }

        function renderValues(force = false) {
            const type = data.types[typeId];
            logTable.setAttribute('aria-label', hasConfirmedData ? type.name : title);
            const stockOutOfRange = hasConfirmedData && type.stock !== null && !isCount(type.stock);
            const text = message || (!sync ? '共有データに接続できません' : sync.isPaused() ? '保存を保留中' :
                !hasConfirmedData ? '共有データを読み込み中' : stockOutOfRange ? '在庫数が範囲外です。在庫数や使用記録を確認してください'
                    : sync.getPending() ? '保存中' : saved ? '保存済み' : '');
            setText(status, text);
            status.classList.toggle('is-error', Boolean(message || stockOutOfRange));
            logStatus.hidden = !text;
            if (!hasConfirmedData) return;

            const editable = canEdit();
            const unfinished = unfinishedTotal(data);
            setInput(unfinishedInput, unfinished, force);
            unfinishedInput.classList.toggle('is-negative', unfinished < 0);
            setText(stockLabel, `${type.name}在庫数`);
            setInput(stockInput, type.stock, force);
            stockInput.classList.toggle('is-negative', stockOutOfRange);
            for (const input of summaryInputs) input.disabled = !editable;

            renderExtraRows(editable);
            const totals = Object.fromEntries(MONTH_TOTAL_RECORDS.map(record => [record, 0]));
            for (const input of rows.querySelectorAll('input')) {
                const record = input.dataset.saitaiDailyMode;
                const count = entryCount(recordOwner(data, record, typeId), record, input.dataset.date, input.dataset.saitaiEntry);
                setInput(input, count, force);
                input.disabled = !editable;
                if (Object.hasOwn(totals, record)) totals[record] += count ?? 0;
            }
            for (const total of footer.querySelectorAll('[data-saitai-month-total]')) {
                setText(total, totals[total.dataset.saitaiMonthTotal].toLocaleString('ja-JP'));
            }

            for (const button of typeTabs.children) {
                const name = data.types[button.dataset.saitaiType].name;
                setText(button.firstElementChild, name);
                button.title = name;
                button.disabled = false;
                button.setAttribute('aria-pressed', String(button.dataset.saitaiType === typeId));
            }
            typeTabs.setAttribute('aria-busy', 'false');
        }

        function renderPage() {
            yearSelect.value = year;
            monthSelect.value = month;
            $('[data-saitai-month-step="-1"]').disabled = year === MIN_YEAR && month === 1;
            $('[data-saitai-month-step="1"]').disabled = year === MAX_YEAR && month === 12;

            const days = [];
            for (let day = 1; day <= daysInMonth(year, month); day++) {
                const key = dateKey(year, month, day);
                const date = new Date(year, month - 1, day);
                const weekday = date.getDay();
                const weekend = weekday === 0 || isHoliday(date) ? 'weekend-sun' : weekday === 6 ? 'weekend-sat' : '';
                const label = `${month}/${day}`;
                days.push(`<tr class="${weekend}${key === today ? ' saitai-box-today' : ''}">
                    <td class="saitai-box-date-cell">
                        <time datetime="${key}"${key === today ? ' aria-current="date"' : ''}>${label}</time>
                    </td>
                    ${dailyFields(key, label)}
                </tr>`);
            }
            dayRows.clear();
            rows.innerHTML = days.join('');
            for (const row of rows.children) {
                const time = row.querySelector('time');
                dayRows.set(time.dateTime, {
                    row,
                    label: time.textContent,
                    button: row.querySelector('[data-saitai-add-day]'),
                    drafts: new Set(),
                    extras: new Map()
                });
            }
            renderValues(true);
        }

        function saveData(next) {
            if (next === data) return;
            data = next;
            sync.save(data);
        }

        function commitInput(input) {
            if (!input?.dataset?.saitaiEdit || !root.contains(input) || !canEdit()) return;
            if (input.value === input.defaultValue && !input.validity.badInput) return;
            const field = input.dataset.saitaiEdit;
            const number = input.value === '' ? null : Number(input.value);
            let next = data;
            if (!input.validity.valid || (field === 'unfinished' && number === null) || (number !== null && !isCount(number))) {
                message = '0以上の整数を入力してください';
            } else {
                message = '';
                if (field === 'unfinished') next = setUnfinishedTotal(data, number);
                else if (field === 'stock') next = setStock(data, typeId, number);
                else if (field === 'daily') {
                    const record = input.dataset.saitaiDailyMode;
                    const day = input.dataset.date;
                    const entryId = input.dataset.saitaiEntry;
                    if (record === 'stockUsed') {
                        const type = data.types[typeId];
                        message = stockUsageError(type, entryCount(type, record, day, entryId), number);
                    }
                    next = setDailyCount(data, record, typeId, day, number, entryId);
                }
            }
            saveData(next);
            renderValues(true);
        }

        const flushEdit = () => commitInput(doc.activeElement);
        const option = (value, label) => new global.Option(label, value);
        yearSelect.replaceChildren(...Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, index) => {
            const value = MIN_YEAR + index;
            return option(value, value);
        }));
        monthSelect.replaceChildren(...Array.from({ length: 12 }, (_, index) => option(index + 1, index + 1)));
        typeTabs.replaceChildren(...typeIds.map(id => {
            const button = doc.createElement('button');
            button.type = 'button';
            button.disabled = true;
            button.dataset.saitaiType = id;
            button.append(doc.createElement('span'));
            return button;
        }));
        unfinishedInput.max = stockInput.max = MAX_COUNT;
        header.innerHTML = '<th scope="col">日付</th>' + RECORDS.map((record, i) =>
            `<th scope="col"${i === 0 ? ' class="saitai-box-entry-column"' : ''}><span class="saitai-box-count-label" data-saitai-field-label="${record}">${RECORD_LABELS[record]}</span></th>`).join('');
        footer.innerHTML = '<th scope="row">月合計</th>' + RECORDS.map(record => MONTH_TOTAL_RECORDS.includes(record)
            ? `<td>${fieldLabel(record)}<span data-saitai-month-total="${record}"></span></td>` : '<td></td>').join('');

        root.addEventListener('change', event => {
            if (event.target === yearSelect || event.target === monthSelect) {
                year = Number(yearSelect.value);
                month = Number(monthSelect.value);
                message = '';
                renderPage();
            } else commitInput(event.target);
        });
        root.addEventListener('focusout', event => commitInput(event.target));
        root.addEventListener('keydown', event => {
            if (event.key !== 'Enter' || event.isComposing || !event.target.dataset.saitaiEdit) return;
            event.preventDefault();
            commitInput(event.target);
            event.target.blur();
        });
        root.addEventListener('click', event => {
            const button = event.target.closest('button');
            if (!button || button.disabled) return;
            flushEdit();
            const removeId = button.dataset.saitaiRemoveEntry;
            if (removeId && canEdit()) {
                const date = button.dataset.date;
                const { label, button: addButton, drafts } = dayRows.get(date);
                const scope = [
                    data.types[typeId].extraEntries[date]?.[removeId] && '選択中の製品の完成品・在庫使用数',
                    data.extraEntries[date]?.[removeId] && '製品共通の不良・削り直し'
                ].filter(Boolean).join('と');
                if (scope && !global.confirm(`${label}のこの枠を削除しますか？\n${scope}を削除します。`)) return;
                addButton.focus({ preventScroll: true });
                drafts.delete(removeId);
                message = '';
                saveData(removeVisibleEntry(data, typeId, date, removeId));
                renderValues();
                return;
            }
            const day = button.dataset.saitaiAddDay;
            if (day && canEdit()) {
                const id = `entry-${Date.now()}-${global.crypto.randomUUID()}`;
                const { drafts, extras } = dayRows.get(day);
                drafts.add(id);
                renderValues();
                extras.get(id).querySelector('input').focus();
                return;
            }
            if (button.dataset.saitaiType) typeId = button.dataset.saitaiType;
            else if (button.dataset.saitaiMonthStep) {
                const date = new Date(year, month - 1 + Number(button.dataset.saitaiMonthStep), 1);
                year = date.getFullYear();
                month = date.getMonth() + 1;
            } else return;
            message = '';
            renderPage();
        });

        // Changes confirmed by navigation or leaving the page use the same protected draft queue.
        global.addEventListener('beforeunload', flushEdit, true);
        doc.addEventListener('visibilitychange', () => {
            if (doc.visibilityState === 'hidden') flushEdit();
        }, true);

        if (database && sharedSync) {
            sync = sharedSync.createPathSync({
                database, path, normalize: normalizePage,
                emptyValue: normalizePage(null),
                viewSelector: `#${root.id} [data-saitai-edit]`,
                pendingStorageKey: `${storageKey}_pending_sync`,
                serverSnapshotStorageKey: snapshotKey,
                rebase: (base, local, latest) => rebaseBoxDraft(base, local, latest, sharedSync.reapplyDraft),
                getLocal: () => data,
                setLocal: value => { data = value; },
                onRemote: (_, meta) => {
                    hasConfirmedData = true;
                    if (meta.committed) saved = true;
                    renderValues(meta.force);
                }
            });
        }
        renderPage();
        return { flushEdit };
    }

    const api = { TYPE_IDS, PAGES, productNames, normalize, unfinishedTotal, setUnfinishedTotal, setStock, getCounts, setDailyCount,
        removeDailyEntry, removeVisibleEntry, rebaseBoxDraft, mount };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else global.SaitaiBox = api;
})(globalThis);
