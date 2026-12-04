'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { TYPE_IDS, normalize, setDailyCount, getCounts, setUnfinishedTotal, unfinishedTotal, setStock } = require('./saitai-box');

const day = '2026-12-04';
const type = TYPE_IDS[0];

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
    const window = {};
    const source = fs.readFileSync(path.join(__dirname, 'shared-sync.js'), 'utf8');
    vm.runInNewContext(source, { window, document: { baseURI: 'http://localhost/', addEventListener() {} }, URL, JSON });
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
    const merged = window.SharedSync.reapplyDraft(base, draft, remote);
    assert.deepEqual(getCounts(merged, 'completed', type), { '2026-12-05': 12 });
    assert.deepEqual(getCounts(merged, 'defects'), { '2026-12-05': 3 });
    assert.equal(merged.types[type].stock, 22);
    assert.equal(merged.types[TYPE_IDS[1]].name, 'Kept');
    assert.equal(unfinishedTotal(merged), 70);
});
