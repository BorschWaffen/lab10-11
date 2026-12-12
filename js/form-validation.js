import { getNativeMessage } from './messages.js';
function findErrorTarget(form, fieldName) {
    return (form.querySelector(`[data-error-for="${fieldName}"]`) ||
        form.querySelector(`#${fieldName}-error`));
}
function findControlsByName(form, fieldName) {
    return Array.from(form.querySelectorAll(`[name="${fieldName}"]`));
}
export function showFieldError(form, fieldName, message) {
    const errorEl = findErrorTarget(form, fieldName);
    const controls = findControlsByName(form, fieldName);
    if (errorEl) {
        errorEl.textContent = message;
    }
    for (const control of controls) {
        control.setAttribute('aria-invalid', 'true');
        if (control.type === 'radio' || control.type === 'checkbox') {
            control.closest('fieldset')?.classList.add('is-group-invalid');
        }
        else {
            control.classList.add('is-invalid');
        }
    }
}
export function clearFieldError(form, fieldName) {
    const errorEl = findErrorTarget(form, fieldName);
    const controls = findControlsByName(form, fieldName);
    if (errorEl) {
        errorEl.textContent = '';
    }
    for (const control of controls) {
        control.removeAttribute('aria-invalid');
        control.classList.remove('is-invalid');
        if (control.type === 'radio' || control.type === 'checkbox') {
            control.closest('fieldset')?.classList.remove('is-group-invalid');
        }
    }
}
export function validateField(field, rulesMap = {}, context = {}) {
    if (!field || !field.name) {
        return '';
    }
    const name = field.name;
    const group = findControlsByName(field.form, name);
    for (const el of group) {
        if (typeof el.setCustomValidity === 'function') {
            el.setCustomValidity('');
        }
    }
    let message = getNativeMessage(field);
    if (!message) {
        const rules = rulesMap[name] ?? [];
        let currentValue = field.value;
        if (field.type === 'radio') {
            const checked = field.form.querySelector(`input[type="radio"][name="${name}"]:checked`);
            currentValue = checked ? checked.value : '';
        }
        else if (field.type === 'checkbox') {
            currentValue = field.checked;
        }
        for (const rule of rules) {
            const ruleMessage = rule(currentValue, context);
            if (ruleMessage) {
                message = ruleMessage;
                break;
            }
        }
    }
    if (message) {
        for (const el of group) {
            if (typeof el.setCustomValidity === 'function') {
                el.setCustomValidity(message);
            }
        }
    }
    return message;
}
export function validateForm(form, rulesMap = {}, context = {}) {
    const errors = [];
    const handled = new Set();
    const controls = Array.from(form.elements).filter((el) => {
        if (!el.name || el.disabled)
            return false;
        return !['hidden', 'submit', 'reset', 'button'].includes(el.type);
    });
    for (const control of controls) {
        if (handled.has(control.name)) {
            continue;
        }
        handled.add(control.name);
        const message = validateField(control, rulesMap, context);
        const anchorId = control.id || control.closest('fieldset')?.id || '';
        if (message) {
            showFieldError(form, control.name, message);
            errors.push({
                name: control.name,
                anchorId,
                message
            });
        }
        else {
            clearFieldError(form, control.name);
        }
    }
    return errors;
}
export function renderErrorSummary(container, errors) {
    if (!container) {
        return;
    }
    if (!Array.isArray(errors) || errors.length === 0) {
        container.replaceChildren();
        container.hidden = true;
        container.removeAttribute('tabindex');
        return;
    }
    const wrapper = document.createElement('div');
    wrapper.className = 'error-summary';
    wrapper.setAttribute('role', 'alert');
    const title = document.createElement('h2');
    title.className = 'error-summary__title';
    title.textContent = `У формі є помилки: ${errors.length}`;
    const list = document.createElement('ul');
    list.className = 'error-summary__list';
    for (const err of errors) {
        const item = document.createElement('li');
        item.className = 'error-summary__item';
        if (err.anchorId) {
            const link = document.createElement('a');
            link.className = 'error-summary__link';
            link.href = `#${err.anchorId}`;
            link.textContent = err.message;
            item.appendChild(link);
        }
        else {
            item.textContent = err.message;
        }
        list.appendChild(item);
    }
    wrapper.appendChild(title);
    wrapper.appendChild(list);
    container.replaceChildren(wrapper);
    container.hidden = false;
    container.tabIndex = -1;
    container.focus();
}
//# sourceMappingURL=form-validation.js.map