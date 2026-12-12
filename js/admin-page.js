import { catalogItems } from './data.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { ADMIN_RULES, clearFieldError, renderErrorSummary, showFieldError, validateField, validateForm } from './form-validation.js';
import { formDataToItem } from './form-data.js';
const form = requireElement('#admin-create-form');
const summaryContainer = requireElement('#error-summary');
const previewSection = requireElement('#preview-section');
const cardPreviewContainer = requireElement('#card-preview-container');
const jsonPreviewEl = requireElement('#json-preview');
const cardTemplate = requireElement('#movie-card-template');
// Прогресивне покращення: без JS працює стандартна валідація браузера,
// з JS вмикаємо noValidate та беремо показ помилок на себе.
form.noValidate = true;
// Відстежуємо поля, для яких уже показано помилку («пізно повідомити, швидко зняти»)
const shownErrors = new Set();
function getTodayDateString() {
    return new Date().toISOString().slice(0, 10);
}
function buildValidationContext() {
    const isSeriesField = form.elements.namedItem('isSeries');
    const isSeries = Boolean(isSeriesField && isSeriesField.checked);
    return {
        items: catalogItems,
        currentId: null,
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
// Втрата фокуса: показуємо помилку, якщо є
form.addEventListener('focusout', (event) => {
    handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
});
// Введення: перевіряємо лише ті поля, де помилку вже показано (швидко знімаємо при виправленні)
form.addEventListener('input', (event) => {
    handleFieldCheck(event.target, { onlyIfAlreadyShown: true });
});
// Зміна перемикачів, прапорців і списків
form.addEventListener('change', (event) => {
    handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
});
// Надсилання форми: повна перевірка, зведення помилок із фокусом або попередній перегляд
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
    const newItem = formDataToItem(formData, null);
    // Вихідний масив catalogItems не змінюємо — формуємо картку та JSON для попереднього перегляду
    const cardElement = createCard(newItem, cardTemplate, '');
    cardPreviewContainer.replaceChildren(cardElement);
    jsonPreviewEl.textContent = JSON.stringify(newItem, null, 2);
    previewSection.hidden = false;
});
// Скидання форми: очищаємо помилки, зведення та попередній перегляд
form.addEventListener('reset', () => {
    shownErrors.clear();
    renderErrorSummary(summaryContainer, []);
    for (const el of form.elements) {
        if (el.name) {
            clearFieldError(form, el.name);
        }
    }
    cardPreviewContainer.replaceChildren();
    jsonPreviewEl.textContent = '';
    previewSection.hidden = true;
});
//# sourceMappingURL=admin-page.js.map