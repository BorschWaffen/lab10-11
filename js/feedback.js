import { requireElement } from './dom.js';
import { clearFieldError, renderErrorSummary, showFieldError, validateField, validateForm } from './form-validation.js';
import { FEEDBACK_RULES } from './validators.js';
export function initFeedbackForm(root = document) {
    const form = root.querySelector('#feedback-form');
    if (!form) {
        return;
    }
    const summaryContainer = requireElement('#feedback-error-summary', root);
    const statusLive = requireElement('#feedback-status', root);
    const consentField = form.elements.namedItem('consent');
    // Прогресивне покращення: вимикаємо стандартні підказки браузера лише за наявності JS
    form.noValidate = true;
    // Принцип «пізно повідомити, швидко зняти»
    const shownErrors = new Set();
    function buildValidationContext() {
        return {
            consentChecked: Boolean(consentField && consentField.checked)
        };
    }
    function handleFieldCheck(field, { onlyIfAlreadyShown = false } = {}) {
        if (!field || !field.name) {
            return;
        }
        if (onlyIfAlreadyShown && !shownErrors.has(field.name)) {
            return;
        }
        const message = validateField(field, FEEDBACK_RULES, buildValidationContext());
        if (message) {
            shownErrors.add(field.name);
            showFieldError(form, field.name, message);
        }
        else {
            shownErrors.delete(field.name);
            clearFieldError(form, field.name);
        }
    }
    // Перевірка після втрати фокуса
    form.addEventListener('focusout', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
    });
    // Швидке зняття помилки під час введення, якщо помилку вже показано
    form.addEventListener('input', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: true });
    });
    // Перевірка перемикачів оцінки, прапорця згоди та вибору зі списку
    form.addEventListener('change', (event) => {
        handleFieldCheck(event.target, { onlyIfAlreadyShown: false });
    });
    // Надсилання форми відгуку
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const errors = validateForm(form, FEEDBACK_RULES, buildValidationContext());
        shownErrors.clear();
        for (const err of errors) {
            shownErrors.add(err.name);
        }
        if (errors.length > 0) {
            renderErrorSummary(summaryContainer, errors);
            statusLive.textContent = '';
            return;
        }
        renderErrorSummary(summaryContainer, []);
        statusLive.textContent = 'Дякуємо! Ваш відгук успішно перевірено та надіслано.';
        form.reset();
        shownErrors.clear();
        for (const el of form.elements) {
            if (el.name) {
                clearFieldError(form, el.name);
            }
        }
    });
    // Очищення форми кнопкою reset
    form.addEventListener('reset', () => {
        shownErrors.clear();
        renderErrorSummary(summaryContainer, []);
        for (const el of form.elements) {
            if (el.name) {
                clearFieldError(form, el.name);
            }
        }
    });
}
//# sourceMappingURL=feedback.js.map