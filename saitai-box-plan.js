(function (global) {
    'use strict';

    const INITIAL_ROWS = 10;
    const ROW_IDS = Object.freeze(Array.from({ length: 30 }, (_, index) => `row-${index + 1}`));
    const MAX_QUANTITY = 999_999_999;
    const MAX_NAME_LENGTH = 80;
    const cleanName = value => typeof value === 'string' ? value.trim().slice(0, MAX_NAME_LENGTH) : '';
    const isQuantity = value => Number.isInteger(value) && value >= 0 && value <= MAX_QUANTITY;
    const isProduct = value => typeof value === 'string' && /^(saitai-box:type-[1-9]|saitai-box-kiri:type-1)$/.test(value);
    const searchKey = value => value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
    const planRef = (id, row) => `${id}:${row.batch ?? '-'}:${row.name}`;

    function normalize(value) {
        return Object.fromEntries(ROW_IDS.map(id => {
            const row = value?.[id];
            const name = cleanName(row?.name);
            return [id, {
                name,
                quantity: isQuantity(row?.quantity) ? row.quantity : null,
                crossedName: name === row?.crossedName ? name : '',
                ...(name && typeof row?.batch === 'string' && /^[\da-f-]{36}$/i.test(row.batch) ? { batch: row.batch } : {}),
                ...(name && row?.selection?.name === name && isProduct(row.selection.product)
                    ? { selection: { name, product: row.selection.product } } : {})
            }];
        }));
    }

    function updateRow(data, id, field, value) {
        if (!ROW_IDS.includes(id)) return data;
        const row = data[id];
        let next;
        if ((field === 'name' && typeof value === 'string') || (field === 'product' && isProduct(value?.product))) {
            const product = field === 'product' ? value.product : null;
            const name = cleanName(product ? value.name : value);
            if (name !== row.name || (product && product !== (row.selection?.product ?? value.previousProduct))) {
                next = { name, quantity: row.quantity, crossedName: '', ...(name ? { batch: global.crypto.randomUUID() } : {}) };
            } else if (product && !row.selection) {
                next = { ...row };
            }
            if (next && product && name) next.selection = { name, product };
        } else if (field === 'quantity' && (value === null || isQuantity(value)) && value !== row.quantity) {
            next = { ...row, quantity: value };
        } else if (field === 'slash' && row.name) {
            // Tie the mark to the name so a remote name change cannot inherit it.
            next = { ...row, crossedName: row.crossedName ? '' : row.name };
        } else if (field === 'clear' && (row.name || row.quantity !== null)) {
            next = { name: '', quantity: null, crossedName: '' };
        }
        return next ? { ...data, [id]: next } : data;
    }

    function productForRow(row, catalog, credited) {
        if (row.selection) return row.selection.product;
        if (credited) return credited.product;
        const name = searchKey(row.name);
        const matches = catalog.flatMap(group => group.products.filter(item => searchKey(item.name) === name));
        return matches.length === 1 ? matches[0].product : null;
    }

    function creditsForRow(id, row, credits) {
        const credited = credits.get(planRef(id, row));
        return credited?.product && (!row.selection || row.selection.product === credited.product) ? credited : null;
    }

    function remainingForRow(id, row, credits) {
        if (!row.name || row.quantity === null) return null;
        const credited = creditsForRow(id, row, credits);
        return Math.max(0, row.quantity + (credited?.defects ?? 0) - (credited?.count ?? 0));
    }

    function findNextPlan(rows, product, catalog, credits) {
        for (const id of ROW_IDS) {
            const row = rows[id];
            if (row.crossedName || !(remainingForRow(id, row, credits) > 0)) continue;
            const ref = planRef(id, row);
            const credited = credits.get(ref);
            if ((!credited || credited.product === product) && productForRow(row, catalog, credited) === product) return ref;
        }
        return null;
    }

    function observeProgress(database, path, sources, box = global.SaitaiBox) {
        const received = new Map();
        const failedSources = new Set();
        const listeners = new Set();
        let rows;
        let catalog = [];
        let credits = new Map();
        let queued = false;
        const productsReady = () => catalog.length === sources.length && !failedSources.size;

        function collectCredits(localPage, localData) {
            const result = new Map();
            for (const [page, data] of received) {
                box.collectPlanCredits(result, page, page === localPage ? localData : data);
            }
            return result;
        }

        function publish() {
            if (queued) return;
            queued = true;
            queueMicrotask(() => {
                queued = false;
                catalog = sources.filter(source => received.has(source.page)).map(({ page, title }) => ({
                    title,
                    products: Object.entries(received.get(page).types).map(([id, type]) => ({ name: type.name, product: `${page}:${id}` }))
                }));
                credits = collectCredits();
                for (const listener of listeners) listener(catalog, credits, failedSources.size > 0, productsReady());
            });
        }

        database.ref(path).on('value', snapshot => {
            rows = normalize(snapshot.val());
            publish();
        }, () => {
            rows = undefined;
            publish();
        });
        for (const { page, path: sourcePath } of sources) {
            database.ref(`${sourcePath}/types`).on('value', snapshot => {
                received.set(page, box.normalize({ types: snapshot.val() }, page));
                failedSources.delete(page);
                publish();
            }, () => {
                failedSources.add(page);
                publish();
            });
        }

        return {
            subscribe(listener) {
                listeners.add(listener);
                listener(catalog, credits, failedSources.size > 0, productsReady());
                return () => listeners.delete(listener);
            },
            findPlan(page, typeId, localData) {
                if (!rows || !productsReady()) return undefined;
                return findNextPlan(rows, `${page}:${typeId}`, catalog, collectCredits(page, localData));
            },
            finishedDefectTargets(page, localData) {
                if (!rows || !productsReady()) return undefined;
                const currentCredits = collectCredits(page, localData);
                return ROW_IDS.flatMap((id, i) => {
                    const row = rows[id];
                    if (!row.name || !(row.quantity > 0)) return [];
                    const ref = planRef(id, row);
                    const product = productForRow(row, catalog, currentCredits.get(ref));
                    if (!product?.startsWith(`${page}:`)) return [];
                    return [{
                        ref,
                        typeId: product.slice(page.length + 1),
                        label: `${i + 1}行目：${row.name}（${row.quantity.toLocaleString('ja-JP')}個）`
                    }];
                });
            },
            targetFor(ref) {
                if (!rows) return undefined;
                const id = ROW_IDS.find(id => planRef(id, rows[id]) === ref);
                return id ? rows[id].quantity : undefined;
            }
        };
    }

    function mount(root, { database, path, progress, sharedSync = global.SharedSync }) {
        const doc = root.ownerDocument;
        const first = root.querySelector('[data-saitai-plan-first]');
        const rest = root.querySelector('[data-saitai-plan-rest]');
        const status = root.querySelector('[data-saitai-plan-status]');
        const choices = doc.createElement('div');
        choices.id = `${root.id}-choices`;
        choices.className = 'saitai-plan-options';
        choices.setAttribute('role', 'listbox');
        choices.setAttribute('aria-label', '登録済みの製品名');
        choices.tabIndex = -1;
        choices.hidden = true;

        const storageKey = path.split('/').pop();
        const snapshotKey = `${storageKey}_server_snapshot`;
        let data = normalize(sharedSync?.readLocalJson(snapshotKey, null).value);
        let confirmed = false;
        let saved = false;
        let message = '';
        let catalogFailed = false;
        let progressReady = false;
        let catalog = [];
        let credits = new Map();
        let choiceInput = null;
        let filterChoices = false;
        let options = [];
        let activeOption = -1;
        let sync;
        const controls = new Map();
        const canEdit = () => Boolean(confirmed && sync?.isReady() && sharedSync.canWrite());

        for (const [index, id] of ROW_IDS.entries()) {
            const number = index + 1;
            const row = doc.createElement('div');
            row.className = 'saitai-plan-row';
            row.dataset.saitaiPlanRow = id;
            row.innerHTML = `<span class="saitai-plan-row-number" aria-hidden="true">${number}</span>
                <div class="saitai-plan-product">
                    <span class="saitai-plan-name">
                        <input type="text" data-saitai-plan-field="name" aria-label="${number}行目の製品名" placeholder="製品名" maxlength="${MAX_NAME_LENGTH}" role="combobox" aria-autocomplete="list" aria-expanded="false" autocomplete="off" disabled>
                        <svg class="saitai-plan-strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M 0 100 L 100 0" vector-effect="non-scaling-stroke" /></svg>
                    </span>
                </div>
                <div class="saitai-plan-count">
                    <input class="saitai-plan-quantity" type="number" data-saitai-plan-field="quantity" aria-label="${number}行目の生産数" aria-describedby="${root.id}-${id}-progress" inputmode="numeric" min="0" max="${MAX_QUANTITY}" step="1" autocomplete="off" disabled>
                </div>
                <button type="button" data-saitai-plan-action="slash" aria-label="${number}行目の製品名に斜線" title="製品名に斜線" aria-pressed="false" disabled>／</button>
                <button type="button" data-saitai-plan-action="clear" aria-label="${number}行目の製品名と生産数を消す" title="製品名と生産数を消す" disabled>×</button>
                <output class="saitai-plan-progress" id="${root.id}-${id}-progress" hidden>
                    <span data-saitai-plan-required hidden></span>
                    <span class="saitai-plan-remaining">残り <span class="saitai-plan-remaining-value"></span></span>
                </output>`;
            controls.set(id, {
                row,
                name: row.querySelector('[data-saitai-plan-field="name"]'),
                quantity: row.querySelector('[data-saitai-plan-field="quantity"]'),
                required: row.querySelector('[data-saitai-plan-required]'),
                remaining: row.querySelector('.saitai-plan-remaining-value'),
                progress: row.querySelector('output'),
                slash: row.querySelector('[data-saitai-plan-action="slash"]'),
                clear: row.querySelector('[data-saitai-plan-action="clear"]')
            });
            (index < INITIAL_ROWS ? first : rest).append(row);
        }

        function renderStatus() {
            const text = message || (!sync ? '共有データに接続できません' : sync.isPaused() ? '保存を保留中'
                : !confirmed ? '共有データを読み込み中' : sync.getPending() ? '保存中'
                    : catalogFailed ? '一部の製品名と完成実績を取得できません' : saved ? '保存済み' : '');
            if (status.textContent !== text) status.textContent = text;
            status.classList.toggle('is-error', Boolean(message || catalogFailed));
        }

        function setInput(input, value, force) {
            if (!force && input === doc.activeElement && (input.value !== input.defaultValue || input.validity.badInput)) return;
            const text = String(value ?? '');
            if (input.value !== text || input.validity.badInput) input.value = text;
            if (input.defaultValue !== text) input.defaultValue = text;
        }

        function renderActions(id, editable) {
            const { row, name, quantity, required, remaining, progress, slash, clear } = controls.get(id);
            const currentName = cleanName(name.value);
            const record = data[id];
            const balance = progressReady && currentName && currentName === record.name ? remainingForRow(id, record, credits) : null;
            const completed = balance === 0 && record.quantity > 0;
            const crossed = completed || Boolean(currentName && record.crossedName === currentName);
            const defects = balance === null ? 0 : creditsForRow(id, record, credits)?.defects ?? 0;
            const requiredText = defects ? `必要数 ${(record.quantity + defects).toLocaleString('ja-JP')}（完成品不良 +${defects.toLocaleString('ja-JP')}）` : '';
            if (required.textContent !== requiredText) required.textContent = requiredText;
            required.hidden = !defects;
            const remainingText = balance === null ? '' : balance.toLocaleString('ja-JP');
            if (remaining.textContent !== remainingText) remaining.textContent = remainingText;
            progress.hidden = balance === null;
            row.classList.toggle('is-crossed', crossed);
            slash.setAttribute('aria-pressed', String(crossed));
            slash.disabled = !editable || !currentName || completed;
            slash.title = completed ? '生産予定数に達しました' : '製品名に斜線';
            clear.disabled = !editable || (!currentName && quantity.value === '' && !quantity.validity.badInput);
        }

        function render(force = false) {
            const editable = canEdit();
            if (!editable) closeChoices();
            for (const [id, fields] of controls) {
                const row = confirmed ? data[id] : {};
                setInput(fields.name, row.name, force);
                setInput(fields.quantity, row.quantity, force);
                fields.name.disabled = fields.quantity.disabled = !editable;
                renderActions(id, editable);
            }
            renderStatus();
        }

        function closeChoices() {
            if (!choiceInput) return;
            choiceInput.setAttribute('aria-expanded', 'false');
            choiceInput.removeAttribute('aria-controls');
            choiceInput.removeAttribute('aria-activedescendant');
            choiceInput = null;
            choices.hidden = true;
        }

        function renderChoices() {
            if (!choiceInput) return;
            const query = filterChoices ? searchKey(cleanName(choiceInput.value)) : '';
            const fragment = doc.createDocumentFragment();
            options = [];
            activeOption = -1;
            for (const { title, products } of catalog) {
                const matches = products.filter(item => !query || searchKey(item.name).includes(query));
                if (!matches.length) continue;
                const group = doc.createElement('div');
                group.setAttribute('role', 'group');
                group.setAttribute('aria-label', title);
                const heading = doc.createElement('div');
                heading.className = 'saitai-plan-option-heading';
                heading.setAttribute('aria-hidden', 'true');
                heading.textContent = title;
                group.append(heading);
                for (const { name, product } of matches) {
                    const option = doc.createElement('div');
                    option.id = `${choices.id}-${options.length}`;
                    option.setAttribute('role', 'option');
                    option.setAttribute('aria-selected', 'false');
                    option.dataset.saitaiProduct = product;
                    option.textContent = name;
                    options.push(option);
                    group.append(option);
                }
                fragment.append(group);
            }
            choices.replaceChildren(fragment);
            choices.hidden = options.length === 0;
            const anchor = choiceInput.getBoundingClientRect();
            const viewport = doc.defaultView.visualViewport;
            const viewportTop = viewport?.offsetTop ?? 0;
            const viewportBottom = viewportTop + (viewport?.height ?? doc.documentElement.clientHeight);
            choices.classList.toggle('opens-up', viewportBottom - anchor.bottom < choices.offsetHeight + 4
                && anchor.top - viewportTop >= choices.offsetHeight + 4);
            choiceInput.setAttribute('aria-expanded', String(!choices.hidden));
            choiceInput.removeAttribute('aria-activedescendant');
        }

        function showChoices(input, filter = false) {
            if (!canEdit()) return;
            if (choiceInput !== input) {
                closeChoices();
                choiceInput = input;
                input.closest('.saitai-plan-product').append(choices);
                input.setAttribute('aria-controls', choices.id);
            }
            filterChoices = filter;
            renderChoices();
        }

        function updateProgress(groups, currentCredits, failed, ready) {
            if (JSON.stringify(groups) !== JSON.stringify(catalog)) {
                catalog = groups;
                renderChoices();
            }
            credits = currentCredits;
            catalogFailed = failed;
            progressReady = ready;
            render();
        }

        const rowIdOf = field => field?.closest?.('[data-saitai-plan-row]')?.dataset.saitaiPlanRow;
        function save(next) {
            if (next !== data) {
                data = next;
                sync.save(data);
            }
            render(true);
        }

        function commitInput(input) {
            const field = input?.dataset?.saitaiPlanField;
            if ((field !== 'name' && field !== 'quantity') || !canEdit() || !root.contains(input)) return;
            if (input.value === input.defaultValue && !input.validity.badInput) return;
            const id = rowIdOf(input);
            const value = field === 'name' ? input.value : input.value === '' ? null : Number(input.value);
            if (field === 'quantity' && (!input.validity.valid || (value !== null && !isQuantity(value)))) {
                message = '0以上の整数を入力してください';
                render(true);
                return;
            }
            message = '';
            save(updateRow(data, id, field, value));
        }

        function chooseOption(option) {
            if (!choiceInput || choices.hidden || !canEdit()) return;
            const id = rowIdOf(choiceInput);
            closeChoices();
            message = '';
            const row = data[id];
            const previousProduct = productForRow(row, catalog, credits.get(planRef(id, row)));
            save(updateRow(data, id, 'product', { name: option.textContent, product: option.dataset.saitaiProduct, previousProduct }));
        }

        const isProductInput = input => input.dataset.saitaiPlanField === 'name';
        const flushEdit = () => {
            closeChoices();
            commitInput(doc.activeElement);
        };
        root.addEventListener('focusin', ({ target }) => {
            if (isProductInput(target) && target !== choiceInput) showChoices(target);
        });
        root.addEventListener('input', ({ target, isComposing }) => {
            if (!target.dataset.saitaiPlanField) return;
            if (isProductInput(target) && !isComposing) showChoices(target, true);
            renderActions(rowIdOf(target), canEdit());
        });
        root.addEventListener('compositionend', ({ target }) => {
            if (isProductInput(target)) showChoices(target, true);
        });
        root.addEventListener('change', ({ target }) => commitInput(target));
        root.addEventListener('focusout', ({ target, relatedTarget }) => {
            if (target === choiceInput && choices.contains(relatedTarget)) return;
            if (target === choiceInput || (target === choices && relatedTarget !== choiceInput)) closeChoices();
            commitInput(target);
        });
        root.addEventListener('keydown', event => {
            const { key, target } = event;
            if (event.isComposing || !target.matches('input[data-saitai-plan-field]')) return;
            if (isProductInput(target)) {
                if (key === 'Escape' && choiceInput === target && !choices.hidden) {
                    event.preventDefault();
                    closeChoices();
                    return;
                }
                if ((key === 'ArrowDown' || key === 'ArrowUp') && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
                    if (choiceInput !== target || choices.hidden) showChoices(target);
                    if (!options.length || choices.hidden) return;
                    event.preventDefault();
                    options[activeOption]?.setAttribute('aria-selected', 'false');
                    const next = activeOption + (key === 'ArrowDown' ? 1 : -1);
                    activeOption = activeOption === -1 && key === 'ArrowUp'
                        ? options.length - 1 : Math.max(0, Math.min(next, options.length - 1));
                    const option = options[activeOption];
                    option.setAttribute('aria-selected', 'true');
                    target.setAttribute('aria-activedescendant', option.id);
                    option.scrollIntoView({ block: 'nearest' });
                    return;
                }
            }
            if (key === 'Enter') {
                event.preventDefault();
                if (target === choiceInput && !choices.hidden && activeOption !== -1) {
                    chooseOption(options[activeOption]);
                } else {
                    commitInput(target);
                    target.blur();
                }
            }
        });
        choices.addEventListener('mousedown', event => {
            // Let a pointer choose a name before blur can commit the typed text.
            if (event.target.closest('[role="option"]')) event.preventDefault();
        });
        root.addEventListener('click', event => {
            const option = event.target.closest('[role="option"]');
            if (option && choices.contains(option)) {
                chooseOption(option);
                return;
            }
            if (isProductInput(event.target) && (choiceInput !== event.target || choices.hidden)) {
                showChoices(event.target);
                return;
            }
            const button = event.target.closest('[data-saitai-plan-action]');
            if (!button || button.disabled || !canEdit()) return;
            flushEdit();
            message = '';
            const id = rowIdOf(button);
            save(updateRow(data, id, button.dataset.saitaiPlanAction));
        });
        root.querySelector('details').addEventListener('toggle', flushEdit);
        global.addEventListener('beforeunload', flushEdit, true);
        doc.addEventListener('visibilitychange', () => {
            if (doc.visibilityState === 'hidden') flushEdit();
        }, true);

        if (database && sharedSync) {
            sync = sharedSync.createPathSync({
                database, path, normalize, emptyValue: normalize(null),
                viewSelector: `#${root.id} input[data-saitai-plan-field]`,
                pendingStorageKey: `${storageKey}_pending_sync`, serverSnapshotStorageKey: snapshotKey,
                getLocal: () => data,
                setLocal: value => { data = value; },
                onRemote: (_, meta) => {
                    confirmed = true;
                    if (meta.committed) saved = true;
                    render(meta.force);
                }
            });
            progress?.subscribe(updateProgress);
        }
        render();
        return { flushEdit };
    }

    const api = { INITIAL_ROWS, ROW_IDS, normalize, updateRow, planRef, remainingForRow, findNextPlan, observeProgress, mount };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else global.SaitaiBoxPlan = api;
})(globalThis);
