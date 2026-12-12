import { formatFavoritesLabel } from './format.js';
function updateFavoritesCounter(container, counterElement) {
    if (!counterElement) {
        return;
    }
    const count = container.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
    counterElement.textContent = formatFavoritesLabel(count);
}
function toggleFavorite(button, container, counterElement) {
    const isPressed = button.getAttribute('aria-pressed') === 'true';
    const nextPressed = !isPressed;
    button.setAttribute('aria-pressed', String(nextPressed));
    button.textContent = nextPressed ? 'У вибраному' : 'У вибране';
    updateFavoritesCounter(container, counterElement);
}
function toggleDescription(button, card) {
    const controlsId = button.getAttribute('aria-controls');
    if (!controlsId) {
        return;
    }
    const panel = card.querySelector(`#${CSS.escape(controlsId)}`);
    if (!panel) {
        return;
    }
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;
    button.setAttribute('aria-expanded', String(nextExpanded));
    panel.hidden = !nextExpanded;
    button.textContent = nextExpanded ? 'Сховати опис' : 'Показати опис';
}
export function createCatalogClickHandler(container, counterElement) {
    return function handleCatalogClick(event) {
        const actionTarget = event.target.closest('[data-action]');
        if (!actionTarget || !container.contains(actionTarget)) {
            return;
        }
        const card = actionTarget.closest('.movie-card');
        if (!card) {
            return;
        }
        const action = actionTarget.dataset.action;
        if (action === 'favorite') {
            toggleFavorite(actionTarget, container, counterElement);
        }
        else if (action === 'toggle-description') {
            toggleDescription(actionTarget, card);
        }
    };
}
//# sourceMappingURL=actions.js.map