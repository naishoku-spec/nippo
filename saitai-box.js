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
    const RECORDS = {
        completed: { title: '完成数', label: '完成数' },
        defects: { title: '不良', label: '不良数' },
        rework: { title: '削り直し', label: '削り直し数' }
    };
    const sum = counts => Object.values(counts).reduce((total, count) => total + count, 0);
    const isCount = value => Number.isInteger(value) && value >= 0 && value <= MAX_COUNT;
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

    function normalize(value, page = 'saitai-box') {
        // Keep empty collections in the merge baseline, even when Firebase omits them.
        return {
            unfinishedOffset: Number.isSafeInteger(value?.unfinishedOffset) ? value.unfinishedOffset : 0,
            types: Object.fromEntries(Object.entries(PAGES[page].typeNames).map(([id, defaultName]) => {
                const type = value?.types?.[id];
                return [id, {
                    name: cleanName(type?.name) || defaultName,
                    stock: isCount(type?.stock) ? type.stock : null,
                    completed: normalizeCounts(type?.completed)
                }];
            })),
            defects: normalizeCounts(value?.defects),
            rework: normalizeCounts(value?.rework)
        };
    }

    function unfinishedTotal(data) {
        const completed = Object.values(data.types).reduce((total, type) => total + sum(type.completed), 0);
        return data.unfinishedOffset - completed - sum(data.defects) + sum(data.rework);
    }

    function setUnfinishedTotal(data, count) {
        const current = unfinishedTotal(data);
        if (!isCount(count) || count === current) return data;
        // A manual correction changes the balance without rewriting any daily records.
        return { ...data, unfinishedOffset: data.unfinishedOffset + (count - current) };
    }

    function setTypeField(data, id, field, value) {
        if (!Object.hasOwn(data.types, id) || data.types[id][field] === value) return data;
        return { ...data, types: { ...data.types, [id]: { ...data.types[id], [field]: value } } };
    }

    function setStock(data, id, count) {
        return count === null || isCount(count) ? setTypeField(data, id, 'stock', count) : data;
    }

    function getCounts(data, mode, id) {
        if (mode === 'completed') return data.types[id]?.completed;
        if (mode === 'defects' || mode === 'rework') return data[mode];
    }

    function setDailyCount(data, mode, id, day, count) {
        if (!isDateKey(day) || (count !== null && !isCount(count))) return data;
        const existing = getCounts(data, mode, id);
        if (!existing || (existing[day] ?? null) === count) return data;
        const counts = { ...existing };
        if (count === null) delete counts[day];
        else counts[day] = count;
        return mode === 'completed' ? setTypeField(data, id, 'completed', counts) : { ...data, [mode]: counts };
    }

    function mount(root, { database, path, page = 'saitai-box', onSwitchPage, sharedSync = global.SharedSync, now = new Date(), isHoliday = () => false }) {
        const { title, typeNames } = PAGES[page];
        const typeIds = Object.keys(typeNames);
        const normalizePage = value => normalize(value, page);
        const storageKey = path.split('/').pop();
        const snapshotKey = `${storageKey}_server_snapshot`;
        const doc = root.ownerDocument;
        root.replaceChildren(doc.getElementById('saitai-box-page-template').content.cloneNode(true));
        const $ = selector => root.querySelector(selector);
        const heading = $('[data-saitai-title]');
        const pageSwitch = $('[data-saitai-page-switch]');
        const yearSelect = $('[data-saitai-year]');
        const monthSelect = $('[data-saitai-month]');
        const modeButtons = Array.from(root.querySelectorAll('[data-saitai-mode]'));
        const typeTabs = $('[data-saitai-types]');
        const stockSetting = $('[data-saitai-type-setting]');
        const stockLabel = $('[data-saitai-stock-label]');
        const unfinishedInput = $('[data-saitai-edit="unfinished"]');
        const stockInput = $('[data-saitai-edit="stock"]');
        const summaryInputs = [unfinishedInput, stockInput];
        const status = $('[data-saitai-status]');
        const logTitle = $('[data-saitai-log-title]');
        const countHeading = $('[data-saitai-count-heading]');
        const monthTotal = $('[data-saitai-month-total]');
        const rows = $('tbody');

        heading.id = `${page}-title`;
        heading.textContent = title;
        root.setAttribute('aria-labelledby', heading.id);
        logTitle.id = `${page}-log-title`;
        $('table').setAttribute('aria-labelledby', logTitle.id);
        unfinishedInput.id = `${page}-unfinished`;
        stockInput.id = `${page}-stock`;
        $('[data-saitai-total-label]').textContent = `${title}残数`;
        typeTabs.toggleAttribute('data-single-type', typeIds.length === 1);

        const otherPage = page === 'saitai-box' ? 'saitai-box-kiri' : 'saitai-box';
        pageSwitch.href = `index.html?view=${otherPage}`;
        pageSwitch.textContent = `${PAGES[otherPage].title}へ`;
        pageSwitch.addEventListener('click', event => {
            if (!onSwitchPage || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSwitchPage(otherPage);
            doc.getElementById(`${otherPage}-title`)?.focus({ preventScroll: true });
        });

        let data = normalizePage(sharedSync?.readLocalJson(snapshotKey, null).value);
        const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(now);
        let [year, month] = today.split('-').map(Number);
        let mode = 'completed';
        let typeId = typeIds[0];
        let dailyInputs = [];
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

        function renderValues(force = false) {
            const type = data.types[typeId];
            setText(logTitle, hasConfirmedData && mode === 'completed' ? type.name : RECORDS[mode].title);
            const countLabel = RECORDS[mode].label;
            setText(countHeading, mode === 'completed' ? '' : countLabel);
            countHeading.setAttribute('aria-label', countLabel);
            const text = message || (!sync ? '共有データに接続できません' : sync.isPaused() ? '保存を保留中' :
                !hasConfirmedData ? '共有データを読み込み中' : sync.getPending() ? '保存中' : saved ? '保存済み' : '');
            setText(status, text);
            status.classList.toggle('is-error', Boolean(message));
            if (!hasConfirmedData) return;

            const editable = canEdit();
            const counts = getCounts(data, mode, typeId);
            const unfinished = unfinishedTotal(data);
            setInput(unfinishedInput, unfinished, force);
            unfinishedInput.classList.toggle('is-negative', unfinished < 0);
            setText(stockLabel, `${type.name}在庫数`);
            setInput(stockInput, type.stock, force);
            for (const input of summaryInputs) input.disabled = !editable;

            let total = 0;
            for (const input of dailyInputs) {
                const count = counts[input.dataset.date];
                setInput(input, count, force);
                input.disabled = !editable;
                total += count ?? 0;
            }
            setText(monthTotal, total.toLocaleString('ja-JP'));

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
            const showType = mode === 'completed';
            typeTabs.hidden = !showType;
            stockSetting.hidden = !showType;
            modeButtons.forEach(button => {
                const active = button.dataset.saitaiMode === mode;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', String(active));
            });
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
                const label = `${month}/${day} (${['日', '月', '火', '水', '木', '金', '土'][weekday]})`;
                days.push(`<tr class="${weekend}${key === today ? ' saitai-box-today' : ''}">
                    <td><time datetime="${key}"${key === today ? ' aria-current="date"' : ''}>${label}</time></td>
                    <td><input type="number" inputmode="numeric" min="0" max="${MAX_COUNT}" step="1" data-saitai-edit="daily" data-date="${key}" aria-label="${label} ${RECORDS[mode].label}" autocomplete="off" disabled></td>
                </tr>`);
            }
            rows.innerHTML = days.join('');
            dailyInputs = Array.from(rows.querySelectorAll('input'));
            renderValues(true);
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
                else if (field === 'daily') next = setDailyCount(data, mode, typeId, input.dataset.date, number);
            }
            if (next !== data) {
                data = next;
                sync.save(data);
            }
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
            if (button.dataset.saitaiMode) mode = button.dataset.saitaiMode;
            else if (button.dataset.saitaiType) typeId = button.dataset.saitaiType;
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

    const api = { TYPE_IDS, PAGES, normalize, unfinishedTotal, setUnfinishedTotal, setStock, getCounts, setDailyCount, mount };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else global.SaitaiBox = api;
})(globalThis);
