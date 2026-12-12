import { catalogItems } from './data.js';
import { requireElement } from './dom.js';
import { formatFavoritesLabel, formatNumber, pluralize } from './format.js';
import { applyFilters } from './collection.js';
import { DEFAULT_STATE, readFilterState, syncFormWithState } from './filters.js';
import { debounce } from './debounce.js';
import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { createCatalogClickHandler } from './actions.js';
const catalogList = requireElement('.catalog-list');
const cardTemplate = requireElement('#movie-card-template');
const favoritesCounter = requireElement('#favorites-counter');
const filterForm = requireElement('#filter-form');
const statsContainer = requireElement('#stats-container');
const resultsStatus = requireElement('#results-status');
let currentState = { ...DEFAULT_STATE };
function formatResultsStatus(count) {
    const word = pluralize(count, {
        one: 'позиція',
        few: 'позиції',
        many: 'позицій',
        other: 'позиції'
    });
    return `Знайдено: ${formatNumber(count)} ${word}`;
}
function updatePage() {
    const processedItems = applyFilters(catalogItems, currentState);
    const renderedCount = renderCatalog(processedItems, catalogList, cardTemplate, {
        query: currentState.query,
        category: currentState.category,
        hasSourceItems: catalogItems.length > 0
    });
    renderStats(processedItems, statsContainer);
    resultsStatus.textContent = formatResultsStatus(renderedCount);
}
const debouncedSearchUpdate = debounce(() => {
    currentState = readFilterState(filterForm);
    updatePage();
}, 250);
filterForm.addEventListener('input', (event) => {
    if (event.target.name === 'query') {
        debouncedSearchUpdate();
    }
});
filterForm.addEventListener('change', (event) => {
    if (event.target.name !== 'query') {
        currentState = readFilterState(filterForm);
        updatePage();
    }
});
filterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    currentState = readFilterState(filterForm);
    updatePage();
});
filterForm.addEventListener('reset', (event) => {
    event.preventDefault();
    currentState = { ...DEFAULT_STATE };
    syncFormWithState(filterForm, currentState);
    updatePage();
});
catalogList.addEventListener('click', (event) => {
    const resetBtn = event.target.closest('[data-reset-filters="true"]');
    if (resetBtn) {
        currentState = { ...DEFAULT_STATE };
        syncFormWithState(filterForm, currentState);
        updatePage();
    }
});
favoritesCounter.textContent = formatFavoritesLabel(0);
syncFormWithState(filterForm, currentState);
updatePage();
const handleCatalogClick = createCatalogClickHandler(catalogList, favoritesCounter);
catalogList.addEventListener('click', handleCatalogClick);
//# sourceMappingURL=main.js.map