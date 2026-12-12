export const DEFAULT_STATE = Object.freeze({
    query: '',
    category: 'all',
    sort: 'title-asc'
});
export function readFilterState(form) {
    const formData = new FormData(form);
    return {
        query: String(formData.get('query') ?? DEFAULT_STATE.query),
        category: String(formData.get('category') ?? DEFAULT_STATE.category),
        sort: String(formData.get('sort') ?? DEFAULT_STATE.sort)
    };
}
export function syncFormWithState(form, state) {
    const queryInput = form.elements.namedItem('query');
    if (queryInput && 'value' in queryInput) {
        queryInput.value = state.query;
    }
    const sortSelect = form.elements.namedItem('sort');
    if (sortSelect && 'value' in sortSelect) {
        sortSelect.value = state.sort;
    }
    const categoryInputs = form.querySelectorAll('input[type="radio"][name="category"]');
    for (const radio of categoryInputs) {
        radio.checked = radio.value === state.category;
    }
}
//# sourceMappingURL=filters.js.map