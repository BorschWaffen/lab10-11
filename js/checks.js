import { catalogItems } from './data.js';
import {
  applyFilters,
  calculateStats,
  countByCategory,
  filterByQuery
} from './collection.js';

const originalIds = catalogItems.map((item) => item.id);

// 1. Пошук з пробілами та різним регістром
const byQuery = filterByQuery(catalogItems, '  ДРАМА ');
console.assert(byQuery.length > 0, 'Пошук за текстом має знайти збіги');

// 2. Порожній запит повертає всі позиції
const emptyQuery = filterByQuery(catalogItems, '   ');
console.assert(emptyQuery.length === catalogItems.length, 'Порожній запит має повертати всі елементи');

// 3. Сортування за українською абеткою (Є, І, Ї, Ґ не стоять на самому початку/кінці як у Unicode)
const sortedByTitle = applyFilters(catalogItems, {
  query: '',
  category: 'all',
  sort: 'title-asc'
});
const sortedTitles = sortedByTitle.map((item) => item.title);
console.assert(
  sortedTitles.indexOf('Галактичний маршрут') < sortedTitles.indexOf('Ґрунт під ногами') &&
  sortedTitles.indexOf('Ґрунт під ногами') < sortedTitles.indexOf('Діалоги після півночі'),
  'Порядок назв на Г, Ґ, Д має відповідати українській абетці'
);
console.assert(
  sortedTitles.indexOf('Гра в імітацію') < sortedTitles.indexOf('Єдність галактики') &&
  sortedTitles.indexOf('Єдність галактики') < sortedTitles.indexOf('Історія одного рішення') &&
  sortedTitles.indexOf('Історія одного рішення') < sortedTitles.indexOf('Їхній останній сигнал'),
  'Порядок назв на Е/Г, Є, І, Ї має відповідати Intl.Collator uk-UA'
);

// 4. Незмінність вихідного масиву після applyFilters
const afterIds = catalogItems.map((item) => item.id);
console.assert(
  JSON.stringify(originalIds) === JSON.stringify(afterIds),
  'Вихідний масив catalogItems не повинен змінюватися'
);

// 5. Стабільність сортування для позицій з однаковою ціною (150 грн: m2 і m6)
const sortedByPriceAsc = applyFilters(catalogItems, {
  query: '',
  category: 'all',
  sort: 'price-asc'
});
const price150Ids = sortedByPriceAsc.filter((item) => item.price === 150).map((item) => item.id);
console.assert(
  price150Ids[0] === 'm2' && price150Ids[1] === 'm6',
  'Позиції з однаковою ціною 150 мають зберігати вихідний порядок m2, m6'
);

// 6. Сортування за спаданням ціни та за датою
const sortedByPriceDesc = applyFilters(catalogItems, {
  query: '',
  category: 'all',
  sort: 'price-desc'
});
console.assert(sortedByPriceDesc[0].price >= sortedByPriceDesc.at(-1).price, 'Некоректне сортування за ціною спаданням');

// 7. Статистика для порожнього масиву
const emptyStats = calculateStats([]);
console.assert(
  emptyStats.count === 0 &&
  emptyStats.averagePrice === null &&
  emptyStats.minPrice === null &&
  emptyStats.maxPrice === null,
  'Для порожнього масиву середня, мін і макс ціни мають бути null'
);

// 8. Підрахунок за категорією для категорії без позицій
const counts = countByCategory(catalogItems);
console.assert((counts['Документальне'] ?? 0) === 0, 'Категорія без позицій має мати 0 елементів');
console.assert(counts['Драма'] === 4, 'Очікувалось 4 позиції у категорії Драма');
console.assert(counts['Комедія'] === 3, 'Очікувалось 3 позиції у категорії Комедія');
console.assert(counts['Трилер'] === 3, 'Очікувалось 3 позиції у категорії Трилер');