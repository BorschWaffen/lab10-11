import { catalogItems } from './data.js';
import { requireElement } from './dom.js';
import { lookupItem } from './collection.js';
import { renderDetails, renderNotFound } from './details.js';
const detailsContainer = requireElement('#details-container');
const breadcrumbCurrent = document.querySelector('.breadcrumbs__item[aria-current="page"]');
const params = new URLSearchParams(window.location.search);
const itemId = params.get('id');
const result = lookupItem(catalogItems, itemId);
if (result.status === 'not-found') {
    renderNotFound(detailsContainer, breadcrumbCurrent);
}
else {
    renderDetails(result.item, detailsContainer, breadcrumbCurrent);
}
//# sourceMappingURL=details-page.js.map