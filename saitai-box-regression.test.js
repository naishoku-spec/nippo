'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { TYPE_IDS, normalize, setDailyCount, getCounts, setUnfinishedTotal, unfinishedTotal, setStock,
    removeDailyEntry, setFinishedDefect, collectPlanCredits, rebaseBoxDraft } = require('./saitai-box');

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
    const used = setDailyCount(base, 'stockUsed', type, day, 50, 'batch-A');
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
    assert.strictEqual(setDailyCount(noStock, 'stockUsed', type, day, 1, 'batch-A'), noStock);
    assert.strictEqual(setDailyCount(base, 'stockUsed', type, day, 51, 'batch-A'), base);
});

test('extra entries can fill the same open plan while keeping their counts and balances separate', () => {
    const base = setStock(setUnfinishedTotal(normalize(null), 1000), type, 80);
    let data = setDailyCount(base, 'completed', type, day, 300, 'first-plan', 600);
    data = setDailyCount(data, 'stockUsed', type, day, 10, 'first-plan');
    data = setDailyCount(data, 'completed', type, day, 250, 'first-plan', 600, 'entry-a');
    data = setDailyCount(data, 'stockUsed', type, day, 40, 'first-plan', undefined, 'entry-a');
    assert.equal(data.types[type].stock, 30);
    assert.equal(unfinishedTotal(data), 450);

    const surplus = setDailyCount(data, 'completed', type, day, 58, 'first-plan', 600, 'entry-b');
    assert.equal(surplus.types[type].completed[day], 300);
    assert.equal(surplus.types[type].stockUsed[day], 10);
    assert.deepEqual(surplus.types[type].extraEntries[day], {
        'entry-a': { completed: 250, stockUsed: 40, planLink: { ref: 'first-plan', baseline: 0 } },
        'entry-b': { completed: 58, planLink: { ref: 'first-plan', baseline: 0 } }
    });
    assert.deepEqual(getCounts(surplus, 'completed', type), { [day]: 608 });
    assert.deepEqual(getCounts(surplus, 'stockUsed', type), { [day]: 50 });
    assert.equal(surplus.types[type].stock, 88);
    assert.equal(unfinishedTotal(surplus), 392);
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', surplus);
    assert.deepEqual([...credits], [['first-plan', { product: 'saitai-box:type-1', count: 658 }]]);
    assert.deepEqual(normalize(surplus), surplus);

    const corrected = setDailyCount(surplus, 'completed', type, day, 30, undefined, undefined, 'entry-b');
    assert.equal(corrected.types[type].stock, 60);
    assert.equal(unfinishedTotal(corrected), 420);
    assert.deepEqual(setDailyCount(corrected, 'completed', type, day, null, undefined, undefined, 'entry-b'), data);
    assert.strictEqual(setDailyCount(data, 'stockUsed', type, day, 71, undefined, undefined, 'entry-a'), data);
});

test('additional adjustment fields keep independent history and dropping a blank row changes no other row', () => {
    let data = setUnfinishedTotal(normalize(null), 1000);
    data = setDailyCount(data, 'defects', type, day, 7);
    data = setDailyCount(data, 'rework', type, day, 4);
    data = setDailyCount(data, 'defects', type, day, 5, undefined, undefined, 'entry-a');
    data = setDailyCount(data, 'rework', type, day, 3, undefined, undefined, 'entry-a');
    data = setDailyCount(data, 'defects', type, day, 2, undefined, undefined, 'entry-b');
    assert.equal(unfinishedTotal(data), 993);
    assert.deepEqual(getCounts(data, 'defects'), { [day]: 14 });
    assert.deepEqual(getCounts(data, 'rework'), { [day]: 7 });
    assert.equal(data.defects[day], 7);
    assert.deepEqual(normalize(data), data);
    const someCleared = setDailyCount(data, 'defects', type, day, null, undefined, undefined, 'entry-a');
    assert.deepEqual(someCleared.extraEntries[day]['entry-a'], { rework: 3 });
    const bothCleared = removeDailyEntry(data, 'defects', type, day, 'entry-a');
    assert.deepEqual(bothCleared.extraEntries[day], { 'entry-b': { defects: 2 } });
    assert.equal(unfinishedTotal(bothCleared), 995);
    assert.deepEqual(bothCleared.defects, data.defects);
    assert.deepEqual(bothCleared.rework, data.rework);
    assert.strictEqual(removeDailyEntry(data, 'defects', type, day, 'entry-missing'), data);
    assert.strictEqual(removeDailyEntry(data, 'defects', type, day, ''), data);
    assert.strictEqual(setDailyCount(data, 'defects', type, day, 4, undefined, undefined, '__proto__'), data);
});

test('an added field retains its plan link even if the original slot has no value', () => {
    const base = setStock(normalize(null), type, 50);
    const stockOnly = setDailyCount(base, 'stockUsed', type, day, 20, 'batch-A', undefined, 'entry-a');
    assert.deepEqual(normalize(stockOnly), stockOnly);
    assert.deepEqual(stockOnly.types[type].extraEntries[day]['entry-a'].planLink, { ref: 'batch-A', baseline: 0 });
    assert.equal(stockOnly.types[type].stock, 30);
    const remove = setDailyCount(stockOnly, 'stockUsed', type, day, null, undefined, undefined, 'entry-a');
    assert.deepEqual(remove, base);
});

test('legacy slots keep their original day link, while new entries without a plan are not credited to it', () => {
    const base = normalize({ unfinishedOffset: 1000, types: { [type]: {
        completed: { [day]: 500 },
        extraEntries: { [day]: { 'entry-legacy': { completed: 100 } } },
        planLinks: { [day]: { ref: 'batch-A', baseline: 0 } }
    } } });
    assert.deepEqual(normalize(base), base);
    const unlinked = setDailyCount(base, 'completed', type, day, 25, null, undefined, 'entry-new');
    assert.deepEqual(unlinked.types[type].extraEntries[day]['entry-new'], { completed: 25, planLink: false });
    const edited = setDailyCount(unlinked, 'completed', type, day, 110, 'batch-B', 200, 'entry-legacy');
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', edited);
    assert.equal(credits.get('batch-A').count, 610);
    assert.equal(credits.has('batch-B'), false);
    assert.equal(edited.types[type].extraEntries[day]['entry-legacy'].planLink, undefined);
    assert.equal(unfinishedTotal(edited), 365);
    assert.deepEqual(normalize(edited), edited);

    const primaryCleared = setDailyCount(edited, 'completed', type, day, null);
    const legacyCleared = removeDailyEntry(primaryCleared, 'completed', type, day, 'entry-legacy');
    assert.equal(primaryCleared.types[type].planLinks[day].ref, 'batch-A');
    assert.equal(legacyCleared.types[type].planLinks, undefined);
    assert.deepEqual(getCounts(legacyCleared, 'completed', type), { [day]: 25 });
    const addedPlan = setDailyCount(legacyCleared, 'completed', type, day, 35, 'batch-B', 200, 'entry-new');
    const newCredits = new Map();
    collectPlanCredits(newCredits, 'saitai-box', addedPlan);
    assert.deepEqual([...newCredits], [['batch-B', { product: 'saitai-box:type-1', count: 10 }]]);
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

test('concurrent changes to a daily total keep one batch and do not credit the same boxes twice', () => {
    const reapply = readDraftReapply();
    const base = setUnfinishedTotal(normalize(null), 1000);
    const draft = setDailyCount(base, 'completed', type, day, 650, 'batch-A');
    const otherDay = '2026-12-05';
    const remote = setDailyCount(setDailyCount(base, 'completed', type, day, 200, 'batch-B'),
        'completed', type, otherDay, 77, 'batch-C');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, reapply));
    assert.deepEqual(merged.types[type].completed, { [day]: 650, [otherDay]: 77 });
    assert.deepEqual(merged.types[type].planLinks[day], { ref: 'batch-B', baseline: 0 });
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', merged);
    assert.equal(credits.get('batch-B').count, 650);
    assert.equal(credits.get('batch-C').count, 77);
    assert.equal(credits.has('batch-A'), false);
    assert.equal(unfinishedTotal(merged), 273);

    const unlinked = setDailyCount(base, 'completed', type, day, 200);
    const addedAfterUnlinked = normalize(rebaseBoxDraft(base, draft, unlinked, reapply));
    assert.deepEqual(addedAfterUnlinked.types[type].planLinks[day], { ref: 'batch-A', baseline: 200 });
    const cleared = setDailyCount(remote, 'completed', type, day, null);
    const deleted = normalize(rebaseBoxDraft(remote, cleared, merged, reapply));
    assert.ok(!Object.hasOwn(deleted.types[type].completed, day));
    assert.ok(!Object.hasOwn(deleted.types[type].planLinks, day));
    assert.deepEqual(deleted.types[type].planLinks[otherDay], { ref: 'batch-C', baseline: 0 });
});

test('refresh merges separate usage days without losing a manual inventory adjustment', () => {
    const base = setStock(normalize(null), type, 50);
    const otherDay = '2026-12-05';
    const draft = setDailyCount(base, 'stockUsed', type, day, 30, 'batch-A');
    const remote = setDailyCount(setStock(base, type, 80), 'stockUsed', type, otherDay, 15, 'batch-A');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.deepEqual(getCounts(merged, 'stockUsed', type), { [day]: 30, [otherDay]: 15 });
    assert.equal(merged.types[type].stock, 35);
    assert.equal(unfinishedTotal(merged), 0);
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', merged);
    assert.equal(credits.get('batch-A').count, 45);
});

test('refresh applies same-day production and stock usage to one batch while preserving previously unlinked counts', () => {
    const base = setDailyCount(setStock(normalize(null), type, 70), 'completed', type, day, 100);
    const local = setDailyCount(base, 'stockUsed', type, day, 50, 'batch-A');
    const unlinkedRemote = setDailyCount(base, 'completed', type, day, 125);
    const linkedRemote = setDailyCount(base, 'completed', type, day, 125, 'batch-B');
    const reapply = readDraftReapply();
    for (const [remote, ref, credited] of [[unlinkedRemote, 'batch-A', 50], [linkedRemote, 'batch-B', 75]]) {
        const merged = normalize(rebaseBoxDraft(base, local, remote, reapply));
        const credits = new Map();
        collectPlanCredits(credits, 'saitai-box', merged);
        assert.equal(credits.size, 1);
        assert.equal(credits.get(ref).count, credited);
        assert.equal(merged.types[type].stock, 20);
        assert.equal(unfinishedTotal(merged), -125);
    }
});

test('refresh adds combined surplus only once and preserves a concurrent inventory count', () => {
    const reapply = readDraftReapply();
    const base = normalize(null);
    const otherDay = '2026-12-05';
    const local = setDailyCount(base, 'completed', type, day, 658, 'batch-A', 600);
    assert.equal(local.types[type].stock, 58);
    const manualCount = setStock(base, type, 80);
    const recounted = normalize(rebaseBoxDraft(base, local, manualCount, reapply));
    assert.equal(recounted.types[type].stock, 138);

    const first = setDailyCount(base, 'completed', type, day, 500, 'batch-A', 600);
    const second = setDailyCount(base, 'completed', type, otherDay, 158, 'batch-A', 600);
    assert.equal(first.types[type].stock, null);
    assert.equal(second.types[type].stock, null);
    const combined = normalize(rebaseBoxDraft(base, first, second, reapply));
    assert.deepEqual(combined.types[type].completed, { [day]: 500, [otherDay]: 158 });
    assert.equal(combined.types[type].stock, 58);
    assert.equal(combined.types[type].stockSurplusPlans.length, 1);
});

test('refresh merges independent additions to the same day and computes surplus on the new total', () => {
    const base = setDailyCount(setStock(normalize(null), type, 100), 'completed', type, day, 500, 'batch-A', 600);
    const draft = setDailyCount(base, 'completed', type, day, 100, 'batch-A', 600, 'entry-a');
    const remote = setDailyCount(base, 'completed', type, day, 55, 'batch-A', 600, 'entry-b');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.equal(merged.types[type].completed[day], 500);
    assert.deepEqual(getCounts(merged, 'completed', type), { [day]: 655 });
    assert.equal(merged.types[type].stock, 155);
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', merged);
    assert.equal(credits.get('batch-A').count, 655);
});

test('removing the only additional value does not erase a concurrent count in the same row or another row', () => {
    const base = setDailyCount(normalize(null), 'defects', type, day, 3, undefined, undefined, 'entry-a');
    const draft = removeDailyEntry(base, 'defects', type, day, 'entry-a');
    let remote = setDailyCount(base, 'rework', type, day, 2, undefined, undefined, 'entry-a');
    remote = setDailyCount(remote, 'defects', type, day, 1, undefined, undefined, 'entry-b');
    const merged = normalize(rebaseBoxDraft(base, draft, remote, readDraftReapply()));
    assert.deepEqual(merged.extraEntries[day], { 'entry-a': { rework: 2 }, 'entry-b': { defects: 1 } });
    assert.equal(unfinishedTotal(merged), 1);
});

test('refresh preserves the confirmed extra-slot plan and reverts only deleted counts', () => {
    const base = setDailyCount(setStock(normalize(null), type, 100), 'completed', type, day, 0, null, undefined, 'entry-a');
    const draft = setDailyCount(base, 'completed', type, day, 70, 'batch-A', 200, 'entry-a');
    let remote = setDailyCount(base, 'stockUsed', type, day, 25, 'batch-B', undefined, 'entry-a');
    const reapply = readDraftReapply();
    const combined = normalize(rebaseBoxDraft(base, draft, remote, reapply));
    assert.deepEqual(combined.types[type].extraEntries[day]['entry-a'], {
        completed: 70, stockUsed: 25, planLink: { ref: 'batch-B', baseline: 0 }
    });
    assert.equal(combined.types[type].stock, 75);

    const deleted = removeDailyEntry(draft, 'completed', type, day, 'entry-a');
    remote = setDailyCount(draft, 'stockUsed', type, day, 25, 'batch-B', undefined, 'entry-a');
    const afterDelete = normalize(rebaseBoxDraft(draft, deleted, remote, reapply));
    assert.deepEqual(afterDelete.types[type].extraEntries[day]['entry-a'], {
        stockUsed: 25, planLink: { ref: 'batch-A', baseline: 0 }
    });
    assert.equal(afterDelete.types[type].stock, 75);
    assert.deepEqual(getCounts(afterDelete, 'completed', type), {});
});

test('concurrent finished-defect records merge without changing existing production records', () => {
    const base = setDailyCount(normalize(null), 'completed', type, day, 100, 'batch-A', 100);
    const entry = { ref: 'batch-A', day, count: 3 };
    const local = setFinishedDefect(base, type, 'entry-a', entry);
    const remote = setFinishedDefect(base, type, 'entry-b', { ...entry, count: 4 });
    const merged = normalize(rebaseBoxDraft(base, local, remote, readDraftReapply()));
    assert.deepEqual(merged.types[type].finishedDefects, { 'entry-a': entry, 'entry-b': { ...entry, count: 4 } });
    const credits = new Map();
    collectPlanCredits(credits, 'saitai-box', merged);
    assert.equal(credits.get('batch-A').defects, 7);
    assert.equal(unfinishedTotal(merged), unfinishedTotal(base));
    assert.strictEqual(setFinishedDefect(merged, type, 'entry-c', { ...entry, count: 0 }), merged);
    assert.strictEqual(setFinishedDefect(merged, type, 'entry-c', { ...entry, day: '2026-02-31' }), merged);
});
