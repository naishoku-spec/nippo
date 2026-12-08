'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const box = require('./saitai-box');
const { INITIAL_ROWS, ROW_IDS, normalize, updateRow, observeCatalog } = require('./saitai-box-plan');

test('the production plan keeps 30 independent ordered slots, including repeated products', () => {
    const empty = normalize(null);
    assert.equal(INITIAL_ROWS, 10);
    assert.equal(ROW_IDS.length, 30);
    assert.deepEqual(Object.keys(empty), ROW_IDS);
    let data = updateRow(empty, 'row-1', 'name', ' Sample A ');
    data = updateRow(data, 'row-2', 'name', 'Sample A');
    data = updateRow(data, 'row-30', 'name', 'Custom product');
    data = updateRow(data, 'row-2', 'quantity', 15);
    assert.deepEqual(data['row-1'], { name: 'Sample A', quantity: null, crossedName: '' });
    assert.deepEqual(data['row-2'], { name: 'Sample A', quantity: 15, crossedName: '' });
    assert.equal(data['row-30'].name, 'Custom product');
    assert.deepEqual(normalize(data), data);
    assert.strictEqual(updateRow(data, 'row-31', 'name', 'Not a slot'), data);
});

test('slash can be undone and manually editing the name preserves the quantity', () => {
    const data = normalize({ 'row-1': { name: 'Box A', quantity: 23 } });
    const marked = updateRow(data, 'row-1', 'slash');
    assert.equal(marked['row-1'].crossedName, 'Box A');
    assert.deepEqual(updateRow(marked, 'row-1', 'slash'), data);
    assert.deepEqual(updateRow(marked, 'row-1', 'name', '')['row-1'], { name: '', quantity: 23, crossedName: '' });
    const renamed = updateRow(marked, 'row-1', 'name', 'Box B')['row-1'];
    assert.deepEqual(renamed, { name: 'Box B', quantity: 23, crossedName: '' });
    assert.strictEqual(updateRow(marked, 'row-2', 'slash'), marked);
});

test('clearing a row removes its name, quantity and slash without touching other rows', () => {
    const data = normalize({
        'row-1': { name: 'Box A', quantity: 60000, crossedName: 'Box A' },
        'row-2': { quantity: 0 },
        'row-3': { name: 'Box A', quantity: 15 }
    });
    const empty = { name: '', quantity: null, crossedName: '' };
    const cleared = updateRow(data, 'row-1', 'clear');
    assert.deepEqual(cleared['row-1'], empty);
    assert.notDeepEqual(data['row-1'], empty);
    assert.strictEqual(cleared['row-2'], data['row-2']);
    assert.strictEqual(cleared['row-3'], data['row-3']);
    assert.strictEqual(updateRow(cleared, 'row-1', 'clear'), cleared);
    assert.deepEqual(updateRow(cleared, 'row-2', 'clear')['row-2'], empty);
});

test('the production plan accepts zero and rejects invalid quantities', () => {
    const empty = normalize(null);
    for (const value of [-2, 1.5, Infinity, NaN, '3', 1_000_000_000]) {
        assert.strictEqual(updateRow(empty, 'row-1', 'quantity', value), empty);
    }
    const zero = updateRow(empty, 'row-1', 'quantity', 0);
    assert.equal(zero['row-1'].quantity, 0);
    assert.deepEqual(updateRow(zero, 'row-1', 'quantity', null), empty);
});

test('the plan observes only the registered product catalog, not completion or stock progress', async () => {
    const callbacks = new Map();
    const failures = new Map();
    const updates = [];
    const database = { ref: key => ({ on: (event, callback, failed) => {
        assert.equal(event, 'value');
        callbacks.set(key, callback);
        failures.set(key, failed);
    } }) };
    const source = observeCatalog(database, [
        { page: 'saitai-box', title: 'Regular', path: 'fixture/regular' },
        { page: 'saitai-box-kiri', title: 'Kiri', path: 'fixture/kiri' }
    ], box);
    source.subscribe((groups, failed) => updates.push({ groups, failed }));
    assert.deepEqual([...callbacks.keys()], ['fixture/regular/types', 'fixture/kiri/types']);
    callbacks.get('fixture/regular/types')({ val: () => ({ 'type-1': { name: ' Box A ' }, 'type-2': { name: 'Saved B' } }) });
    callbacks.get('fixture/kiri/types')({ val: () => ({ 'type-1': { name: 'Box A' } }) });
    await Promise.resolve();
    assert.deepEqual(updates.at(-1).groups[0].products.slice(0, 2), [
        { name: 'Box A', product: 'saitai-box:type-1' }, { name: 'Saved B', product: 'saitai-box:type-2' }
    ]);
    assert.deepEqual(updates.at(-1).groups[1].products, [{ name: 'Box A', product: 'saitai-box-kiri:type-1' }]);
    failures.get('fixture/kiri/types')();
    await Promise.resolve();
    assert.equal(updates.at(-1).failed, true);
});

test('raw quantities and manual strikes are preserved independently of past completion data', () => {
    const row = { name: 'Box A', quantity: 50, crossedName: '', batch: '12121212-1212-1212-1212-121212121212' };
    const base = normalize({
        'row-1': { ...row, remaining: 0, required: 59, completed: true },
        'row-2': { ...row, crossedName: 'Box A' }
    });
    assert.deepEqual(base['row-1'], row);
    const mark = updateRow(base, 'row-1', 'slash');
    assert.equal(mark['row-1'].crossedName, 'Box A');
    const changeQuantity = updateRow(mark, 'row-1', 'quantity', 60);
    assert.deepEqual(changeQuantity['row-1'], { ...row, quantity: 60, crossedName: 'Box A' });
    assert.equal(updateRow(changeQuantity, 'row-1', 'slash')['row-1'].crossedName, '');
    assert.equal(changeQuantity['row-2'].crossedName, 'Box A');
});

test('identical names remain separately selectable and changing the selected product clears the manual mark', () => {
    const boxProduct = { name: 'Box A', product: 'saitai-box:type-1' };
    const kiriProduct = { name: 'Box A', product: 'saitai-box-kiri:type-1' };
    let rows = updateRow(normalize(null), 'row-1', 'product', boxProduct);
    rows = updateRow(rows, 'row-1', 'quantity', 600);
    rows = updateRow(rows, 'row-1', 'slash');
    const switched = updateRow(rows, 'row-1', 'product', kiriProduct);
    assert.deepEqual(switched['row-1'], { name: 'Box A', quantity: 600, crossedName: '', selection: kiriProduct });
    assert.deepEqual(normalize(switched), switched);
});

test('refresh keeps an independent quantity and never applies the old name mark to a new name', () => {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'shared-sync.js'), 'utf8'), {
        window, document: { baseURI: 'http://localhost/', addEventListener() {} }, URL, JSON
    });
    const { reapplyDraft } = window.SharedSync;
    const base = normalize({ 'row-1': { name: 'Box A', quantity: 15 } });
    const cleared = updateRow(base, 'row-1', 'name', '');
    const quantityEdited = updateRow(base, 'row-1', 'quantity', 20);
    assert.deepEqual(normalize(reapplyDraft(base, cleared, quantityEdited))['row-1'], { name: '', quantity: 20, crossedName: '' });
    const marked = updateRow(base, 'row-1', 'slash');
    const renamed = updateRow(base, 'row-1', 'name', 'Box B');
    assert.deepEqual(normalize(reapplyDraft(base, marked, renamed))['row-1'], renamed['row-1']);
});
