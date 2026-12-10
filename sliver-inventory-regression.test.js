'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync('app.js', 'utf8');
const definitions = source.slice(source.indexOf('const SLIVER_P_TYPES'), source.indexOf('// Initial data from Excel'));
const functions = source.slice(source.indexOf('function ensureSliverMonth'), source.indexOf('// Expose sliver functions'));

function fixture(data) {
    const elements = new Map();
    const getElementById = id => {
        if (!elements.has(id)) {
            elements.set(id, {
                innerHTML: '',
                style: { setProperty(name, value) { this[name] = value; } },
                classList: { add() {}, remove() {} }
            });
        }
        return elements.get(id);
    };
    const writes = [];
    const context = vm.createContext({
        data,
        document: { getElementById },
        database: null,
        sliverDataSync: null,
        window: {},
        SLIVER_STORAGE_KEY: 'sliverInventoryData',
        canWriteAppData: () => true,
        isJapaneseHoliday: () => false,
        markSyncUpdated() {},
        scheduleDailyBackupRefresh() {},
        triggerHistorySave() {},
        setTimeout: () => 1,
        clearTimeout() {},
        safeLocalStorageSetItem: (_, value) => writes.push(JSON.parse(value))
    });
    vm.runInContext(`${definitions}\n${functions}\nsliverAllData = data; sliverCurrentYear = 2026; sliverCurrentMonth = 12;`, context);
    return { context, getElementById, writes };
}

test('legacy months render the new P and M products immediately after the old last groups', () => {
    const data = { '2026-12': { p: {}, m: {} } };
    const { context, getElementById, writes } = fixture(data);
    context.renderSliver();

    for (const [section, before, added] of [
        ['P', '0.5g 7mm [P]', '4.0g 30mm [P]'],
        ['M', '6.0g 40mm [M]', '3.2g 30mm [M]']
    ]) {
        assert.equal(getElementById(`sliverTable${section}`).style['--sliver-stock-columns'], '20');
        const head = getElementById(`sliverHead${section}`).innerHTML;
        assert.ok(head.includes(`class="sliver-group-3">${before}</th><th colspan="4" class="sliver-group-4">${added}</th>`));
        const body = getElementById(`sliverBody${section}`).innerHTML;
        for (const field of ['incoming', 'morning', 'evening']) {
            assert.ok(body.includes(`data-section="${section.toLowerCase()}" data-type="type4" data-day="1" data-field="${field}"`));
        }
    }
    assert.deepEqual(data, { '2026-12': { p: {}, m: {} } });
    assert.equal(writes.length, 0);
});

test('switching the mobile section keeps the month and flushes only already edited values', () => {
    const data = { '2026-12': { p: {}, m: {} }, '2027-1': { p: {}, m: {} } };
    const { context, getElementById, writes } = fixture(data);
    const view = getElementById('sliver-view-container');
    view.dataset = { sliverSection: 'P' };
    const buttons = ['P', 'M'].map(section => ({
        dataset: { sliverSection: section },
        attributes: { 'aria-pressed': String(section === 'P') },
        addEventListener(name, handler) { this[name] = handler; },
        setAttribute(name, value) { this.attributes[name] = value; },
        classList: { toggle() {} }
    }));
    getElementById('sliver-section-toggle').querySelectorAll = () => buttons;
    context.setupSliverSectionToggle();
    buttons[1].click();
    assert.equal(view.dataset.sliverSection, 'M');
    assert.equal(writes.length, 0);

    context.updateSliverCell({ dataset: { section: 'm', type: 'type4', day: '3', field: 'incoming' }, value: '12' });
    buttons[0].click();
    assert.equal(view.dataset.sliverSection, 'P');
    assert.equal(buttons[0].attributes['aria-pressed'], 'true');
    assert.equal(buttons[1].attributes['aria-pressed'], 'false');
    assert.equal(vm.runInContext('`${sliverCurrentYear}-${sliverCurrentMonth}`', context), '2026-12');
    assert.equal(writes.at(-1)['2026-12'].m.type4.days[3].incoming, 12);
    assert.equal(writes.at(-1)['2027-1'].m.type4.carryover, 12);
    assert.deepEqual(writes.at(-1)['2026-12'].p, {});
});

test('inputs for both new sliver products save independently and carry into legacy and new months', () => {
    const legacy = { name: '4.0g 30mm [M]', carryover: 70, days: { 1: { evening: 10 } } };
    const data = {
        '2026-12': { p: {}, m: { type0: structuredClone(legacy) } },
        '2027-1': { p: {}, m: { type0: { name: legacy.name, carryover: 60, days: {} } } }
    };
    const { context, getElementById, writes } = fixture(data);
    const edit = (section, field, value) => context.updateSliverCell({
        dataset: { section, type: 'type4', day: '3', field }, value
    });

    edit('p', 'incoming', '20');
    edit('p', 'morning', '3');
    edit('p', 'evening', '4');
    edit('m', 'incoming', '14');
    assert.equal(getElementById('sliver-rem-p-type4-3').textContent, 13);
    assert.equal(getElementById('sliver-rem-m-type4-3').textContent, 14);

    context.flushSliverPendingSave();
    const saved = writes.at(-1);
    assert.deepEqual(saved['2026-12'].p.type4, {
        name: '4.0g 30mm [P]', carryover: 0, days: { 3: { incoming: 20, morning: 3, evening: 4 } }
    });
    assert.deepEqual(saved['2026-12'].m.type0, legacy);
    assert.equal(saved['2027-1'].p.type4.carryover, 13);
    assert.equal(saved['2027-1'].m.type4.carryover, 14);
    assert.equal(saved['2027-1'].m.type0.carryover, 60);

    context.ensureSliverMonth(2027, 2, false);
    assert.equal(data['2027-2'].p.type4.carryover, 13);
    assert.equal(data['2027-2'].m.type4.carryover, 14);
    edit('p', 'incoming', '7');
    context.flushSliverPendingSave();
    assert.equal(data['2027-1'].p.type4.carryover, 0);
    assert.equal(data['2027-2'].p.type4.carryover, 0);
    assert.equal(data['2027-2'].m.type4.carryover, 14);
});
