import { calculateStats, countByCategory } from './collection.js';
import { formatNumber, formatPrice, pluralize } from './format.js';

function createStatRow(termText, valueText) {
  const row = document.createElement('div');
  row.className = 'stats-list__row';

  const dt = document.createElement('dt');
  dt.className = 'stats-list__term';
  dt.textContent = termText;

  const dd = document.createElement('dd');
  dd.className = 'stats-list__value';
  dd.textContent = valueText;

  row.appendChild(dt);
  row.appendChild(dd);
  return row;
}

export function renderStats(items, container) {
  const stats = calculateStats(items);
  const categoryCounts = countByCategory(items);

  const dl = document.createElement('dl');
  dl.className = 'stats-list';

  const filmWord = pluralize(stats.count, {
    one: 'фільм',
    few: 'фільми',
    many: 'фільмів',
    other: 'фільми'
  });

  dl.appendChild(
    createStatRow('Відібрано позицій', `${formatNumber(stats.count)} ${filmWord}`)
  );
  dl.appendChild(
    createStatRow(
      'Середня ціна',
      stats.averagePrice === null ? '—' : formatPrice(stats.averagePrice)
    )
  );
  dl.appendChild(
    createStatRow(
      'Мінімальна ціна',
      stats.minPrice === null ? '—' : formatPrice(stats.minPrice)
    )
  );
  dl.appendChild(
    createStatRow(
      'Максимальна ціна',
      stats.maxPrice === null ? '—' : formatPrice(stats.maxPrice)
    )
  );
  dl.appendChild(
    createStatRow(
      'Середня тривалість',
      stats.averageDurationMinutes === null
        ? '—'
        : `${formatNumber(stats.averageDurationMinutes)} хв`
    )
  );
  dl.appendChild(
    createStatRow('Доступно', `${formatNumber(stats.availableCount)}`)
  );

  const categoriesOrder = ['Наукова фантастика', 'Драма', 'Трилер', 'Комедія'];
  for (const cat of categoriesOrder) {
    const qty = categoryCounts[cat] ?? 0;
    dl.appendChild(createStatRow(`Категорія: ${cat}`, `${formatNumber(qty)}`));
  }

  container.replaceChildren(dl);
}