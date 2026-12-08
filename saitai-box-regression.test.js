'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { TYPE_IDS, normalize, setDailyCount, getCounts, setUnfinishedTotal, unfinishedTotal, setStock,
    removeDailyEntry, removeVisibleEntry, rebaseBoxDraft } = require('./saitai-box');

const day = '2026-12-04';
const type = TYPE_IDS[0];

function readDraftReapply() {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'shared-sync.js'), 'utf8'), {
        window, document: { baseURI: 'http://localhost/', addEventListener() {} }, URL, JSON
    });
    return window.SharedSync.reapplyDraft;
}

test('saitai box has nine separate completion records and one shared unfinished total', () => {
    let data = setUnfinishedTotal(normalize(null), 1000);
    assert.equal(TYPE_IDS.length, 9);
    TYPE_IDS.forEach((id, index) => { data = setDailyCount(data, 'completed', id, day, index + 1); });
    data = setDailyCount(data, 'defects', type, day, 7);
    data = setDailyCount(data, 'rework', type, day, 4);

    assert.equal(unfinishedTotal(data), 952);
    TYPE_IDS.forEach((id, index) => {
        assert.deepEqual(getCounts(data, 'completed', id), { [day]: index + 1 });
    });
    assert.deepEqual(getCounts(data, 'defects'), { [day]: 7 });
    assert.deepEqual(getCounts(data, 'rework'), { [day]: 4 });
});

test('kiri saitai box has one named type and the same independent totals and records', () => {
    const regular = normalize({
        unfinishedOffset: 1000,
        types: { [type]: { name: 'Regular', stock: 60, completed: { [day]: 20 } } }
    });
    const page = 'saitai-box-kiri';
    let kiri = normalize(null, page);
    assert.deepEqual(Object.keys(kiri.types), [type]);
    assert.equal(kiri.types[type].name, '鶴亀社名無し');
    kiri = setUnfinishedTotal(kiri, 100);
    kiri = setDailyCount(kiri, 'completed', type, day, 12);
    kiri = setDailyCount(kiri, 'defects', type, day, 4);
    kiri = setDailyCount(kiri, 'rework', type, day, 3);
    kiri = setStock(kiri, type, 23);

    assert.equal(unfinishedTotal(kiri), 87);
    assert.equal(kiri.types[type].stock, 23);
    assert.equal(kiri.types[type].name, '鶴亀社名無し');
    assert.strictEqual(setDailyCount(kiri, 'completed', TYPE_IDS[1], day, 1), kiri);
    assert.strictEqual(setStock(kiri, TYPE_IDS[1], 1), kiri);
    assert.deepEqual(normalize(kiri, page), kiri);
    assert.deepEqual(getCounts(kiri, 'completed', type), { [day]: 12 });
    assert.deepEqual(getCounts(kiri, 'defects'), { [day]: 4 });
    assert.deepEqual(getCounts(kiri, 'rework'), { [day]: 3 });
    assert.equal(regular.types[type].name, 'Regular');
    assert.equal(regular.types[type].stock, 60);
    assert.equal(unfinishedTotal(regular), 980);
    assert.deepEqual(getCounts(regular, 'completed', type), { [day]: 20 });
});

test('editing or clearing a daily quantity applies only its difference', () => {
    for (const [mode, sign] of [['completed', -1], ['defects', -1], ['rework', 1]]) {
        const base = setUnfinishedTotal(normalize(null), 100);
        const entered = setDailyCount(base, mode, type, day, 12);
        const edited = setDailyCount(entered, mode, type, day, 20);
        assert.equal(unfinishedTotal(entered), 100 + sign * 12, mode);
        assert.equal(unfinishedTotal(edited), 100 + sign * 20, mode);
        assert.strictEqual(setDailyCount(edited, mode, type, day, 20), edited, mode);
        assert.deepEqual(setDailyCount(edited, mode, type, day, null), base, mode);
    }
});

test('manual total adjustment preserves all dates and still reflects subsequent entries', () => {
    let data = setUnfinishedTotal(normalize(null), 100);
    data = setDailyCount(data, 'completed', type, '2026-11-30', 30);
    data = setDailyCount(data, 'defects', type, day, 2);
    data = setDailyCount(data, 'rework', type, day, 6);
    assert.equal(unfinishedTotal(data), 74);
    const adjusted = setUnfinishedTotal(data, 160);
    assert.strictEqual(adjusted.types, data.types);
    assert.strictEqual(adjusted.defects, data.defects);
    assert.strictEqual(adjusted.rework, data.rework);
    assert.equal(unfinishedTotal(adjusted), 160);
    assert.equal(unfinishedTotal(setDailyCount(adjusted, 'completed', type, day, 10)), 150);
    assert.equal(unfinishedTotal(setDailyCount(adjusted, 'completed', type, '2026-11-30', 25)), 165);
    assert.strictEqual(setUnfinishedTotal(adjusted, 160), adjusted);
});

test('stock and daily edits preserve registered names while keeping quantities independent', () => {
    const data = normalize({ unfinishedOffset: 80, types: { [type]: { name: 'Test box', completed: { [day]: 5 } } } });
    const withStock = setStock(data, type, 50);
    assert.equal(withStock.types[type].name, 'Test box');
    assert.equal(withStock.types[type].stock, 50);
    assert.equal(withStock.types[TYPE_IDS[1]].stock, null);
    assert.equal(unfinishedTotal(withStock), 75);
    assert.deepEqual(getCounts(withStock, 'completed', type), { [day]: 5 });
    assert.equal(setStock(withStock, type, null).types[type].stock, null);
    const moreCompleted = setDailyCount(withStock, 'completed', type, day, 75);
    assert.equal(moreCompleted.types[type].name, 'Test box');
    assert.equal(moreCompleted.types[type].stock, 50);
    assert.equal(unfinishedTotal(moreCompleted), 5);
});

test('stock usage changes only the selected product stock, and corrections apply the difference', () => {
    const base = setStock(setUnfinishedTotal(normalize(null), 1000), type, 50);
    const used = setDailyCount(base, 'stockUsed', type, day, 50);
    assert.equal(used.types[type].stock, 0);
    assert.equal(unfinishedTotal(used), 1000);
    assert.strictEqual(used.types[TYPE_IDS[1]], base.types[TYPE_IDS[1]]);
    assert.deepEqual(getCounts(used, 'completed', type), {});
    assert.deepEqual(getCounts(used, 'stockUsed', type), { [day]: 50 });
    assert.deepEqual(normalize(used), used);
    assert.strictEqual(setDailyCount(used, 'stockUsed', type, day, 50), used);
    assert.strictEqual(setDailyCount(used, 'stockUsed', type, day, 51), used);
    const corrected = setDailyCount(used, 'stockUsed', type, day, 20);
    assert.equal(corrected.types[type].stock, 30);
    assert.equal(unfinishedTotal(corrected), 1000);
    assert.deepEqual(setDailyCount(corrected, 'stockUsed', type, day, null), base);
    const restocked = setStock(corrected, type, 60);
    assert.equal(restocked.types[type].stock, 60);
    assert.deepEqual(getCounts(restocked, 'stockUsed', type), { [day]: 20 });
    assert.equal(setDailyCount(restocked, 'stockUsed', type, '2026-12-05', 12).types[type].stock, 48);
    const noStock = normalize(null);
    assert.strictEqual(setDailyCount(noStock, 'stockUsed', type, day, 1), noStock);
    assert.strictEqual(setDailyCount(base, 'stockUsed', type, day, 51), base);
});

test('completion and stock usage in an extra slot change only their respective balances', () => {
    const base = setStock(setUnfinishedTotal(normalize(null), 1000), type, 80);
    let data = setDailyCount(base, 'completed', type, day, 300);
    data = setDailyCount(data, 'stockUsed', type, day, 10);
    data = setDailyCount(data, 'completed', type, day, 658, 'entry-a');
    assert.equal(unfinishedTotal(data), 42);
    assert.equal(data.types[type].stock, 70);
    data = setDailyCount(data, 'stockUsed', type, day, 40, 'entry-a');
    assert.equal(unfinishedTotal(data), 42);
    assert.equal(data.types[type].stock, 30);
    assert.deepEqual(data.types[type].extraEntries[day], { 'entry-a': { completed: 658, stockUsed: 40 } });
    assert.deepEqual(getCounts(data, 'completed', type), { [day]: 958 });
    assert.deepEqual(getCounts(data, 'stockUsed', type), { [day]: 50 });
    assert.deepEqual(normalize(data), data);
    const removed = removeDailyEntry(data, 'completed', type, day, 'entry-a');
    assert.equal(unfinishedTotal(removed), 700);
    assert.equal(removed.types[type].stock, 70);
    assert.deepEqual(getCounts(removed, 'completed', type), { [day]: 300 });
});

test('blank defects, finished defects, and rework can be recorded separately on the same date', () => {
    let data = setStock(setUnfinishedTotal(normalize(null), 1000), type, 80);
    data = setDailyCount(data, 'defects', type, day, 7);
    data = setDailyCount(data, 'rework', type, day, 4);
    data = setDailyCount(data, 'finishedDefects', type, day, 20);
    data = setDailyCount(data, 'defects', type, day, 5, 'entry-a');
    data = setDailyCount(data, 'rework', type, day, 3, 'entry-a');
    data = setDailyCount(data, 'finishedDefects', type, day, 5, 'entry-a');
    assert.equal(unfinishedTotal(data), 995);
    assert.equal(data.types[type].stock, 80);
    assert.deepEqual(getCounts(data, 'finishedDefects'), { [day]: 25 });
    assert.deepEqual(getCounts(data, 'defects'), { [day]: 12 });
    assert.deepEqual(getCounts(data, 'rework'), { [day]: 7 });
    assert.deepEqual(normalize(data), data);
    const corrected = setDailyCount(data, 'finishedDefects', type, day, 0, 'entry-a');
    assert.equal(corrected.extraEntries[day]['entry-a'].finishedDefects, 0);
    assert.equal(unfinishedTotal(corrected), 995);
    assert.equal(corrected.types[type].stock, 80);
    const cleared = setDailyCount(corrected, 'finishedDefects', type, day, null, 'entry-a');
    assert.deepEqual(cleared.extraEntries[day]['entry-a'], { defects: 5, rework: 3 });
    const removed = removeDailyEntry(cleared, 'defects', type, day, 'entry-a');
    assert.equal(unfinishedTotal(removed), 997);
    assert.deepEqual(getCounts(removed, 'finishedDefects'), { [day]: 20 });
    assert.strictEqual(removeDailyEntry(removed, 'defects', type, day, 'entry-missing'), removed);
    assert.strictEqual(removeDailyEntry(removed, 'defects', type, day, ''), removed);
    assert.strictEqual(setDailyCount(removed, 'finishedDefects', type, day, 4, '__proto__'), removed);
});

test('same-day product and shared adjustment slots can be cleared independently', () => {
    const otherType = TYPE_IDS[1];
    const id = 'entry-a';
    let data = setStock(setUnfinishedTotal(normalize(null), 1000), type, 50);
    data = setDailyCount(data, 'completed', type, day, 100, id);
    data = setDailyCount(data, 'stockUsed', type, day, 20, id);
    data = setDailyCount(data, 'completed', otherType, day, 30, id);
    data = setDailyCount(data, 'defects', type, day, 5, id);
    data = setDailyCount(data, 'finishedDefects', otherType, day, 4, id);
    data = setDailyCount(data, 'rework', type, day, 2, id);
    assert.equal(unfinishedTotal(data), 867);
    const clearProduct = removeDailyEntry(data, 'completed', type, day, id);
    assert.deepEqual(clearProduct.extraEntries, data.extraEntries);
    assert.strictEqual(clearProduct.types[otherType], data.types[otherType]);
    assert.equal(clearProduct.types[type].stock, 50);
    const clearAdjustment = removeDailyEntry(data, 'defects', otherType, day, id);
    assert.strictEqual(clearAdjustment.types, data.types);
    assert.deepEqual(clearAdjustment.extraEntries, {});
    assert.equal(unfinishedTotal(clearAdjustment), 870);
});

test('removing a combined slot preserves other products and other dates', () => {
    const otherType = TYPE_IDS[1];
    const otherDay = '2026-12-05';
    const id = 'entry-a';
    let data = setStock(setUnfinishedTotal(normalize(null), 1000), type, 50);
    data = setDailyCount(data, 'completed', type, day, 100, id);
    data = setDailyCount(data, 'stockUsed', type, day, 20, id);
    data = setDailyCount(data, 'completed', otherType, day, 30, id);
    data = setDailyCount(data, 'defects', type, day, 5, id);
    data = setDailyCount(data, 'finishedDefects', type, day, 4, id);
    data = setDailyCount(data, 'rework', type, day, 2, id);
    data = setDailyCount(data, 'finishedDefects', type, otherDay, 11, id);
    const next = removeVisibleEntry(data, type, day, id);
    assert.equal(next.types[type].stock, 50);
    assert.equal(unfinishedTotal(next), 970);
    assert.deepEqual(next.types[type].extraEntries, {});
    assert.strictEqual(next.types[otherType], data.types[otherType]);
    assert.deepEqual(next.extraEntries, { [otherDay]: { [id]: { finishedDefects: 11 } } });
    assert.strictEqual(removeVisibleEntry(data, 'type-10', day, id), data);
    assert.strictEqual(removeVisibleEntry(data, type, day, ''), data);
});

test('old saved stock stays unchanged after retirement, including already credited surplus', () => {
    for (const page of ['saitai-box', 'saitai-box-kiri']) {
        const legacy = { types: { [type]: {
            stock: 58,
            stockOffset: 20,
            completed: { [day]: 638 },
            stockUsed: { [day]: 20 },
            planLinks: { [day]: { ref: 'row-1:-:Box A', baseline: 0 } },
            stockSurplusPlans: [{ id: 'row-1:-:Box A', quantity: 600, previous: 0 }],
            extraEntries: { [day]: { 'entry-a': { stockUsed: 20, planLink: { ref: 'row-1:-:Box A', baseline: 0 } } } }
        } } };
        const data = normalize(legacy, page);
        assert.equal(data.types[type].stock, 58);
        assert.equal(data.types[type].stockOffset, 98);
        assert.deepEqual(data.types[type].extraEntries[day], { 'entry-a': { stockUsed: 20 } });
        assert.equal(data.types[type].stockSurplusPlans, undefined);
        assert.deepEqual(normalize(data, page), data);
        const more = setDailyCount(data, 'completed', type, day, 800);
        assert.equal(more.types[type].stock, 58);
        assert.equal(unfinishedTotal(more), unfinishedTotal(data) - 162);
        const used = setDailyCount(more, 'stockUsed', type, day, 25);
        assert.equal(used.types[type].stock, 53);
        assert.equal(unfinishedTotal(used), unfinishedTotal(more));
        const corrected = removeDailyEntry(used, 'completed', type, day, 'entry-a');
        assert.equal(corrected.types[type].stock, 73);
        assert.deepEqual(normalize(corrected, page), corrected);
    }
});

test('old finished defect logs keep their dates, counts and source on upgrade, including when slot IDs collide', () => {
    const older = '2026-12-03';
    const reference = 'row-2:-:Box A';
    const legacy = {
        unfinishedOffset: 1000,
        defects: { [day]: 19 },
        finishedDefects: { [older]: 12 },
        rework: { [day]: 47 },
        extraEntries: { [day]: { 'entry-a': { defects: 3 } } },
        types: { [type]: {
            stock: 500,
            completed: { [day]: 50 },
            finishedDefects: {
                'entry-a': { day, ref: reference, count: 5 },
                'entry-b': { day, ref: reference, count: 4 },
                'entry-c': { day: older, ref: reference, count: 2 }
            }
        } }
    };
    const before = structuredClone(legacy);
    const data = normalize(legacy);
    assert.deepEqual(legacy, before);
    assert.deepEqual(getCounts(data, 'finishedDefects'), { [day]: 9, [older]: 14 });
    assert.deepEqual(data.extraEntries[day]['entry-a'], { defects: 3 });
    assert.deepEqual(data.extraEntries[day]['entry-b'], {
        finishedDefects: 4, legacyFinishedDefect: { typeId: type, id: 'entry-b', ref: reference }
    });
    assert.deepEqual(normalize(data), data);
    const bothFormats = { ...data, types: { ...data.types, [type]: { ...data.types[type], finishedDefects: legacy.types[type].finishedDefects } } };
    assert.deepEqual(normalize(bothFormats), data);
    assert.equal(data.types[type].finishedDefects, undefined);
    const deleted = removeDailyEntry(data, 'defects', type, day, 'entry-b');
    assert.deepEqual(getCounts(normalize(deleted), 'finishedDefects'), { [day]: 5, [older]: 14 });
    assert.equal(unfinishedTotal(deleted), unfinishedTotal(data));
    assert.equal(deleted.types[type].stock, 500);
});

test('invalid quantities and dates are not saved and zero is distinct from blank', () => {
    const data = normalize(null);
    for (const invalid of [-1, 3.5, Infinity, NaN, '4', 1_000_000_000]) {
        assert.strictEqual(setDailyCount(data, 'completed', type, day, invalid), data);
        assert.strictEqual(setStock(data, type, invalid), data);
        assert.strictEqual(setUnfinishedTotal(data, invalid), data);
    }
    for (const invalid of ['2026-02-29', '2026-13-01', '2026-12-00', '__proto__']) {
        assert.strictEqual(setDailyCount(data, 'completed', type, invalid, 5), data);
    }
    assert.strictEqual(setDailyCount(data, 'completed', 'type-10', day, 5), data);
    const zero = setDailyCount(data, 'completed', type, '2028-02-29', 0);
    assert.equal(getCounts(zero, 'completed', type)['2028-02-29'], 0);
    assert.deepEqual(setDailyCount(zero, 'completed', type, '2028-02-29', null), data);
    assert.equal(unfinishedTotal(setDailyCount(data, 'defects', type, day, 1)), -1);
});

test('sparse Firebase snapshots are readable without inserting missing records', () => {
    const saved = { unfinishedOffset: -4, types: { [type]: { name: 'Box', stock: 0, completed: { [day]: 20 } } }, rework: { [day]: 30 } };
    const data = normalize(saved);
    assert.deepEqual(normalize(data), data);
    assert.equal(data.types[type].stock, 0);
    assert.deepEqual(getCounts(data, 'completed', TYPE_IDS[1]), {});
    assert.deepEqual(getCounts(data, 'defects'), {});
    assert.equal(unfinishedTotal(data), 6);
});

test('latest-data refresh preserves remote entries when clearing a local date or editing totals', () => {
    let base = setUnfinishedTotal(normalize(null), 100);
    base = setDailyCount(base, 'completed', type, day, 10);
    base = setDailyCount(base, 'defects', type, day, 2);
    let draft = setDailyCount(base, 'completed', type, day, null);
    draft = setDailyCount(draft, 'defects', type, day, null);
    draft = setUnfinishedTotal(draft, 85);
    let remote = setDailyCount(base, 'completed', type, '2026-12-05', 12);
    remote = setDailyCount(remote, 'defects', type, '2026-12-05', 3);
    remote = setStock(remote, type, 22);
    remote.types[TYPE_IDS[1]].name = 'Kept';
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.deepEqual(getCounts(merged, 'completed', type), { '2026-12-05': 12 });
    assert.deepEqual(getCounts(merged, 'defects'), { '2026-12-05': 3 });
    assert.equal(merged.types[type].stock, 22);
    assert.equal(merged.types[TYPE_IDS[1]].name, 'Kept');
    assert.equal(unfinishedTotal(merged), 70);
});

test('refresh merges separate usage days without losing a manual inventory adjustment', () => {
    const base = setStock(normalize(null), type, 50);
    const otherDay = '2026-12-05';
    const draft = setDailyCount(base, 'stockUsed', type, day, 30);
    const remote = setDailyCount(setStock(base, type, 80), 'stockUsed', type, otherDay, 15);
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.deepEqual(getCounts(merged, 'stockUsed', type), { [day]: 30, [otherDay]: 15 });
    assert.equal(merged.types[type].stock, 35);
    assert.equal(unfinishedTotal(merged), 0);
});

test('removing the only additional value does not erase a concurrent count in the same row or another row', () => {
    const base = setDailyCount(normalize(null), 'defects', type, day, 3, 'entry-a');
    const draft = removeDailyEntry(base, 'defects', type, day, 'entry-a');
    let remote = setDailyCount(base, 'rework', type, day, 2, 'entry-a');
    remote = setDailyCount(remote, 'defects', type, day, 1, 'entry-b');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.deepEqual(merged.extraEntries[day], { 'entry-a': { rework: 2 }, 'entry-b': { defects: 1 } });
    assert.equal(unfinishedTotal(merged), 1);
});

test('refresh combines independent completion slots without creating stock', () => {
    const base = setDailyCount(setStock(normalize(null), type, 100), 'completed', type, day, 500);
    const draft = setDailyCount(base, 'completed', type, day, 100, 'entry-a');
    const remote = setDailyCount(base, 'completed', type, day, 55, 'entry-b');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.equal(merged.types[type].completed[day], 500);
    assert.deepEqual(getCounts(merged, 'completed', type), { [day]: 655 });
    assert.equal(merged.types[type].stock, 100);
    assert.equal(unfinishedTotal(merged), -655);
});

test('concurrent finished defect records preserve other columns without affecting balances', () => {
    const base = setStock(setUnfinishedTotal(normalize(null), 100), type, 10);
    const local = setDailyCount(base, 'finishedDefects', type, day, 3, 'entry-a');
    let remote = setDailyCount(base, 'finishedDefects', type, day, 4, 'entry-b');
    remote = setDailyCount(remote, 'rework', type, day, 2, 'entry-a');
    const merged = normalize(rebaseBoxDraft(base, local, remote, readDraftReapply()));
    assert.deepEqual(merged.extraEntries[day], {
        'entry-a': { finishedDefects: 3, rework: 2 }, 'entry-b': { finishedDefects: 4 }
    });
    assert.equal(unfinishedTotal(merged), 102);
    assert.equal(merged.types[type].stock, 10);
    assert.strictEqual(setDailyCount(merged, 'finishedDefects', type, '2026-02-31', 4), merged);
});
