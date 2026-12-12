import { buildDetailsUrl, formatDate, formatNumber, formatPrice, pluralize } from './format.js';
import { createHighlightedText } from './highlight.js';
export function createCard(item, template, query = '') {
    const fragment = template.content.cloneNode(true);
    const listItem = fragment.querySelector('.catalog-list__item');
    const card = fragment.querySelector('.movie-card');
    card.dataset.id = item.id;
    card.dataset.inStock = String(Boolean(item.inStock));
    const titleLink = card.querySelector('.movie-card__link');
    titleLink.replaceChildren(...createHighlightedText(item.title, query));
    titleLink.href = buildDetailsUrl(item.id);
    const poster = card.querySelector('.movie-card__poster');
    poster.src = item.image;
    poster.alt = item.imageAlt;
    const dateEl = card.querySelector('.movie-card__date');
    dateEl.dateTime = item.addedAt;
    dateEl.textContent = formatDate(item.addedAt);
    const summaryEl = card.querySelector('.movie-card__summary');
    summaryEl.textContent = item.summary;
    const fullDescEl = card.querySelector('.movie-card__full-desc');
    const descId = `description-${item.id}`;
    fullDescEl.id = descId;
    fullDescEl.textContent = item.description;
    fullDescEl.hidden = true;
    const genreBadge = card.querySelector('.badge--genre');
    genreBadge.textContent = item.category;
    const priceEl = card.querySelector('.movie-card__price');
    priceEl.value = String(item.price);
    priceEl.textContent = formatPrice(item.price);
    const durationEl = card.querySelector('.movie-card__duration');
    const minuteWord = pluralize(item.durationMinutes, {
        one: 'хвилина',
        few: 'хвилини',
        many: 'хвилин',
        other: 'хвилини'
    });
    durationEl.value = String(item.durationMinutes);
    durationEl.textContent = `${formatNumber(item.durationMinutes)} ${minuteWord}`;
    const statusBadge = card.querySelector('.status-badge');
    statusBadge.value = String(Boolean(item.inStock));
    if (item.inStock) {
        statusBadge.textContent = 'Доступно';
        statusBadge.classList.remove('status-badge--unwatched');
    }
    else {
        statusBadge.textContent = 'Недоступно';
        statusBadge.classList.add('status-badge--unwatched');
    }
    const favoriteBtn = card.querySelector('[data-action="favorite"]');
    favoriteBtn.type = 'button';
    favoriteBtn.setAttribute('aria-pressed', 'false');
    const toggleDescBtn = card.querySelector('[data-action="toggle-description"]');
    toggleDescBtn.type = 'button';
    toggleDescBtn.setAttribute('aria-expanded', 'false');
    toggleDescBtn.setAttribute('aria-controls', descId);
    toggleDescBtn.textContent = 'Показати опис';
    const detailsLink = card.querySelector('.movie-card__details-link');
    detailsLink.href = buildDetailsUrl(item.id);
    detailsLink.textContent = 'Детальніше';
    return listItem;
}
//# sourceMappingURL=card.js.map