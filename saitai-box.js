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
    const MAX_COLUMNS = 20;
    const COLUMN_ACTIONS = Object.freeze({
        record: '記録のみ',
        'blank-out': '無地残数から引く',
        'blank-in': '無地残数に足す',
        'stock-out': '製品在庫から引く',
        'stock-in': '製品在庫に足す'
    });
    const COLUMN_COLORS = Object.freeze({
        default: '既定', gray: 'グレー', pink: 'ピンク', red: '赤', orange: 'オレンジ', green: '緑', blue: '青', purple: '紫'
    });
    const DEFAULT_ACTIONS = Object.freeze({
        completed: 'blank-out', defects: 'blank-out', finishedDefects: 'record', stockUsed: 'stock-out', rework: 'blank-in'
    });
    const isCount = value => Number.isInteger(value) && value >= 0 && value <= MAX_COUNT;
    const isEntryId = value => typeof value === 'string' && /^entry-[a-z0-9-]{1,64}$/.test(value);
    const isCustomColumn = value => typeof value === 'string' && /^column-[a-z0-9-]{1,64}$/.test(value);
    const isTypeMode = mode => PRODUCT_RECORDS.includes(mode) || isCustomColumn(mode);
    const isColumnAction = value => typeof value === 'string' && Object.hasOwn(COLUMN_ACTIONS, value);
    const isStockAction = action => action === 'stock-out' || action === 'stock-in';
    const defaultAction = mode => DEFAULT_ACTIONS[mode] ?? 'record';
    const headingColor = (id, color) => color === 'default' ? (id === 'finishedDefects' || id === 'stockUsed' ? 'pink' : 'gray') : color;
    const countOf = value => isCount(value) ? value : value?.count;
    const actionOf = (value, mode) => value?.action ?? defaultAction(mode);
    const cleanName = value => typeof value === 'string' ? value.trim().slice(0, NAME_LIMIT) : '';
    const dateKey = (year, month, day) => `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

    function isDateKey(value) {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const [year, month, day] = value.split('-').map(Number);
        return year >= MIN_YEAR && year <= MAX_YEAR && month >= 1 && month <= 12
            && day >= 1 && day <= daysInMonth(year, month);
    }

    function normalizeColumnSettings(value) {
        const settings = {};
        for (const [id, column] of Object.entries(value ?? {})) {
            if (!RECORDS.includes(id) && !isCustomColumn(id)) continue;
            const label = cleanName(column?.label) || (RECORD_LABELS[id] ?? '追加項目');
            const action = isColumnAction(column?.action) ? column.action : defaultAction(id);
            const color = typeof column?.color === 'string' && Object.hasOwn(COLUMN_COLORS, column.color) ? column.color : 'default';
            settings[id] = { label, action, color, hidden: isCustomColumn(id) && column?.hidden === true };
        }
        return settings;
    }

    function columnsFor(data, includeHidden = false) {
        const settings = data.columnSettings;
        return [...RECORDS, ...Object.keys(settings).filter(isCustomColumn).sort()]
            .filter(id => includeHidden || !settings[id]?.hidden)
            .map(id => ({
                id, label: settings[id]?.label ?? RECORD_LABELS[id], action: settings[id]?.action ?? defaultAction(id),
                color: settings[id]?.color ?? 'default', hidden: settings[id]?.hidden ?? false
            }));
    }

    function setColumnSettings(data, changes) {
        const next = normalizeColumnSettings(Object.fromEntries(Object.entries(changes).map(([id, patch]) =>
            [id, { ...data.columnSettings[id], ...patch }])));
        const settings = { ...data.columnSettings };
        for (const [id, column] of Object.entries(next)) {
            const previous = settings[id];
            if (previous?.label === column.label && previous.action === column.action && previous.color === column.color
                && previous.hidden === column.hidden) continue;
            settings[id] = column;
        }
        if (Object.keys(next).every(id => settings[id] === data.columnSettings[id])) return data;
        const result = { ...data, columnSettings: settings };
        const visible = columnsFor(result).length;
        return visible > MAX_COLUMNS && visible > columnsFor(data).length ? data : result;
    }

    function savedCount(count, mode, action, target = '') {
        if (action === defaultAction(mode)) return count;
        return isStockAction(action) && !isTypeMode(mode) ? { count, action, target } : { count, action };
    }

    function normalizeCount(value, mode, typeIds) {
        if (isCount(value)) return value;
        if (!isCount(value?.count)) return;
        let action = isColumnAction(value.action) ? value.action : 'record';
        if (isStockAction(action) && !isTypeMode(mode) && !typeIds.includes(value.target)) action = 'record';
        return savedCount(value.count, mode, action, value.target);
    }

    function normalizeCounts(value, mode, typeIds) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
        const counts = {};
        for (const [day, raw] of Object.entries(value)) {
            if (!isDateKey(day)) continue;
            const count = normalizeCount(raw, mode, typeIds);
            if (count !== undefined) counts[day] = count;
        }
        return counts;
    }

    const isLegacyPlanRef = value => typeof value === 'string' && value.length > 0 && value.length <= 160;

    function productNames(types, page) {
        return Object.fromEntries(Object.entries(PAGES[page].typeNames).map(([id, fallback]) =>
            [id, cleanName(types?.[id]?.name) || fallback]));
    }

    function normalizeExtraEntries(value, records, typeIds) {
        const days = {};
        for (const [day, entries] of Object.entries(value ?? {})) {
            if (!isDateKey(day)) continue;
            const valid = {};
            for (const [id, entry] of Object.entries(entries ?? {})) {
                if (!isEntryId(id)) continue;
                const counts = {};
                for (const record of records) {
                    const count = normalizeCount(entry?.[record], record, typeIds);
                    if (count !== undefined) counts[record] = count;
                }
                if (!Object.keys(counts).length) continue;
                const source = entry.legacyFinishedDefect;
                if (isCount(countOf(counts.finishedDefects)) && typeIds.includes(source?.typeId) && isEntryId(source?.id) && isLegacyPlanRef(source?.ref)) {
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
        if (isCustomColumn(mode) && !Object.hasOwn(data.columnSettings, mode)) return;
        if (isTypeMode(mode) && Object.hasOwn(data.types, id)) return data.types[id];
        if (ADJUSTMENT_RECORDS.includes(mode)) return data;
    }
    const dailyRecords = (owner, mode) => (isCustomColumn(mode) ? owner.columnCounts[mode] : owner[mode]) ?? {};
    const entryValue = (owner, mode, day, entryId) => entryId ? owner.extraEntries[day]?.[entryId]?.[mode] : dailyRecords(owner, mode)[day];
    const hasVisibleEntry = (data, entry) => Object.keys(entry ?? {}).some(mode =>
        mode !== 'legacyFinishedDefect' && !data.columnSettings[mode]?.hidden);

    function recordCounts(owner, mode) {
        const counts = Object.fromEntries(Object.entries(dailyRecords(owner, mode)).map(([day, value]) => [day, countOf(value)]));
        for (const [day, entries] of Object.entries(owner.extraEntries)) {
            for (const entry of Object.values(entries)) {
                if (entry[mode] !== undefined) counts[day] = (counts[day] ?? 0) + countOf(entry[mode]);
            }
        }
        return counts;
    }

    function balanceChanges(data) {
        let unfinished = 0;
        const stock = Object.fromEntries(Object.keys(data.types).map(id => [id, 0]));
        function add(mode, value, ownerId) {
            const action = actionOf(value, mode);
            if (action === 'blank-out') unfinished -= countOf(value);
            else if (action === 'blank-in') unfinished += countOf(value);
            else if (isStockAction(action)) {
                const target = value?.target ?? ownerId;
                if (Object.hasOwn(stock, target)) stock[target] += (action === 'stock-in' ? 1 : -1) * countOf(value);
            }
        }
        function visit(owner, modes, ownerId) {
            for (const mode of modes) {
                for (const value of Object.values(dailyRecords(owner, mode))) add(mode, value, ownerId);
            }
            for (const entries of Object.values(owner.extraEntries)) {
                for (const entry of Object.values(entries)) {
                    for (const [mode, value] of Object.entries(entry)) {
                        if (mode !== 'legacyFinishedDefect') add(mode, value, ownerId);
                    }
                }
            }
        }
        visit(data, ADJUSTMENT_RECORDS);
        const modes = [...PRODUCT_RECORDS, ...Object.keys(data.columnSettings).filter(isCustomColumn)];
        for (const [id, type] of Object.entries(data.types)) visit(type, modes, id);
        return { unfinished, stock };
    }

    function withStockBalances(data) {
        const changes = balanceChanges(data).stock;
        let types = data.types;
        for (const [id, type] of Object.entries(data.types)) {
            const stock = type.stockOffset === null ? null : type.stockOffset + changes[id];
            if (stock === type.stock) continue;
            if (types === data.types) types = { ...types };
            types[id] = { ...type, stock };
        }
        return types === data.types ? data : { ...data, types };
    }

    function withColumnRecords(data, ids, source) {
        if (!ids.length) return data;
        const replaceFields = (current = {}, replacement = {}) => {
            const next = { ...current };
            for (const id of ids) {
                if (Object.hasOwn(replacement, id)) next[id] = replacement[id];
                else delete next[id];
            }
            return next;
        };
        const types = {};
        for (const [id, type] of Object.entries(data.types)) {
            const replacement = source?.types[id];
            const replacementEntries = replacement?.extraEntries ?? {};
            const extraEntries = {};
            for (const day of new Set([...Object.keys(type.extraEntries), ...Object.keys(replacementEntries)])) {
                const currentSlots = type.extraEntries[day] ?? {};
                const replacementSlots = replacementEntries[day] ?? {};
                const entries = {};
                for (const slot of new Set([...Object.keys(currentSlots), ...Object.keys(replacementSlots)])) {
                    const entry = replaceFields(currentSlots[slot], replacementSlots[slot]);
                    if (Object.keys(entry).length) entries[slot] = entry;
                }
                if (Object.keys(entries).length) extraEntries[day] = entries;
            }
            types[id] = { ...type, columnCounts: replaceFields(type.columnCounts, replacement?.columnCounts), extraEntries };
        }
        return { ...data, types, columnSettings: replaceFields(data.columnSettings, source?.columnSettings) };
    }

    function removedColumns(before, after) {
        return Object.keys(before.columnSettings).filter(id => isCustomColumn(id) && !Object.hasOwn(after.columnSettings, id));
    }

    function applyColumnDeletion(data, ids) {
        const removable = [...new Set(ids)].filter(id => isCustomColumn(id) && Object.hasOwn(data.columnSettings, id));
        if (!removable.length) return { data, error: '' };
        const next = withStockBalances(withColumnRecords(data, removable));
        for (const [id, type] of Object.entries(data.types)) {
            const difference = next.types[id].stock - type.stock;
            if (stockChangeError(type, difference)) {
                return { data, error: `削除すると「${type.name}」の在庫数が範囲外になります。在庫記録を確認してください` };
            }
        }
        return { data: next, error: '' };
    }

    function normalize(value, page = 'saitai-box') {
        const rawTypes = value?.types;
        const names = productNames(rawTypes, page);
        const typeIds = Object.keys(names);
        const columnSettings = normalizeColumnSettings(value?.columnSettings);
        const extraModes = Object.keys(columnSettings).filter(isCustomColumn);
        const productModes = [...PRODUCT_RECORDS, ...extraModes];
        const extraEntries = normalizeExtraEntries(value?.extraEntries, ADJUSTMENT_RECORDS, typeIds);
        importFinishedDefects(extraEntries, rawTypes, typeIds);
        // Keep empty collections in the merge baseline, even when Firebase omits them.
        const normalized = {
            unfinishedOffset: Number.isSafeInteger(value?.unfinishedOffset) ? value.unfinishedOffset : 0,
            types: Object.fromEntries(typeIds.map(id => {
                const type = rawTypes?.[id];
                return [id, {
                    name: names[id],
                    completed: normalizeCounts(type?.completed, 'completed', typeIds),
                    stockUsed: normalizeCounts(type?.stockUsed, 'stockUsed', typeIds),
                    columnCounts: Object.fromEntries(extraModes.map(mode => [mode, normalizeCounts(type?.columnCounts?.[mode], mode, typeIds)])),
                    extraEntries: normalizeExtraEntries(type?.extraEntries, productModes, typeIds)
                }];
            })),
            defects: normalizeCounts(value?.defects, 'defects', typeIds),
            finishedDefects: normalizeCounts(value?.finishedDefects, 'finishedDefects', typeIds),
            rework: normalizeCounts(value?.rework, 'rework', typeIds),
            columnSettings,
            extraEntries
        };
        const changes = balanceChanges(normalized).stock;
        for (const [id, type] of Object.entries(normalized.types)) {
            const raw = rawTypes?.[id];
            const savedStock = Number.isSafeInteger(raw?.stock) ? raw.stock : null;
            const hadAutomaticStock = Array.isArray(raw?.stockSurplusPlans) && raw.stockSurplusPlans.length > 0;
            // Preserve a manual balance or the stock credited under the retired surplus rules.
            type.stockOffset = Number.isSafeInteger(raw?.stockOffset) && !(hadAutomaticStock && savedStock !== null)
                ? raw.stockOffset : savedStock === null ? null : savedStock - changes[id];
            type.stock = type.stockOffset === null ? null : type.stockOffset + changes[id];
        }
        return normalized;
    }

    function unfinishedTotal(data) {
        return data.unfinishedOffset + balanceChanges(data).unfinished;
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
        const stockOffset = count === null ? null : count - balanceChanges(data).stock[id];
        return withType(data, id, { ...type, stock: count, stockOffset });
    }

    function getCounts(data, mode, id) {
        const owner = recordOwner(data, mode, id);
        if (owner) return recordCounts(owner, mode);
    }

    function stockChangeError(type, difference, needsInitialStock = false) {
        if (!difference) return '';
        if (type.stock === null) return needsInitialStock ? '先にこの製品の在庫数を入力してください' : '';
        const remaining = type.stock + difference;
        if (difference < 0 && remaining < 0) return '在庫数が足りません。入力数を確認してください';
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
            const counts = { ...dailyRecords(owner, mode) };
            if (count === null) delete counts[day];
            else counts[day] = count;
            if (isCustomColumn(mode)) return { ...owner, columnCounts: { ...owner.columnCounts, [mode]: counts } };
            return { ...owner, [mode]: counts };
        }
        const entry = { ...owner.extraEntries[day]?.[entryId] };
        if (count === null) {
            delete entry[mode];
            if (mode === 'finishedDefects') delete entry.legacyFinishedDefect;
        } else entry[mode] = count;
        return setExtraEntry(owner, day, entryId, Object.keys(entry).length ? entry : null);
    }

    function applyDailyCount(data, mode, id, day, count, entryId) {
        const unchanged = { data, error: '' };
        if (!isDateKey(day) || (count !== null && !isCount(count)) || (entryId !== '' && !isEntryId(entryId))) return unchanged;
        if (data.columnSettings[mode]?.hidden) return unchanged;
        const before = recordOwner(data, mode, id);
        if (!before) return unchanged;
        const previous = entryValue(before, mode, day, entryId);
        const previousCount = countOf(previous) ?? null;
        if (previousCount === count) return unchanged;

        // Only a previously empty cell takes the current action. Corrections keep the original effect.
        const action = previous === undefined ? data.columnSettings[mode]?.action ?? defaultAction(mode) : actionOf(previous, mode);
        const target = isTypeMode(mode) ? id : previous?.target ?? id;
        if (isStockAction(action)) {
            if (!Object.hasOwn(data.types, target)) return unchanged;
            const difference = (count ?? 0) - (previousCount ?? 0);
            const error = stockChangeError(data.types[target], action === 'stock-in' ? difference : -difference, difference > 0);
            if (error) return { data, error };
        }
        const owner = setEntryCount(before, mode, day, entryId, count === null ? null : savedCount(count, mode, action, target));
        const next = isTypeMode(mode) ? withType(data, id, owner) : owner;
        return { data: isStockAction(action) ? withStockBalances(next) : next, error: '' };
    }

    function setDailyCount(data, mode, id, day, count, entryId = '') {
        return applyDailyCount(data, mode, id, day, count, entryId).data;
    }

    function applyEntryRemoval(data, id, day, entryId, modes, keepHidden = false) {
        const unchanged = { data, error: '' };
        if (!isDateKey(day) || !isEntryId(entryId)) return unchanged;
        let next = data;
        for (const mode of modes) {
            const before = recordOwner(next, mode, id);
            const entry = before?.extraEntries[day]?.[entryId];
            if (!entry || (keepHidden && !hasVisibleEntry(data, entry))) continue;
            const kept = keepHidden ? Object.fromEntries(Object.entries(entry).filter(([id]) => data.columnSettings[id]?.hidden)) : {};
            const owner = setExtraEntry(before, day, entryId, Object.keys(kept).length ? kept : null);
            next = isTypeMode(mode) ? withType(next, id, owner) : owner;
        }
        if (next === data) return unchanged;
        next = withStockBalances(next);
        for (const [typeId, type] of Object.entries(data.types)) {
            const error = stockChangeError(type, next.types[typeId].stock - type.stock);
            if (error) return { data, error };
        }
        return { data: next, error: '' };
    }

    function removeDailyEntry(data, mode, id, day, entryId) {
        return applyEntryRemoval(data, id, day, entryId, [mode]).data;
    }

    const applyVisibleEntryRemoval = (data, id, day, entryId) => Object.hasOwn(data.types, id)
        ? applyEntryRemoval(data, id, day, entryId, ['completed', 'defects'], true) : { data, error: '' };
    const removeVisibleEntry = (data, id, day, entryId) => applyVisibleEntryRemoval(data, id, day, entryId).data;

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

    function rebaseBoxDraft(base, local, remote, reapplyDraft, serverBase = base) {
        let merged = reapplyDraft(base, local, remote);
        merged.extraEntries = rebaseExtraEntries(base.extraEntries, local.extraEntries, remote.extraEntries, reapplyDraft);
        for (const [id, type] of Object.entries(merged.types)) {
            const extraEntries = rebaseExtraEntries(base.types[id].extraEntries, local.types[id].extraEntries,
                remote.types[id].extraEntries, reapplyDraft);
            merged.types[id] = { ...type, extraEntries };
        }
        // A destructive change is not replayed after a server conflict. Stale edits also cannot restore a deleted column.
        merged = withColumnRecords(merged, removedColumns(base, local).filter(id => Object.hasOwn(remote.columnSettings, id)), remote);
        merged = withColumnRecords(merged, removedColumns(serverBase, remote));
        return withStockBalances(merged);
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
        const log = $('.saitai-box-log');
        const logTable = $('table');
        const header = logTable.tHead.rows[0];
        const footer = logTable.tFoot.rows[0];
        const rows = $('tbody');
        const columnsTrigger = $('[data-saitai-columns-trigger]');
        const columnsDialog = $('[data-saitai-columns-dialog]');
        const columnsForm = $('[data-saitai-columns-form]');
        const columnsList = $('[data-saitai-columns-list]');
        const columnsError = $('[data-saitai-columns-error]');
        const addColumnButton = $('[data-saitai-column-add]');
        const columnsTitle = $('[data-saitai-columns-title]');
        const hasMonthTotal = id => page === 'saitai-box' || id !== 'finishedDefects';

        root.setAttribute('aria-label', title);
        unfinishedInput.id = `${page}-unfinished`;
        stockInput.id = `${page}-stock`;
        $('[data-saitai-total-label]').textContent = `無地${title}残数`;
        typeTabs.toggleAttribute('data-single-type', typeIds.length === 1);
        columnsTitle.id = `${page}-columns-title`;
        columnsDialog.id = `${page}-columns`;
        columnsDialog.setAttribute('aria-labelledby', columnsTitle.id);
        columnsTrigger.setAttribute('aria-controls', columnsDialog.id);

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
        let columns = [];
        let columnsById = {};
        let settingsBaseline;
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

        const fieldLabel = record => `<span class="saitai-box-field-label" data-saitai-field-label="${record}" aria-hidden="true"></span>`;

        function fitLogColumns() {
            const width = log.clientWidth;
            if (!width) return;
            const rem = parseFloat(global.getComputedStyle(doc.documentElement).fontSize) || 16;
            const requiredWidth = (9 + columns.length * 7) * rem;
            const crowded = columns.length > RECORDS.length && width < requiredWidth;
            logTable.toggleAttribute('data-saitai-stacked', width <= 620 || crowded);
        }

        const labelCells = section => {
            for (const caption of section.querySelectorAll('[data-saitai-field-label]')) {
                const { id, label, color } = columnsById[caption.dataset.saitaiFieldLabel];
                setText(caption, label);
                caption.dataset.saitaiHeadingColor = headingColor(id, color);
                if (caption.classList.contains('saitai-box-count-label')) caption.title = label;
            }
        };

        function dailyFields(day, label, entryId = '') {
            return columns.map(({ id: record }, i) => {
                const input = `<input type="number" inputmode="numeric" min="0" max="${MAX_COUNT}" step="1" data-saitai-edit="daily" data-saitai-daily-mode="${record}" data-date="${day}" data-saitai-entry="${entryId}" autocomplete="off" disabled>`;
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
            const visibleSlots = entries => Object.entries(entries ?? {}).filter(([, entry]) => hasVisibleEntry(data, entry)).map(([id]) => id);
            for (const [day, { row, label, button, extras, drafts }] of dayRows) {
                button.disabled = !editable;
                // Combine saved fields by slot ID without pairing or renumbering the underlying records.
                const productDay = productEntries[day] ?? {};
                const sharedDay = data.extraEntries[day] ?? {};
                const emptyDrafts = [...drafts].filter(id => !Object.hasOwn(productDay, id) && !Object.hasOwn(sharedDay, id));
                const ids = new Set([...visibleSlots(productDay), ...visibleSlots(sharedDay), ...emptyDrafts]);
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
                        labelCells(extra);
                        extras.set(id, extra);
                    }
                    if (extra.previousElementSibling !== previous) previous.after(extra);
                    setText(extra.firstElementChild, `${number}枠目`);
                    const remove = extra.querySelector('[data-saitai-remove-entry]');
                    remove.disabled = !editable;
                    remove.setAttribute('aria-label', `${label} ${number}枠目を削除`);
                    for (const input of extra.querySelectorAll('input')) {
                        const name = `${label} ${number}枠目 ${columnsById[input.dataset.saitaiDailyMode].label}`;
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

            const nextColumns = columnsFor(data);
            if (nextColumns.length !== columns.length || nextColumns.some(({ id, label, color }, i) =>
                id !== columns[i].id || label !== columns[i].label || color !== columns[i].color)) {
                renderPage(true);
                return;
            }
            columns = nextColumns;
            const editable = canEdit();
            columnsTrigger.disabled = !editable;
            const unfinished = unfinishedTotal(data);
            setInput(unfinishedInput, unfinished, force);
            unfinishedInput.classList.toggle('is-negative', unfinished < 0);
            setText(stockLabel, `${type.name}在庫数`);
            setInput(stockInput, type.stock, force);
            stockInput.classList.toggle('is-negative', stockOutOfRange);
            for (const input of summaryInputs) input.disabled = !editable;

            renderExtraRows(editable);
            const totals = Object.fromEntries(columns.filter(({ id }) => hasMonthTotal(id)).map(({ id }) => [id, 0]));
            for (const input of rows.querySelectorAll('input')) {
                const record = input.dataset.saitaiDailyMode;
                const value = entryValue(recordOwner(data, record, typeId), record, input.dataset.date, input.dataset.saitaiEntry);
                const count = countOf(value);
                const action = value === undefined ? data.columnSettings[record]?.action ?? defaultAction(record) : actionOf(value, record);
                const target = isStockAction(action) ? data.types[value?.target ?? typeId]?.name : '';
                input.title = target ? `${target}：${COLUMN_ACTIONS[action]}` : COLUMN_ACTIONS[action];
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

        function renderPage(keepDrafts = false) {
            const draftsByDay = keepDrafts ? new Map([...dayRows].map(([day, { drafts }]) => [day, drafts])) : null;
            columns = columnsFor(hasConfirmedData ? data : { columnSettings: {} });
            columnsById = Object.fromEntries(columns.map(column => [column.id, column]));
            logTable.toggleAttribute('data-saitai-expanded', columns.length > RECORDS.length);
            logTable.style.setProperty('--saitai-box-column-count', String(columns.length));
            fitLogColumns();
            header.innerHTML = '<th scope="col">日付</th>' + columns.map(({ id }, i) =>
                `<th scope="col"${i === 0 ? ' class="saitai-box-entry-column"' : ''}><span class="saitai-box-count-label" data-saitai-field-label="${id}"></span></th>`).join('');
            footer.innerHTML = '<th scope="row">月合計</th>' + columns.map(({ id }) => hasMonthTotal(id)
                ? `<td>${fieldLabel(id)}<span data-saitai-month-total="${id}"></span></td>` : '<td></td>').join('');
            labelCells(header);
            labelCells(footer);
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
                labelCells(row);
                for (const input of row.querySelectorAll('input')) {
                    input.setAttribute('aria-label', `${time.textContent} ${columnsById[input.dataset.saitaiDailyMode].label}`);
                }
                dayRows.set(time.dateTime, {
                    row,
                    label: time.textContent,
                    button: row.querySelector('[data-saitai-add-day]'),
                    drafts: draftsByDay?.get(time.dateTime) ?? new Set(),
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
                    ({ data: next, error: message } = applyDailyCount(data, record, typeId, day, number, entryId));
                }
            }
            saveData(next);
            renderValues(true);
        }

        const flushEdit = () => commitInput(doc.activeElement);
        const option = (value, label) => new global.Option(label, value);

        function showColumnsError(text) {
            setText(columnsError, text);
            columnsError.hidden = !text;
        }

        function refreshColumnLimit() {
            addColumnButton.disabled = columnsList.querySelectorAll('[data-saitai-column]:not([data-column-hidden]):not([data-column-delete])').length >= MAX_COLUMNS;
        }

        function setColumnRowDeletion(row, deleting) {
            row.toggleAttribute('data-column-delete', deleting);
            const inactive = deleting || row.hasAttribute('data-column-hidden');
            const fields = row.querySelector('fieldset');
            fields.hidden = fields.disabled = inactive;
            const button = row.querySelector('[data-column-delete-toggle]');
            if (!button) return;
            const name = cleanName(row.querySelector('[data-column-label]').value) || '追加項目';
            const note = row.querySelector('[data-column-inactive-name]');
            note.hidden = !inactive;
            setText(note, `${name}（${deleting ? '削除予定' : '非表示'}）`);
            const label = deleting ? '削除を取り消す' : '完全削除';
            setText(button, label);
            button.classList.toggle('saitai-box-column-danger', !deleting);
            button.setAttribute('aria-label', deleting ? `${name}の削除を取り消す` : `${name}を完全削除`);
        }

        function appendColumnSetting({ id, label, action, color = 'default', hidden = false }) {
            const row = doc.createElement('div');
            row.className = 'saitai-box-column-setting';
            row.dataset.saitaiColumn = id;
            row.toggleAttribute('data-column-hidden', hidden);
            row.innerHTML = `<fieldset class="saitai-box-column-fields">
                <label><span>見出し名</span><input type="text" data-column-label required></label>
                <label><span>集計方法（新規入力分）</span><select data-column-action></select></label>
                <label><span>文字色</span><span class="saitai-box-color-choice"><span class="saitai-box-heading-swatch" aria-hidden="true"></span><select data-column-color></select></span></label>
            </fieldset>` + (isCustomColumn(id) ? `<div class="saitai-box-column-tools">
                <span data-column-inactive-name hidden></span>
                <button type="button" class="saitai-box-page-switch" data-column-delete-toggle></button>
            </div>` : '');
            const name = row.querySelector('input');
            name.maxLength = NAME_LIMIT;
            name.value = label;
            name.autocomplete = 'off';
            const select = row.querySelector('[data-column-action]');
            select.replaceChildren(...Object.entries(COLUMN_ACTIONS).map(([key, title]) => option(key, title)));
            select.value = action;
            const palette = row.querySelector('[data-column-color]');
            palette.replaceChildren(...Object.entries(COLUMN_COLORS).map(([key, title]) => option(key, title)));
            palette.value = color;
            row.querySelector('.saitai-box-heading-swatch').dataset.saitaiHeadingColor = headingColor(id, color);
            setColumnRowDeletion(row, false);
            columnsList.append(row);
            return name;
        }

        function openColumns() {
            if (!canEdit()) return;
            const current = columnsFor(data, true);
            settingsBaseline = new Map(current.map(column => [column.id, column]));
            columnsList.replaceChildren();
            current.forEach(appendColumnSetting);
            refreshColumnLimit();
            showColumnsError('');
            columnsDialog.showModal();
            columnsList.scrollTop = 0;
        }

        columnsForm.addEventListener('change', event => {
            const row = event.target.closest('[data-saitai-column]');
            if (!row) return;
            if (event.target.hasAttribute('data-column-color')) {
                row.querySelector('.saitai-box-heading-swatch').dataset.saitaiHeadingColor = headingColor(row.dataset.saitaiColumn, event.target.value);
            } else if (event.target.hasAttribute('data-column-label')) {
                setColumnRowDeletion(row, row.hasAttribute('data-column-delete'));
            }
        });

        columnsForm.addEventListener('submit', event => {
            event.preventDefault();
            if (!canEdit()) {
                showColumnsError('共有データを確認してから保存してください');
                return;
            }
            const latest = new Map(columnsFor(data, true).map(column => [column.id, column]));
            const changes = {};
            const deletions = [];
            let visibleDelta = 0;
            for (const row of columnsList.children) {
                const id = row.dataset.saitaiColumn;
                const before = settingsBaseline.get(id);
                const current = latest.get(id);
                if (before && !current) continue;
                if (row.hasAttribute('data-column-delete') && isCustomColumn(id) && current) {
                    deletions.push(id);
                    if (!current.hidden) visibleDelta--;
                    continue;
                }
                if (row.hasAttribute('data-column-hidden')) continue;
                const input = row.querySelector('input');
                const label = cleanName(input.value);
                if (!label) {
                    showColumnsError('見出し名を入力してください');
                    input.focus();
                    return;
                }
                const action = row.querySelector('[data-column-action]').value;
                const color = row.querySelector('[data-column-color]').value;
                const patch = Object.fromEntries(Object.entries({ label, action, color }).filter(([key, value]) => before?.[key] !== value));
                if (!Object.keys(patch).length) continue;
                changes[id] = patch;
                if (!current) visibleDelta++;
            }
            if (visibleDelta > 0 && columnsFor(data).length + visibleDelta > MAX_COLUMNS) {
                showColumnsError(`表示できる項目列は${MAX_COLUMNS}列までです`);
                return;
            }
            if (deletions.length && (sync.isPaused() || sync.getPending() || global.navigator?.onLine === false)) {
                showColumnsError('共有データの保存が終わってから、完全削除をやり直してください');
                return;
            }
            const removed = applyColumnDeletion(data, deletions);
            if (removed.error) {
                showColumnsError(removed.error);
                return;
            }
            if (deletions.length) {
                const names = deletions.map(id => `「${latest.get(id).label}」`).join('、');
                if (!global.confirm(`${names}を完全削除しますか？\n全月・全製品の入力記録が消え、残数と在庫への増減も取り消します。元に戻せません。`)) return;
            }
            message = '';
            saveData(setColumnSettings(removed.data, changes));
            columnsDialog.close();
            renderValues(true);
        });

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
            if (button === columnsTrigger) {
                openColumns();
                return;
            }
            if (columnsDialog.contains(button)) {
                if (button.hasAttribute('data-saitai-columns-cancel')) columnsDialog.close();
                if (button === addColumnButton) {
                    const id = `column-${Date.now()}-${global.crypto.randomUUID()}`;
                    const names = new Set([...columnsList.querySelectorAll('[data-column-label]')].map(input => cleanName(input.value)));
                    let number = 1;
                    while (names.has(`追加項目${number}`)) number++;
                    const input = appendColumnSetting({ id, label: `追加項目${number}`, action: 'record' });
                    refreshColumnLimit();
                    input.focus();
                    input.select();
                }
                if (button.hasAttribute('data-column-delete-toggle')) {
                    const row = button.closest('[data-saitai-column]');
                    if (settingsBaseline.has(row.dataset.saitaiColumn)) {
                        setColumnRowDeletion(row, !row.hasAttribute('data-column-delete'));
                    } else {
                        row.remove();
                        refreshColumnLimit();
                        addColumnButton.focus();
                        return;
                    }
                    refreshColumnLimit();
                }
                return;
            }
            const removeId = button.dataset.saitaiRemoveEntry;
            if (removeId && canEdit()) {
                const date = button.dataset.date;
                const { label, button: addButton, drafts } = dayRows.get(date);
                const scope = [
                    hasVisibleEntry(data, data.types[typeId].extraEntries[date]?.[removeId]) && '選択中の製品の表示中の記録',
                    hasVisibleEntry(data, data.extraEntries[date]?.[removeId]) && '製品共通の表示中の記録'
                ].filter(Boolean).join('と');
                const next = applyVisibleEntryRemoval(data, typeId, date, removeId);
                if (next.error) {
                    message = next.error;
                    renderValues();
                    return;
                }
                if (scope && !global.confirm(`${label}のこの枠を削除しますか？\n${scope}を削除します。`)) return;
                addButton.focus({ preventScroll: true });
                drafts.delete(removeId);
                message = '';
                saveData(next.data);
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
                rebase: (base, local, latest, serverBase) => {
                    const next = rebaseBoxDraft(base, local, latest, sharedSync.reapplyDraft, serverBase);
                    if (removedColumns(base, local).some(id => Object.hasOwn(next.columnSettings, id))) {
                        message = '共有データが更新されたため、列の完全削除は取り消しました。内容を確認してからやり直してください';
                    }
                    return next;
                },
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
        if (global.ResizeObserver) new global.ResizeObserver(fitLogColumns).observe(log);
        else global.addEventListener('resize', fitLogColumns);
        return { flushEdit };
    }

    const api = { TYPE_IDS, PAGES, productNames, normalize, unfinishedTotal, setUnfinishedTotal, setStock, getCounts, setDailyCount,
        columnsFor, setColumnSettings, applyColumnDeletion, removeDailyEntry, removeVisibleEntry, rebaseBoxDraft, mount };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else global.SaitaiBox = api;
})(globalThis);
