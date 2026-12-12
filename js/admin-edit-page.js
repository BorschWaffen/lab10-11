import { catalogItems } from './data.js';
import { lookupItem } from './collection.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { clearFieldError, renderErrorSummary, showFieldError, validateField, validateForm } from './form-validation.js';
import { ADMIN_RULES } from './validators.js';
import { fillForm, formDataToItem } from './form-data.js';
const editContainer = requireElement('#edit-page-container');
const cardTemplate = requireElement('#movie-card-template');
function findItemByUrlId() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const result = lookupItem(catalogItems, id);
    return result.status === 'found' ? result.item : null;
}
function renderNotFoundState() {
    editContainer.replaceChildren();
    const section = document.createElement('section');
    section.className = 'content-section';
    const heading = document.createElement('h1');
    heading.textContent = 'Позицію не знайдено';
    const message = document.createElement('p');
    message.textContent =
        'Позицію з указаним ідентифікатором не знайдено в каталозі або параметр id не передано в адресному рядку.';
    const backLink = document.createElement('a');
    backLink.className = 'button button--primary';
    backLink.href = 'admin.html';
    backLink.textContent = 'Повернутися до адміністрування';
    section.appendChild(heading);
    section.appendChild(message);
    section.appendChild(backLink);
    editContainer.appendChild(section);
}
const currentItem = findItemByUrlId();
if (!currentItem) {
    renderNotFoundState();
}
else {
    const form = requireElement('#admin-edit-form');
    const summaryContainer = requireElement('#error-summary');
    const previewSection = requireElement('#preview-section');
    const cardPreviewContainer = requireElement('#card-preview-container');
    const jsonPreviewEl = requireElement('#json-preview');
    form.noValidate = true;
    fillForm(form, currentItem);
    const shownErrors = new Set();
    function getTodayDateString() {
        return new Date().toISOString().slice(0, 10);
    }
    function buildValidationContext() {
        const isSeriesField = form.elements.namedItem('isSeries');
        const isSeries = Boolean(isSeriesField && isSeriesField.checked);
        return {
            items: catalogItems,
            currentId: currentItem.id,
            today: getTodayDateString(),
            isSeries
        };
    }
    function recheckDependentSeasons(context) {
        if (!shownErrors.has('seasonsCount')) {
            return;
        }
        const seasonsField = form.elements.namedItem('seasonsCount');
        if (!seasonsField) {
            return;
        }
        const message = validateField(seasonsField, ADMIN_RULES, context);
        if (message) {
            showFieldError(form, 'seasonsCount', message);
        }
        else {
            shownErrors.delete('seasonsCount');
            clearFieldError(form, 'seasonsCount');
        }
    }
    function handleFieldCheck(field, { onlyIfAlreadyShown = false } = {}) {
        if (!field || !field.name) {
            return;
        }
        const context = buildValidationContext();
        if (onlyIfAlreadyShown && !shownErrors.has(field.name)) {
            if (field.name === 'isSeries') {
                recheckDependentSeasons(context);
            }
            return;
        }
        const message = validateField(field, ADMIN_RULES, context);
        if (message) {
            shownErrors.add(field.name);
            showFieldError(form, field.name, message);
        }
        else {
            shownErrors.delete(field.name);
            clearFieldError(form, field.name);
        }
        if (field.name === 'isSeries') {
            recheckDependentSeasons(context);
        }
    }
    form.addEventListener('focusout', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
    });
    form.addEventListener('input', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: true });
    });
    form.addEventListener('change', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const context = buildValidationContext();
        const errors = validateForm(form, ADMIN_RULES, context);
        shownErrors.clear();
        for (const err of errors) {
            shownErrors.add(err.name);
        }
        if (errors.length > 0) {
            renderErrorSummary(summaryContainer, errors);
            previewSection.hidden = true;
            return;
        }
        renderErrorSummary(summaryContainer, []);
        const formData = new FormData(form);
        const updatedItem = formDataToItem(formData, currentItem.id);
        const cardElement = createCard(updatedItem, cardTemplate, '');
        cardPreviewContainer.replaceChildren(cardElement);
        jsonPreviewEl.textContent = JSON.stringify(updatedItem, null, 2);
        previewSection.hidden = false;
    });
    form.addEventListener('reset', (event) => {
        event.preventDefault();
        shownErrors.clear();
        renderErrorSummary(summaryContainer, []);
        for (const el of form.elements) {
            if (el.name) {
                clearFieldError(form, el.name);
            }
        }
        fillForm(form, currentItem);
        cardPreviewContainer.replaceChildren();
        jsonPreviewEl.textContent = '';
        previewSection.hidden = true;
    });
}
//# sourceMappingURL=admin-edit-page.js.map