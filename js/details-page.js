import { catalogItems } from './data.js';
import { requireElement } from './dom.js';
import { renderDetails, renderNotFound } from './details.js';

const detailsContainer = requireElement('#details-container');
const breadcrumbCurrent = document.querySelector('.breadcrumbs__item[aria-current="page"]');

const params = new URLSearchParams(window.location.search);
const itemId = params.get('id');

const item = itemId
  ? catalogItems.find((entry) => entry.id === itemId)
  : undefined;

if (!item) {
  renderNotFound(detailsContainer, breadcrumbCurrent);
} else {
  renderDetails(item, detailsContainer, breadcrumbCurrent);
}