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
        completed: '完成数',
        stockUsed: '在庫使用数',
        defects: '不良数',
        rework: '削り直し数'
    };
    const RECORD_VIEWS = {
        completed: { title: '完成数', records: ['completed', 'stockUsed'] },
        adjustments: { title: '不良・削り直し', records: ['defects', 'rework'] }
    };
    const sum = counts => Object.values(counts).reduce((total, count) => total + count, 0);
    const isCount = value => Number.isInteger(value) && value >= 0 && value <= MAX_COUNT;
    const isTotal = value => Number.isSafeInteger(value) && value >= 0;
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

    const isPlanRef = value => typeof value === 'string' && value.length > 0 && value.length <= 160;
    const isTypeMode = mode => mode === 'completed' || mode === 'stockUsed';
    const makePlanLink = (ref, baseline, stockBaseline = 0) => ({ ref, baseline, ...(stockBaseline ? { stockBaseline } : {}) });
    const stockBalance = (offset, used, surplus) => offset === null ? null : offset + surplus - used;

    function normalizePlanLink(link) {
        if (isPlanRef(link?.ref) && isTotal(link?.baseline)) {
            return makePlanLink(link.ref, link.baseline, isTotal(link.stockBaseline) ? link.stockBaseline : 0);
        }
    }

    const isFinishedDefect = entry => isDateKey(entry?.day) && isPlanRef(entry?.ref) && isCount(entry?.count) && entry.count > 0;

    function normalizeFinishedDefects(value) {
        return Object.fromEntries(Object.entries(value ?? {}).filter(([id, entry]) => isEntryId(id) && isFinishedDefect(entry))
            .map(([id, { day, ref, count }]) => [id, { day, ref, count }]));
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
                // Missing means an older slot that shares the day's link; false means a new slot without a plan.
                if (isTypeMode(records[0]) && Object.hasOwn(entry, 'planLink')) {
                    counts.planLink = normalizePlanLink(entry.planLink) ?? false;
                }
                valid[id] = counts;
            }
            if (Object.keys(valid).length) days[day] = valid;
        }
        return days;
    }

    function recordOwner(data, mode, id) {
        if (isTypeMode(mode) && Object.hasOwn(data.types, id)) return data.types[id];
        if (mode === 'defects' || mode === 'rework') return data;
    }
    const entryCount = (owner, mode, day, entryId) => entryId ? owner.extraEntries[day]?.[entryId]?.[mode] : owner[mode][day];
    const usesEntryPlan = (entryId, entry) => Boolean(entryId && (!entry || entry.planLink !== undefined));

    function entryPlanLink(type, day, entryId) {
        const entry = type.extraEntries[day]?.[entryId];
        return usesEntryPlan(entryId, entry) ? entry?.planLink : type.planLinks?.[day];
    }

    function dailyTotal(owner, mode, day, dayPlanOnly = false) {
        let count = owner[mode][day];
        for (const entry of Object.values(owner.extraEntries[day] ?? {})) {
            if (dayPlanOnly && entry.planLink !== undefined) continue;
            if (entry[mode] !== undefined) count = (count ?? 0) + entry[mode];
        }
        return count;
    }

    function recordCounts(owner, mode, dayPlanOnly = false) {
        const extraDays = Object.keys(owner.extraEntries);
        if (!extraDays.length) return owner[mode];
        const counts = { ...owner[mode] };
        for (const day of extraDays) {
            const total = dailyTotal(owner, mode, day, dayPlanOnly);
            if (total !== undefined) counts[day] = total;
        }
        return counts;
    }

    const stockUsedTotal = type => sum(recordCounts(type, 'stockUsed'));
    const hasDayPlanCounts = (type, day) => RECORD_VIEWS.completed.records.some(record => dailyTotal(type, record, day, true) !== undefined);

    function planAmounts(type) {
        const totals = new Map();
        const amountFor = ref => {
            if (!totals.has(ref)) totals.set(ref, { completed: 0, used: 0, defects: 0 });
            return totals.get(ref);
        };
        const add = ({ ref, baseline, stockBaseline = 0 }, completed = 0, used = 0) => {
            const amount = amountFor(ref);
            amount.completed += Math.max(0, completed - baseline);
            amount.used += Math.max(0, used - stockBaseline);
        };
        for (const [day, link] of Object.entries(type.planLinks ?? {})) {
            add(link, dailyTotal(type, 'completed', day, true), dailyTotal(type, 'stockUsed', day, true));
        }
        for (const entries of Object.values(type.extraEntries)) {
            for (const entry of Object.values(entries)) {
                if (entry.planLink) add(entry.planLink, entry.completed, entry.stockUsed);
            }
        }
        for (const { ref, count } of Object.values(type.finishedDefects)) amountFor(ref).defects += count;
        return totals;
    }

    function planSurplus(amount, quantity) {
        return amount ? Math.max(0, amount.completed - Math.max(0, quantity + amount.defects - amount.used)) : 0;
    }

    function surplusStock(type) {
        if (!type.stockSurplusPlans.length) return 0;
        const amounts = planAmounts(type);
        return type.stockSurplusPlans.reduce((total, { id, quantity, previous }) =>
            total + Math.max(0, planSurplus(amounts.get(id), quantity) - previous), 0);
    }

    function normalizeSurplusPlans(value) {
        if (!Array.isArray(value)) return [];
        const plans = new Map();
        for (const plan of value) {
            if (isPlanRef(plan?.id) && isCount(plan.quantity) && plan.quantity > 0
                && Number.isSafeInteger(plan.previous) && plan.previous >= 0) {
                plans.set(plan.id, { id: plan.id, quantity: plan.quantity, previous: plan.previous });
            }
        }
        return [...plans.values()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    }

    function normalizeType(type, defaultName) {
        const normalized = {
            name: cleanName(type?.name) || defaultName,
            completed: normalizeCounts(type?.completed),
            stockUsed: normalizeCounts(type?.stockUsed),
            extraEntries: normalizeExtraEntries(type?.extraEntries, RECORD_VIEWS.completed.records),
            finishedDefects: normalizeFinishedDefects(type?.finishedDefects),
            stockSurplusPlans: normalizeSurplusPlans(type?.stockSurplusPlans)
        };
        const planLinks = {};
        for (const [day, value] of Object.entries(type?.planLinks ?? {})) {
            const link = normalizePlanLink(value);
            if (link && isDateKey(day) && hasDayPlanCounts(normalized, day)) planLinks[day] = link;
        }
        if (Object.keys(planLinks).length) normalized.planLinks = planLinks;
        // Keep manual stock counts independent of logged inventory movements.
        const surplus = surplusStock(normalized);
        const used = stockUsedTotal(normalized);
        const stockOffset = Number.isSafeInteger(type?.stockOffset) ? type.stockOffset
            : isCount(type?.stock) ? type.stock + used - surplus : null;
        return { ...normalized, stock: stockBalance(stockOffset, used, surplus), stockOffset };
    }

    function normalize(value, page = 'saitai-box') {
        // Keep empty collections in the merge baseline, even when Firebase omits them.
        return {
            unfinishedOffset: Number.isSafeInteger(value?.unfinishedOffset) ? value.unfinishedOffset : 0,
            types: Object.fromEntries(Object.entries(PAGES[page].typeNames).map(([id, defaultName]) =>
                [id, normalizeType(value?.types?.[id], defaultName)])),
            defects: normalizeCounts(value?.defects),
            rework: normalizeCounts(value?.rework),
            extraEntries: normalizeExtraEntries(value?.extraEntries, RECORD_VIEWS.adjustments.records)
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

    function setStock(data, id, count) {
        if (!Object.hasOwn(data.types, id) || (count !== null && !isCount(count))) return data;
        const type = data.types[id];
        if (count === type.stock) return data;
        const stockOffset = count === null ? null : count + stockUsedTotal(type) - surplusStock(type);
        return { ...data, types: { ...data.types, [id]: { ...type, stock: count, stockOffset } } };
    }

    function getCounts(data, mode, id) {
        const owner = recordOwner(data, mode, id);
        if (owner) return recordCounts(owner, mode);
    }

    function setPlanLink(type, day, link) {
        const { planLinks, ...rest } = type;
        if (!link && !planLinks?.[day]) return type;
        const links = { ...planLinks };
        if (link) links[day] = link;
        else delete links[day];
        return Object.keys(links).length ? { ...rest, planLinks: links } : rest;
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

    function setEntryCount(owner, mode, day, entryId, count, link) {
        if (!entryId) {
            const counts = { ...owner[mode] };
            if (count === null) delete counts[day];
            else counts[day] = count;
            return { ...owner, [mode]: counts };
        }
        // Leave original daily fields in place; additional entries merge independently by ID.
        const entry = { ...owner.extraEntries[day]?.[entryId] };
        if (count === null) delete entry[mode];
        else entry[mode] = count;
        if (link !== undefined) entry.planLink = link;
        return setExtraEntry(owner, day, entryId, Object.keys(entry).some(key => key !== 'planLink') ? entry : null);
    }

    function setDailyCount(data, mode, id, day, count, planRef, planQuantity, entryId = '') {
        if (!isDateKey(day) || (count !== null && !isCount(count)) || (entryId !== '' && !isEntryId(entryId))) return data;
        const before = recordOwner(data, mode, id);
        if (!before) return data;
        const previous = entryCount(before, mode, day, entryId) ?? null;
        if (previous === count || (mode === 'stockUsed' && stockUsageError(before, previous, count))) return data;
        if (!isTypeMode(mode)) return setEntryCount(before, mode, day, entryId, count);
        const entry = before.extraEntries[day]?.[entryId];
        const ownPlan = usesEntryPlan(entryId, entry);
        const increased = count > (previous ?? 0);
        let link = entryPlanLink(before, day, entryId);
        if (!link && increased && isPlanRef(planRef)) {
            const baseline = ownPlan ? entry?.completed : dailyTotal(before, 'completed', day, true);
            const stockBaseline = ownPlan ? entry?.stockUsed : dailyTotal(before, 'stockUsed', day, true);
            link = makePlanLink(planRef, baseline ?? 0, stockBaseline ?? 0);
        }
        let type = setEntryCount(before, mode, day, entryId, count, ownPlan ? (link || false) : undefined);
        if (!ownPlan) type = setPlanLink(type, day, hasDayPlanCounts(type, day) ? link : null);
        const ref = link?.ref;
        if (mode === 'completed' && increased && ref && isCount(planQuantity) && planQuantity > 0) {
            const rule = type.stockSurplusPlans.find(plan => plan.id === ref);
            const amountsBefore = planAmounts(before).get(ref);
            if (!rule || (planQuantity !== rule.quantity && planSurplus(amountsBefore, rule.quantity) <= rule.previous)) {
                // Revisions alone do not restock past production. Keep the original basis while it has credited stock.
                const previous = planSurplus(amountsBefore, planQuantity);
                type.stockSurplusPlans = normalizeSurplusPlans([
                    ...type.stockSurplusPlans.filter(plan => plan.id !== ref), { id: ref, quantity: planQuantity, previous }
                ]);
            }
        }
        return updateTypeBalance(data, id, type, before);
    }

    function updateTypeBalance(data, id, type, before) {
        const surplus = surplusStock(type);
        if (type.stockOffset === null && surplus > 0) {
            const priorSurplus = surplusStock(before);
            if (surplus > priorSurplus) type.stockOffset = stockUsedTotal(before) - priorSurplus;
        }
        type.stock = stockBalance(type.stockOffset, stockUsedTotal(type), surplus);
        return { ...data, types: { ...data.types, [id]: type } };
    }

    function removeDailyEntry(data, mode, id, day, entryId) {
        if (!isDateKey(day) || !isEntryId(entryId)) return data;
        const before = recordOwner(data, mode, id);
        if (!before?.extraEntries[day]?.[entryId]) return data;
        const owner = setExtraEntry(before, day, entryId, null);
        if (!isTypeMode(mode)) return owner;
        const type = hasDayPlanCounts(owner, day) ? owner : setPlanLink(owner, day, null);
        return updateTypeBalance(data, id, type, before);
    }

    function setFinishedDefect(data, typeId, entryId, entry) {
        if (!isEntryId(entryId) || !Object.hasOwn(data.types, typeId)) return data;
        const before = data.types[typeId];
        const previous = before.finishedDefects[entryId];
        const finishedDefects = { ...before.finishedDefects };
        if (entry === null) {
            if (!previous) return data;
            delete finishedDefects[entryId];
        } else {
            if (!isFinishedDefect(entry) || (previous && (entry.ref !== previous.ref || entry.day !== previous.day || entry.count === previous.count))) return data;
            const { day, ref, count } = entry;
            finishedDefects[entryId] = { day, ref, count };
        }
        return updateTypeBalance(data, typeId, { ...before, finishedDefects }, before);
    }

    function collectPlanCredits(credits, page, data) {
        for (const [id, type] of Object.entries(data.types)) {
            const product = `${page}:${id}`;
            for (const [ref, { completed, used, defects }] of planAmounts(type)) {
                const previous = credits.get(ref);
                const loss = (previous?.defects ?? 0) + defects;
                credits.set(ref, {
                    product: !previous || previous.product === product ? product : null,
                    count: (previous?.count ?? 0) + completed + used,
                    ...(loss ? { defects: loss } : {})
                });
            }
        }
    }

    function rebaseStock(type, before, draft, latest) {
        const priorRules = new Map(before.stockSurplusPlans.map(plan => [plan.id, plan]));
        const rules = new Map(latest.stockSurplusPlans.map(plan => [plan.id, plan]));
        const changes = draft.stockSurplusPlans.filter(plan => {
            const prior = priorRules.get(plan.id);
            return !prior || plan.quantity !== prior.quantity || plan.previous !== prior.previous;
        });
        if (changes.length) {
            const latestAmounts = planAmounts(latest);
            const mergedAmounts = planAmounts(type);
            for (const plan of changes) {
                const prior = priorRules.get(plan.id);
                const current = rules.get(plan.id);
                const latestAmount = latestAmounts.get(plan.id);
                if (current && (!prior || current.quantity !== prior.quantity || current.previous !== prior.previous
                    || planSurplus(latestAmount, current.quantity) > current.previous)) continue;
                if (prior && !current) continue;
                if ((mergedAmounts.get(plan.id)?.completed ?? 0) > (latestAmount?.completed ?? 0)) {
                    const previous = Math.max(plan.previous, planSurplus(latestAmount, plan.quantity));
                    rules.set(plan.id, { ...plan, previous });
                }
            }
        }
        const merged = { ...type, stockSurplusPlans: normalizeSurplusPlans([...rules.values()]) };
        const surplus = surplusStock(merged);
        const latestSurplus = surplusStock(latest);
        // A balance initialized by surplus must not overwrite a confirmed manual stock quantity.
        const initialSurplus = surplusStock(before);
        const automaticOpening = before.stockOffset === null && draft.stockOffset === stockUsedTotal(before) - initialSurplus
            && surplusStock(draft) > initialSurplus;
        if (automaticOpening) merged.stockOffset = latest.stockOffset;
        if (merged.stockOffset === null && surplus > latestSurplus
            && (automaticOpening || (before.stockOffset === null && draft.stockOffset === null && latest.stockOffset === null))) {
            merged.stockOffset = stockUsedTotal(latest) - latestSurplus;
        }
        merged.stock = stockBalance(merged.stockOffset, stockUsedTotal(merged), surplus);
        return merged;
    }

    function rebaseNewPlanLink(link, completed, used, latestCompleted = 0, latestUsed = 0) {
        if (link && ((completed ?? 0) > latestCompleted || (used ?? 0) > latestUsed)) {
            return makePlanLink(link.ref, Math.max(link.baseline, latestCompleted), Math.max(link.stockBaseline ?? 0, latestUsed));
        }
    }

    function rebaseExtraEntries(base, local, remote, reapplyDraft) {
        const merged = { ...remote };
        for (const day of new Set([...Object.keys(base), ...Object.keys(local)])) {
            const before = base[day] ?? {};
            const draft = local[day] ?? {};
            const latest = remote[day] ?? {};
            const entries = { ...latest };
            for (const id of new Set([...Object.keys(before), ...Object.keys(draft)])) {
                // Removing the last value from a row must not erase another device's entry in its other column.
                const { planLink: oldLink, ...oldCounts } = before[id] ?? {};
                const { planLink: draftLink, ...draftCounts } = draft[id] ?? {};
                const { planLink: latestLink, ...latestCounts } = latest[id] ?? {};
                const entry = reapplyDraft(oldCounts, draftCounts, latestCounts);
                if (!Object.keys(entry).length) {
                    delete entries[id];
                    continue;
                }
                if (latestLink !== undefined || draftLink !== undefined || oldLink !== undefined) {
                    // Keep a confirmed association whole, even when another column is edited concurrently.
                    entry.planLink = latestLink || (oldLink
                        ? (!latest[id] && draftLink)
                        : rebaseNewPlanLink(draftLink, entry.completed, entry.stockUsed, latestCounts.completed, latestCounts.stockUsed)) || false;
                }
                entries[id] = entry;
            }
            if (Object.keys(entries).length) merged[day] = entries;
            else delete merged[day];
        }
        return merged;
    }

    function rebaseBoxDraft(base, local, remote, reapplyDraft) {
        const merged = reapplyDraft(base, local, remote);
        merged.extraEntries = rebaseExtraEntries(base.extraEntries, local.extraEntries, remote.extraEntries, reapplyDraft);
        for (const [id, draft] of Object.entries(local.types)) {
            const before = base.types[id];
            const latest = remote.types[id];
            let type = { ...merged.types[id], extraEntries: rebaseExtraEntries(before.extraEntries, draft.extraEntries, latest.extraEntries, reapplyDraft) };
            const oldCompleted = recordCounts(before, 'completed', true);
            const oldUsed = recordCounts(before, 'stockUsed', true);
            const draftCompleted = recordCounts(draft, 'completed', true);
            const draftUsed = recordCounts(draft, 'stockUsed', true);
            const days = new Set([...Object.keys(oldCompleted), ...Object.keys(draftCompleted), ...Object.keys(oldUsed), ...Object.keys(draftUsed)]);
            for (const day of days) {
                const completed = dailyTotal(type, 'completed', day, true);
                const used = dailyTotal(type, 'stockUsed', day, true);
                const latestCompleted = dailyTotal(latest, 'completed', day, true);
                const latestUsed = dailyTotal(latest, 'stockUsed', day, true);
                const oldLink = before.planLinks?.[day];
                const latestLink = latest.planLinks?.[day];
                if (draftCompleted[day] === oldCompleted[day] && draftUsed[day] === oldUsed[day]) continue;
                if (latestCompleted === oldCompleted[day] && latestUsed === oldUsed[day]
                    && latestLink?.ref === oldLink?.ref && latestLink?.baseline === oldLink?.baseline
                    && latestLink?.stockBaseline === oldLink?.stockBaseline) continue;

                // A concurrent save may already have credited part of this total.
                const draftLink = draft.planLinks?.[day];
                let link = null;
                if (completed !== undefined || used !== undefined) {
                    link = latestLink ?? null;
                    if (!link && !oldLink) {
                        link = rebaseNewPlanLink(draftLink, completed, used, latestCompleted, latestUsed);
                    }
                }
                type = setPlanLink(type, day, link);
            }

            merged.types[id] = rebaseStock(type, before, draft, latest);
        }
        return merged;
    }

    function mountFinishedDefects(panel, { page, today, planProgress, state, save, setInput }) {
        const doc = panel.ownerDocument;
        const form = panel.querySelector('[data-saitai-finished-form]');
        const planSelect = panel.querySelector('[data-saitai-finished-plan]');
        const dateInput = panel.querySelector('[data-saitai-finished-date]');
        const countInput = panel.querySelector('[data-saitai-finished-new-count]');
        const status = panel.querySelector('[data-saitai-finished-status]');
        const list = panel.querySelector('[data-saitai-finished-records]');
        const submit = form.querySelector('button');
        const visible = new Map();
        let optionsKey = '';
        countInput.max = MAX_COUNT;

        function showStatus(text, error = false) {
            status.textContent = text;
            status.hidden = !text;
            status.classList.toggle('is-error', error);
        }

        function render(force = false) {
            if (panel.hidden) return;
            const { data, year, month, editable } = state();
            const targets = planProgress?.finishedDefectTargets?.(page, data);
            const key = JSON.stringify(targets ?? null);
            if (key !== optionsKey) {
                optionsKey = key;
                const selected = planSelect.value;
                const placeholder = targets?.length ? '選択してください' : targets ? '対象の生産予定がありません' : '生産予定を確認できません';
                planSelect.replaceChildren(new global.Option(placeholder, ''),
                    ...(targets ?? []).map(({ label, ref }) => new global.Option(label, ref)));
                if (targets?.some(({ ref }) => ref === selected)) planSelect.value = selected;
            }
            planSelect.disabled = submit.disabled = !editable || !targets?.length;
            dateInput.disabled = countInput.disabled = !editable;
            dateInput.min = dateKey(year, month, 1);
            dateInput.max = dateKey(year, month, daysInMonth(year, month));
            const prefix = dateInput.min.slice(0, 7);
            if (!dateInput.value.startsWith(prefix)) dateInput.value = today.startsWith(prefix) ? today : dateInput.min;

            const entries = Object.entries(data.types).flatMap(([typeId, type]) =>
                Object.entries(type.finishedDefects).filter(([, entry]) => entry.day.startsWith(prefix))
                    .map(([id, entry]) => ({ ...entry, id, typeId, name: type.name })));
            entries.sort((a, b) => b.day.localeCompare(a.day) || b.id.localeCompare(a.id));
            const keys = new Set(entries.map(entry => `${entry.typeId}:${entry.id}`));
            for (const [id, row] of visible) {
                if (!keys.has(id)) {
                    row.remove();
                    visible.delete(id);
                }
            }
            let previous;
            for (const entry of entries) {
                const id = `${entry.typeId}:${entry.id}`;
                let row = visible.get(id);
                if (!row) {
                    row = doc.createElement('div');
                    row.className = 'saitai-box-finished-row';
                    row.dataset.type = entry.typeId;
                    row.dataset.entry = entry.id;
                    row.setAttribute('role', 'listitem');
                    row.innerHTML = `<time></time><span></span>
                        <input type="number" inputmode="numeric" min="1" max="${MAX_COUNT}" step="1" data-saitai-finished-count required>
                        <button type="button" class="saitai-box-entry-action" title="記録を削除">×</button>`;
                    visible.set(id, row);
                }
                if (previous && row.previousElementSibling !== previous) previous.after(row);
                else if (!previous && list.firstElementChild !== row) list.prepend(row);
                previous = row;
                const [date, product, count, remove] = row.children;
                const [, number, name] = /^row-(\d+):[^:]*:(.*)$/s.exec(entry.ref) ?? [];
                const label = number ? `${number}行目：${name}` : entry.name;
                date.dateTime = date.textContent = entry.day;
                product.textContent = label;
                count.setAttribute('aria-label', `${entry.day} ${label}の完成品不良数`);
                remove.setAttribute('aria-label', `${entry.day} ${label}の完成品不良を削除`);
                count.disabled = remove.disabled = !editable;
                setInput(count, entry.count, force);
            }
            list.hidden = !entries.length;
        }

        form.addEventListener('submit', event => {
            event.preventDefault();
            const { data, editable } = state();
            if (!editable || !form.reportValidity()) return;
            const target = planProgress?.finishedDefectTargets?.(page, data)?.find(({ ref }) => ref === planSelect.value);
            if (!target) {
                showStatus('対象の生産予定を選び直してください', true);
                render();
                return;
            }
            const entry = { day: dateInput.value, ref: target.ref, count: Number(countInput.value) };
            const next = setFinishedDefect(data, target.typeId, `entry-${Date.now()}-${global.crypto.randomUUID()}`, entry);
            if (next === data) {
                showStatus('日付と不良数を確認してください', true);
                return;
            }
            countInput.value = '';
            showStatus('');
            save(next);
        });
        function commitCount(count) {
            const { data, editable } = state();
            if (!editable || !count.matches('[data-saitai-finished-count]')) return;
            if (count.value === count.defaultValue && !count.validity.badInput) return;
            const { type, entry } = count.parentElement.dataset;
            const record = data.types[type]?.finishedDefects?.[entry];
            if (!record) return;
            if (!count.validity.valid) {
                showStatus('不良数は1以上の整数を入力してください', true);
                setInput(count, record.count, true);
                return;
            }
            showStatus('');
            save(setFinishedDefect(data, type, entry, { ...record, count: Number(count.value) }));
        }
        list.addEventListener('change', event => commitCount(event.target));
        list.addEventListener('focusout', event => commitCount(event.target));
        list.addEventListener('keydown', event => {
            if (event.key !== 'Enter' || event.isComposing || !event.target.matches('[data-saitai-finished-count]')) return;
            event.preventDefault();
            commitCount(event.target);
            event.target.blur();
        });
        list.addEventListener('click', event => {
            const button = event.target.closest('button');
            const { data, editable } = state();
            if (!button || !editable) return;
            const { type, entry } = button.parentElement.dataset;
            if (!data.types[type]?.finishedDefects?.[entry] || !global.confirm('この完成品不良の記録を削除しますか？')) return;
            showStatus('');
            save(setFinishedDefect(data, type, entry, null));
        });
        planProgress?.subscribe?.(() => render());
        return { render };
    }

    function mount(root, { database, path, page = 'saitai-box', sharedSync = global.SharedSync, planProgress, now = new Date(), isHoliday = () => false }) {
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
        const modeButtons = Array.from(root.querySelectorAll('[data-saitai-mode]'));
        const typeTabs = $('[data-saitai-types]');
        const stockSetting = $('[data-saitai-type-setting]');
        const stockLabel = $('[data-saitai-stock-label]');
        const unfinishedInput = $('[data-saitai-edit="unfinished"]');
        const stockInput = $('[data-saitai-edit="stock"]');
        const summaryInputs = [unfinishedInput, stockInput];
        const status = $('[data-saitai-status]');
        const finishedDefectPanel = $('[data-saitai-finished-defects]');
        const logStatus = $('[data-saitai-log-status]');
        const logTable = $('table');
        const countLabels = logTable.querySelectorAll('.saitai-box-count-label');
        const monthTotals = logTable.querySelectorAll('[data-saitai-month-total]');
        const rows = $('tbody');

        root.setAttribute('aria-label', title);
        unfinishedInput.id = `${page}-unfinished`;
        stockInput.id = `${page}-stock`;
        $('[data-saitai-total-label]').textContent = `${title}残数`;
        typeTabs.toggleAttribute('data-single-type', typeIds.length === 1);

        const otherPage = page === 'saitai-box' ? 'saitai-box-kiri' : 'saitai-box';
        pageSwitch.href = `index.html?view=${otherPage}`;
        pageSwitch.textContent = `${PAGES[otherPage].title}へ`;
        pageSwitch.dataset.saitaiPageLink = otherPage;

        let data = normalizePage(sharedSync?.readLocalJson(snapshotKey, null).value);
        const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(now);
        let [year, month] = today.split('-').map(Number);
        let mode = 'completed';
        let typeId = typeIds[0];
        const dayRows = new Map();
        const drafts = new Map();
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
        const finishedDefects = mountFinishedDefects(finishedDefectPanel, {
            page, today, planProgress, setInput,
            state: () => ({ data, year, month, editable: canEdit() }),
            save: next => {
                saveData(next);
                renderValues(true);
            }
        });

        function dailyFields(records, day, label, entryId = '') {
            return records.map((record, i) => {
                const input = `<input type="number" inputmode="numeric" min="0" max="${MAX_COUNT}" step="1" data-saitai-edit="daily" data-saitai-daily-mode="${record}" data-date="${day}" data-saitai-entry="${entryId}" aria-label="${label} ${RECORD_LABELS[record]}" autocomplete="off" disabled>`;
                if (i) return `<td>${input}</td>`;
                const action = entryId
                    ? `<button type="button" class="saitai-box-entry-action" data-saitai-remove-entry="${entryId}" data-date="${day}" title="記入枠を削除" disabled><span aria-hidden="true">×</span></button>`
                    : `<button type="button" class="saitai-box-entry-action" data-saitai-add-day="${day}" aria-label="${label}の記入枠を追加" title="記入枠を追加" disabled><span aria-hidden="true">+</span></button>`;
                return `<td><div class="saitai-box-entry-controls">${action}${input}</div></td>`;
            }).join('');
        }

        function renderExtraRows(owner, records, editable) {
            for (const [day, { row, button, label, extras }] of dayRows) {
                button.disabled = !editable;
                const ids = new Set([...Object.keys(owner.extraEntries[day] ?? {}), ...(drafts.get(day) ?? [])]);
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
                        extra.innerHTML = `<td class="saitai-box-entry-number" aria-hidden="true"></td>${dailyFields(records, day, label, id)}`;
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
            const view = RECORD_VIEWS[mode];
            logTable.setAttribute('aria-label', hasConfirmedData && mode === 'completed' ? type.name : view.title);
            const stockOutOfRange = hasConfirmedData && mode === 'completed' && type.stock !== null && !isCount(type.stock);
            const text = message || (!sync ? '共有データに接続できません' : sync.isPaused() ? '保存を保留中' :
                !hasConfirmedData ? '共有データを読み込み中' : stockOutOfRange ? '在庫数が範囲外です。在庫数や使用記録を確認してください'
                    : sync.getPending() ? '保存中' : saved ? '保存済み' : '');
            setText(status, text);
            status.classList.toggle('is-error', Boolean(message || stockOutOfRange));
            logStatus.hidden = !text;
            if (!hasConfirmedData) return;

            const editable = canEdit();
            finishedDefects.render(force);
            const unfinished = unfinishedTotal(data);
            setInput(unfinishedInput, unfinished, force);
            unfinishedInput.classList.toggle('is-negative', unfinished < 0);
            setText(stockLabel, `${type.name}在庫数`);
            setInput(stockInput, type.stock, force);
            stockInput.classList.toggle('is-negative', stockOutOfRange);
            for (const input of summaryInputs) input.disabled = !editable;

            const owner = mode === 'completed' ? type : data;
            renderExtraRows(owner, view.records, editable);
            const totals = Object.fromEntries(view.records.map(record => [record, 0]));
            for (const input of rows.querySelectorAll('input')) {
                const record = input.dataset.saitaiDailyMode;
                const count = entryCount(owner, record, input.dataset.date, input.dataset.saitaiEntry);
                setInput(input, count, force);
                input.disabled = !editable;
                totals[record] += count ?? 0;
            }
            view.records.forEach((record, i) => setText(monthTotals[i], totals[record].toLocaleString('ja-JP')));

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
            const { records } = RECORD_VIEWS[mode];
            finishedDefectPanel.hidden = showType;
            typeTabs.hidden = !showType;
            stockSetting.hidden = !showType;
            records.forEach((record, i) => setText(countLabels[i], RECORD_LABELS[record]));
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
                    <td class="saitai-box-date-cell">
                        <time datetime="${key}"${key === today ? ' aria-current="date"' : ''}>${label}</time>
                    </td>
                    ${dailyFields(records, key, label)}
                </tr>`);
            }
            drafts.clear();
            dayRows.clear();
            rows.innerHTML = days.join('');
            for (const row of rows.children) {
                const time = row.querySelector('time');
                dayRows.set(time.dateTime, { row, label: time.textContent, button: row.querySelector('[data-saitai-add-day]'), extras: new Map() });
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
                    const owner = recordOwner(data, record, typeId);
                    const previous = entryCount(owner, record, day, entryId);
                    if (record === 'stockUsed') message = stockUsageError(owner, previous, number);
                    let ref = isTypeMode(record) ? entryPlanLink(owner, day, entryId)?.ref : undefined;
                    if (!message && isTypeMode(record) && number > (previous ?? 0) && !ref) {
                        ref = planProgress?.findPlan(page, typeId, data);
                        if (ref === undefined && record === 'stockUsed') {
                            message = '生産予定を確認できません。接続後に在庫使用数を入力してください';
                            renderValues(true);
                            return;
                        }
                        if (ref === undefined) message = '生産予定を確認できなかったため、完成数のみ記録します';
                        else if (record === 'stockUsed' && ref === null) message = '同じ製品の未完了の予定がないため、在庫だけを減らします';
                    }
                    const planQuantity = record === 'completed' && ref ? planProgress?.targetFor(ref) : undefined;
                    next = setDailyCount(data, record, typeId, day, number, ref, planQuantity, entryId);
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
                const record = RECORD_VIEWS[mode].records[0];
                const owner = recordOwner(data, record, typeId);
                const row = dayRows.get(date);
                if (owner.extraEntries[date]?.[removeId] && !global.confirm(`${row.label}のこの枠の記録を削除しますか？\n残数・在庫・生産予定への反映も取り消します。`)) return;
                const extra = row.extras.get(removeId);
                extra.previousElementSibling.querySelector('button').focus({ preventScroll: true });
                drafts.get(date)?.delete(removeId);
                message = '';
                saveData(removeDailyEntry(data, record, typeId, date, removeId));
                renderValues();
                return;
            }
            const day = button.dataset.saitaiAddDay;
            if (day && canEdit()) {
                const id = `entry-${Date.now()}-${global.crypto.randomUUID()}`;
                if (!drafts.has(day)) drafts.set(day, new Set());
                drafts.get(day).add(id);
                renderValues();
                dayRows.get(day).extras.get(id).querySelector('input').focus();
                return;
            }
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

    const api = { TYPE_IDS, PAGES, normalize, unfinishedTotal, setUnfinishedTotal, setStock, getCounts, setDailyCount,
        removeDailyEntry, setFinishedDefect, collectPlanCredits, rebaseBoxDraft, mount };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else global.SaitaiBox = api;
})(globalThis);
