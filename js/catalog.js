import { createCard } from './card.js';
import { DEFAULT_STATE } from './filters.js';
export function createEmptyState(options = {}) {
    const { hasSourceItems = true, query = '', category = 'all' } = options;
    const emptyItem = document.createElement('li');
    emptyItem.className = 'catalog-list__empty';
    const message = document.createElement('p');
    message.className = 'catalog-list__empty-text';
    if (!hasSourceItems) {
        message.textContent = 'У каталозі наразі немає позицій.';
        emptyItem.appendChild(message);
        return emptyItem;
    }
    const trimmedQuery = String(query ?? '').trim();
    const categoryLabel = category === 'all' ? 'Усі категорії' : category;
    if (trimmedQuery !== '') {
        message.textContent = `За запитом «${trimmedQuery}» у категорії «${categoryLabel}» нічого не знайдено.`;
    }
    else {
        message.textContent = `У категорії «${categoryLabel}» позицій не знайдено.`;
    }
    emptyItem.appendChild(message);
    const hasActiveFilters = trimmedQuery !== DEFAULT_STATE.query || category !== DEFAULT_STATE.category;
    if (hasActiveFilters) {
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'button button--secondary catalog-list__reset-btn';
        resetBtn.dataset.resetFilters = 'true';
        resetBtn.textContent = 'Скинути фільтри';
        emptyItem.appendChild(resetBtn);
    }
    return emptyItem;
}
export function renderCatalog(items, container, template, options = {}) {
    const { query = '', category = 'all', hasSourceItems = true } = options;
    if (!Array.isArray(items) || items.length === 0) {
        container.replaceChildren(createEmptyState({ hasSourceItems, query, category }));
        return 0;
    }
    const fragment = document.createDocumentFragment();
    for (const item of items) {
        const cardElement = createCard(item, template, query);
        fragment.appendChild(cardElement);
    }
    container.replaceChildren(fragment);
    return items.length;
}
//# sourceMappingURL=catalog.js.map