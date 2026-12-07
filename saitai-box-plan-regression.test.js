'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const box = require('./saitai-box');
const { INITIAL_ROWS, ROW_IDS, normalize, updateRow, planRef, remainingForRow, findNextPlan, observeProgress } = require('./saitai-box-plan');
const regular = 'saitai-box';
const kiri = 'saitai-box-kiri';
const type = 'type-1';
const day = '2026-12-07';
const product = `${regular}:${type}`;
const exampleCatalog = [{ title: 'Regular', products: [{ name: 'Box A', product }] }];
const creditsOf = (data, page = regular) => {
    const credits = new Map();
    box.collectPlanCredits(credits, page, data);
    return credits;
};

test('the production plan keeps 30 independent ordered slots, including repeated products', () => {
    const empty = normalize(null);
    assert.equal(INITIAL_ROWS, 10);
    assert.equal(ROW_IDS.length, 30);
    assert.deepEqual(Object.keys(empty), ROW_IDS);
    let data = updateRow(empty, 'row-1', 'name', ' Sample A ');
    data = updateRow(data, 'row-2', 'name', 'Sample A');
    data = updateRow(data, 'row-30', 'name', 'Custom product');
    data = updateRow(data, 'row-2', 'quantity', 15);
    assert.deepEqual(data['row-1'], { name: 'Sample A', quantity: null, crossedName: '', batch: data['row-1'].batch });
    assert.deepEqual(data['row-2'], { name: 'Sample A', quantity: 15, crossedName: '', batch: data['row-2'].batch });
    assert.notEqual(data['row-1'].batch, data['row-2'].batch);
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
    assert.deepEqual(renamed, { name: 'Box B', quantity: 23, crossedName: '', batch: renamed.batch });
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

test('the completion link uses confirmed plan and product records, including the latest local count', async () => {
    const callbacks = new Map();
    const updates = [];
    const failures = new Map();
    const database = { ref: key => ({ on: (event, callback, failed) => {
        assert.equal(event, 'value');
        callbacks.set(key, callback);
        failures.set(key, failed);
    } }) };
    const link = observeProgress(database, 'fixture/plan', [
        { title: 'Regular', page: regular, path: 'fixture/regular' },
        { title: 'Kiri', page: kiri, path: 'fixture/kiri' }
    ], box);
    link.subscribe((groups, credits, failed, ready) => updates.push({ groups, credits, failed, ready }));
    assert.deepEqual([...callbacks.keys()], ['fixture/plan', 'fixture/regular/types', 'fixture/kiri/types']);
    const rows = normalize({ 'row-1': { name: 'Box A', quantity: 600 }, 'row-2': { name: 'Box A', quantity: 300 } });
    const data = box.normalize({ types: { [type]: { name: 'Box A' }, 'type-2': { name: 'Saved B' } } });
    const first = planRef('row-1', rows['row-1']);
    const second = planRef('row-2', rows['row-2']);
    const completed = box.setDailyCount(data, 'completed', type, day, 650, first);
    callbacks.get('fixture/plan')({ val: () => rows });
    callbacks.get('fixture/regular/types')({ val: () => data.types });
    assert.equal(link.findPlan(regular, type, data), undefined);
    assert.equal(link.finishedDefectTargets(regular, data), undefined);
    callbacks.get('fixture/kiri/types')({ val: () => null });
    await Promise.resolve();
    assert.equal(updates.at(-1).ready, true);
    assert.deepEqual(updates.at(-1).groups[0].products.slice(0, 2), [
        { name: 'Box A', product }, { name: 'Saved B', product: `${regular}:type-2` }
    ]);
    assert.equal(updates.at(-1).groups[1].products.length, 1);
    assert.equal(link.findPlan(regular, type, data), first);
    assert.equal(link.targetFor(first), 600);
    assert.equal(link.targetFor(second), 300);
    assert.equal(link.targetFor('removed-batch'), undefined);
    assert.equal(link.findPlan(regular, type, completed), second);
    assert.deepEqual(link.finishedDefectTargets(regular, completed).map(target => [target.ref, target.typeId]), [[first, type], [second, type]]);
    assert.deepEqual(link.finishedDefectTargets(kiri, box.normalize(null, kiri)), []);
    callbacks.get('fixture/regular/types')({ val: () => completed.types });
    await Promise.resolve();
    assert.equal(updates.at(-1).credits.get(first).count, 650);
    failures.get('fixture/kiri/types')();
    assert.equal(link.findPlan(regular, type, data), undefined);
    await Promise.resolve();
    assert.equal(updates.at(-1).failed, true);
    assert.equal(link.finishedDefectTargets(regular, completed), undefined);
});

test('finished defects reopen only the selected batch and do not count unfinished boxes twice', () => {
    const selection = { name: 'Box A', product };
    const rows = normalize({
        'row-1': { name: selection.name, selection, quantity: 1000 },
        'row-2': { name: selection.name, selection, quantity: 150 }
    });
    const first = planRef('row-1', rows['row-1']);
    const next = planRef('row-2', rows['row-2']);
    const find = data => findNextPlan(rows, product, [], creditsOf(data));
    const base = box.setStock(box.setUnfinishedTotal(box.normalize(null), 2000), type, 50);
    const full = box.setDailyCount(base, 'completed', type, day, 1000, first, 1000);
    assert.equal(find(full), next);
    const loss = { day, ref: first, count: 10 };
    const reopened = box.setFinishedDefect(full, type, 'entry-defect', loss);
    assert.equal(find(reopened), first);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(reopened)), 10);
    assert.equal(remainingForRow('row-2', rows['row-2'], creditsOf(reopened)), 150);
    assert.equal(box.unfinishedTotal(reopened), 1000);
    assert.equal(reopened.types[type].stock, 50);
    assert.deepEqual(box.getCounts(reopened, 'completed', type), { [day]: 1000 });
    assert.deepEqual(box.getCounts(reopened, 'defects'), {});
    assert.deepEqual(box.normalize(reopened), reopened);
    assert.strictEqual(box.setFinishedDefect(reopened, type, 'entry-defect', { ...loss, ref: next }), reopened);
    const corrected = box.setFinishedDefect(reopened, type, 'entry-defect', { ...loss, count: 4 });
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(corrected)), 4);
    assert.deepEqual(box.setFinishedDefect(corrected, type, 'entry-defect', null), full);
    const replacement = box.setDailyCount(reopened, 'completed', type, day, 10, find(reopened), 1000, 'entry-replacement');
    assert.equal(find(replacement), next);
    assert.equal(box.unfinishedTotal(replacement), 990);
});

test('finished defects reduce automatically credited surplus without changing the recorded completion', () => {
    const rows = normalize({ 'row-1': { name: 'Box A', quantity: 600 } });
    const ref = planRef('row-1', rows['row-1']);
    const full = box.setDailyCount(box.normalize(null), 'completed', type, day, 658, ref, 600);
    assert.equal(full.types[type].stock, 58);
    const record = { day, ref, count: 60 };
    const loss = box.setFinishedDefect(full, type, 'entry-defect', record);
    assert.equal(loss.types[type].stock, 0);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(loss)), 2);
    assert.equal(box.unfinishedTotal(loss), box.unfinishedTotal(full));
    const corrected = box.setFinishedDefect(loss, type, 'entry-defect', { ...record, count: 10 });
    assert.equal(corrected.types[type].stock, 48);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(corrected)), 0);
    assert.deepEqual(box.setFinishedDefect(corrected, type, 'entry-defect', null), full);
});

test('actuals reduce the first open plan up to zero and same-day overages never spill into another row', () => {
    const rows = normalize({
        'row-1': { name: 'Box A', quantity: 240, crossedName: 'Box A' },
        'row-2': { name: 'Box A', quantity: 600 },
        'row-3': { name: 'Box A', quantity: 300 }
    });
    const first = planRef('row-2', rows['row-2']);
    const second = planRef('row-3', rows['row-3']);
    const find = data => findNextPlan(rows, product, exampleCatalog, creditsOf(data));
    const remaining = (id, data) => remainingForRow(id, rows[id], creditsOf(data));
    const base = box.setUnfinishedTotal(box.normalize({ types: { [type]: { name: 'Box A', stock: 45,
        completed: { '2026-12-04': 400 } } } }), 1000);
    assert.equal(find(base), first);
    assert.equal(remaining('row-2', base), 600);
    const partial = box.setDailyCount(base, 'completed', type, day, 300, find(base));
    assert.equal(remaining('row-2', partial), 300);
    assert.equal(box.unfinishedTotal(partial), 700);
    const full = box.setDailyCount(partial, 'completed', type, day, 600, find(partial));
    assert.equal(find(full), second);
    const over = box.setDailyCount(full, 'completed', type, day, 650, find(full));
    assert.equal(remaining('row-2', over), 0);
    assert.equal(remaining('row-3', over), 300);
    assert.equal(over.types[type].completed[day], 650);
    assert.equal(over.types[type].stock, 45);
    assert.equal(box.unfinishedTotal(over), 350);
    assert.deepEqual(box.normalize(over), over);
    const corrected = box.setDailyCount(over, 'completed', type, day, 550);
    assert.equal(remaining('row-2', corrected), 50);
    assert.equal(find(corrected), first);
    const later = box.setDailyCount(over, 'completed', type, '2026-12-08', 25, find(over));
    assert.equal(remaining('row-3', later), 275);
    const cleared = box.setDailyCount(later, 'completed', type, day, null);
    assert.equal(remaining('row-2', cleared), 600);
    assert.equal(remaining('row-3', cleared), 275);
    assert.ok(!cleared.types[type].planLinks[day]);
    assert.equal(box.unfinishedTotal(cleared), 975);
});

test('new slots progress to the next unfinished plan on both box pages without moving earlier entries', () => {
    for (const page of [regular, kiri]) {
        const selected = { product: `${page}:${type}`, name: 'Box A' };
        const rows = normalize({
            'row-1': { name: selected.name, selection: selected, quantity: 600 },
            'row-2': { name: selected.name, selection: selected, quantity: 200 },
            'row-3': { name: selected.name, selection: selected, quantity: 120 }
        });
        const first = planRef('row-1', rows['row-1']);
        const second = planRef('row-2', rows['row-2']);
        const third = planRef('row-3', rows['row-3']);
        const find = data => findNextPlan(rows, selected.product, [], creditsOf(data, page));
        const remaining = (row, data) => remainingForRow(row, rows[row], creditsOf(data, page));
        const base = box.setStock(box.setUnfinishedTotal(box.normalize(null, page), 1000), type, 100);
        assert.equal(find(base), first);
        const full = box.setDailyCount(base, 'completed', type, day, 600, find(base), 600);
        assert.equal(find(full), second);

        const used = box.setDailyCount(full, 'stockUsed', type, day, 50, find(full), undefined, 'entry-a');
        const extra = box.setDailyCount(used, 'completed', type, day, 180, find(used), 200, 'entry-a');
        assert.equal(remaining('row-1', extra), 0);
        assert.equal(remaining('row-2', extra), 0);
        assert.equal(remaining('row-3', extra), 120);
        assert.equal(extra.types[type].stock, 80);
        assert.equal(box.unfinishedTotal(extra), 220);
        assert.equal(find(extra), third);

        const later = box.setDailyCount(extra, 'completed', type, day, 25, find(extra), 120, 'entry-b');
        const corrected = box.setDailyCount(later, 'completed', type, day, 110, find(later), 200, 'entry-a');
        assert.equal(remaining('row-2', corrected), 40);
        assert.equal(remaining('row-3', corrected), 95);
        assert.equal(corrected.types[type].stock, 50);
        assert.deepEqual(box.normalize(later, page), later);

        const deleted = box.removeDailyEntry(later, 'completed', type, day, 'entry-a');
        assert.equal(remaining('row-1', deleted), 0);
        assert.equal(remaining('row-2', deleted), 200);
        assert.equal(remaining('row-3', deleted), 95);
        assert.deepEqual(box.getCounts(deleted, 'completed', type), { [day]: 625 });
        assert.deepEqual(box.getCounts(deleted, 'stockUsed', type), {});
        assert.equal(deleted.types[type].stock, 100);
        assert.equal(box.unfinishedTotal(deleted), 375);
        assert.deepEqual(box.normalize(deleted, page), deleted);
    }
});

test('old counts contribute only new increments, never defects, rework, or previous totals', () => {
    const rows = normalize({ 'row-1': { name: 'Box A', quantity: 600 } });
    const row = rows['row-1'];
    const ref = planRef('row-1', row);
    let data = box.setUnfinishedTotal(box.normalize({ types: { [type]: { completed: { [day]: 200 } } } }), 900);
    data = box.setDailyCount(data, 'completed', type, day, 500, ref);
    data = box.setDailyCount(data, 'defects', type, day, 4, ref);
    data = box.setDailyCount(data, 'rework', type, day, 7, ref);
    data = box.setStock(data, type, 34);
    assert.equal(box.unfinishedTotal(data), 603);
    assert.equal(remainingForRow('row-1', row, creditsOf(data)), 300);
    data = box.setDailyCount(data, 'completed', type, day, 225);
    assert.equal(remainingForRow('row-1', row, creditsOf(data)), 575);
});

test('stock usage and new completion satisfy one plan while consuming different balances', () => {
    const rows = normalize({ 'row-1': { name: 'Box A', quantity: 600 }, 'row-2': { name: 'Box A', quantity: 100 } });
    const ref = planRef('row-1', rows['row-1']);
    const base = box.setStock(box.setUnfinishedTotal(box.normalize(null), 1000), type, 50);
    const used = box.setDailyCount(base, 'stockUsed', type, day, 50, ref);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(used)), 550);
    assert.equal(box.unfinishedTotal(used), 1000);
    assert.equal(used.types[type].stock, 0);
    const produced = box.setDailyCount(used, 'completed', type, day, 550);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(produced)), 0);
    assert.equal(remainingForRow('row-2', rows['row-2'], creditsOf(produced)), 100);
    assert.equal(box.unfinishedTotal(produced), 450);
    const corrected = box.setDailyCount(produced, 'stockUsed', type, day, 30);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(corrected)), 20);
    assert.equal(corrected.types[type].stock, 20);
    assert.equal(box.unfinishedTotal(corrected), 450);
    const onlyUsed = box.setDailyCount(corrected, 'completed', type, day, null);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(onlyUsed)), 570);
    assert.equal(box.unfinishedTotal(onlyUsed), 1000);
    assert.equal(onlyUsed.types[type].planLinks[day].ref, ref);
});

test('recording a new plan does not pull in stock already used before that plan', () => {
    const row = normalize({ 'row-1': { name: 'Box A', quantity: 600 } })['row-1'];
    const base = box.setStock(box.normalize(null), type, 50);
    const unlinked = box.setDailyCount(base, 'stockUsed', type, day, 25);
    const done = box.setDailyCount(unlinked, 'completed', type, day, 100, planRef('row-1', row));
    assert.deepEqual(box.normalize(done), done);
    assert.equal(remainingForRow('row-1', row, creditsOf(done)), 500);
    const usedMore = box.setDailyCount(done, 'stockUsed', type, day, 35);
    assert.equal(remainingForRow('row-1', row, creditsOf(usedMore)), 490);
});

test('completion over plan adds only the extra new boxes to the selected stock and keeps the whole completion', () => {
    const rows = normalize({ 'row-1': { name: 'Box A', quantity: 600 }, 'row-2': { name: 'Box A', quantity: 300 } });
    const ref = planRef('row-1', rows['row-1']);
    const data = box.setUnfinishedTotal(box.normalize(null), 1000);
    const completed = box.setDailyCount(box.setStock(data, type, 20), 'completed', type, day, 658, ref, 600);
    assert.equal(box.unfinishedTotal(completed), 342);
    assert.equal(completed.types[type].completed[day], 658);
    assert.equal(completed.types[type].stock, 78);
    assert.equal(completed.types['type-2'].stock, null);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(completed)), 0);
    assert.equal(remainingForRow('row-2', rows['row-2'], creditsOf(completed)), 300);
    assert.deepEqual(box.normalize(completed), completed);
    assert.strictEqual(box.setDailyCount(completed, 'completed', type, day, 658, ref, 600), completed);
    const corrected = box.setDailyCount(completed, 'completed', type, day, 650);
    assert.equal(corrected.types[type].stock, 70);
    const reopened = box.setDailyCount(corrected, 'completed', type, day, 550);
    assert.equal(reopened.types[type].stock, 20);
    assert.equal(remainingForRow('row-1', rows['row-1'], creditsOf(reopened)), 50);
    assert.equal(box.setDailyCount(data, 'completed', type, day, 658, ref, 600).types[type].stock, 58);
    assert.equal(box.setDailyCount(data, 'completed', type, day, 658).types[type].stock, null);
});

test('surplus follows cumulative completion while stock use counts toward the plan without creating surplus by itself', () => {
    const ref = 'batch-A';
    const base = box.setStock(box.setUnfinishedTotal(box.normalize(null), 1000), type, 70);
    const stockUsed = box.setDailyCount(base, 'stockUsed', type, day, 50, ref);
    assert.equal(stockUsed.types[type].stock, 20);
    assert.equal(box.unfinishedTotal(stockUsed), 1000);
    const firstDay = box.setDailyCount(stockUsed, 'completed', type, day, 500, ref, 600);
    assert.equal(firstDay.types[type].stock, 20);
    const nextDay = box.setDailyCount(firstDay, 'completed', type, '2026-12-08', 108, ref, 600);
    assert.equal(nextDay.types[type].stock, 78);
    assert.equal(box.unfinishedTotal(nextDay), 392);
    const corrected = box.setDailyCount(nextDay, 'completed', type, day, 480);
    assert.equal(corrected.types[type].stock, 58);
    const counted = box.setStock(corrected, type, 10);
    assert.equal(box.normalize(counted).types[type].stock, 10);
    const usedLater = box.setDailyCount(counted, 'stockUsed', type, '2026-12-09', 8);
    assert.equal(usedLater.types[type].stock, 2);
});

test('saved legacy surplus is not backfilled or counted a second time when increasing a completion', () => {
    const ref = 'batch-A';
    const data = box.normalize({ types: { [type]: { stock: 58, completed: { [day]: 658 }, planLinks: { [day]: { ref, baseline: 0 } } } } });
    assert.equal(data.types[type].stock, 58);
    assert.strictEqual(box.setDailyCount(data, 'completed', type, day, 658, ref, 600), data);
    assert.equal(box.setDailyCount(data, 'completed', type, day, 650, ref, 600).types[type].stock, 58);
    const increased = box.setDailyCount(data, 'completed', type, day, 668, ref, 600);
    assert.equal(increased.types[type].stock, 68);
    assert.equal(box.setDailyCount(increased, 'completed', type, day, 660).types[type].stock, 60);
});

test('a new plan target before any surplus applies to the next completion without retroactive credit', () => {
    const ref = 'batch-A';
    const base = box.setStock(box.normalize(null), type, 20);
    const partial = box.setDailyCount(base, 'completed', type, day, 300, ref, 600);
    const increasedTarget = box.setDailyCount(partial, 'completed', type, day, 658, ref, 800);
    assert.equal(increasedTarget.types[type].stock, 20);
    const more = box.setDailyCount(increasedTarget, 'completed', type, day, 820, ref, 800);
    assert.equal(more.types[type].stock, 40);
    const changedAfterCrediting = box.setDailyCount(more, 'completed', type, day, 818, ref, 900);
    assert.equal(changedAfterCrediting.types[type].stock, 38);
});

test('identical labels across regular and kiri products need an explicit selection, and reused rows do not inherit credits', () => {
    const kiriProduct = `${kiri}:${type}`;
    const catalog = [...exampleCatalog, { title: 'Kiri', products: [{ name: 'Box A', product: kiriProduct }] }];
    const ambiguous = normalize({ 'row-1': { name: 'Box A', quantity: 600 } });
    assert.equal(findNextPlan(ambiguous, product, catalog, new Map()), null);
    assert.equal(findNextPlan(ambiguous, kiriProduct, catalog, new Map()), null);
    const rows = updateRow(ambiguous, 'row-1', 'product', { name: 'Box A', product: kiriProduct });
    const ref = planRef('row-1', rows['row-1']);
    assert.equal(findNextPlan(rows, product, catalog, new Map()), null);
    assert.equal(findNextPlan(rows, kiriProduct, catalog, new Map()), ref);
    const actuals = box.setDailyCount(box.normalize(null, kiri), 'completed', type, day, 300, ref);
    const credits = creditsOf(actuals, kiri);
    assert.equal(remainingForRow('row-1', rows['row-1'], credits), 300);
    const recreated = updateRow(updateRow(updateRow(rows, 'row-1', 'clear'), 'row-1', 'product',
        { name: 'Box A', product: kiriProduct }), 'row-1', 'quantity', 600);
    assert.notEqual(planRef('row-1', recreated['row-1']), ref);
    assert.equal(remainingForRow('row-1', recreated['row-1'], credits), 600);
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
