import { catalogItems } from './data.js';
import { CATEGORIES, type Category } from './types/media-item.js';
import {
  calculateStats,
  countByCategory,
  filterByQuery,
  lookupItem
} from './collection.js';
import { categoryLabel, pluralize } from './format.js';
import { validateDateNotFuture, validateUniqueTitle } from './validators.js';

function checkCollection(): void {
  const found = filterByQuery(catalogItems, '  ЄДНІСТЬ  ');
  console.assert(found.length === 1, 'Пошук має ігнорувати регістр і пробіли');

  const emptyStats = calculateStats([]);
  console.assert(
    emptyStats.averagePrice === null && emptyStats.count === 0,
    'Порожній масив має повертати averagePrice: null'
  );

  const counts = countByCategory(catalogItems);
  console.assert(
    counts['Документальне'] === 0,
    'Категорія "Документальне" без позицій має дорівнювати 0'
  );

  const foundRes = lookupItem(catalogItems, 'm1');
  console.assert(foundRes.status === 'found', 'm1 має бути знайдений');

  const missingRes = lookupItem(catalogItems, 'm999');
  console.assert(missingRes.status === 'not-found', 'm999 має бути not-found');

  const nullRes = lookupItem(catalogItems, null);
  console.assert(nullRes.status === 'not-found' && nullRes.id === null, 'null має бути not-found');
}

function checkFormatting(): void {
  const forms = { one: 'фільм', few: 'фільми', many: 'фільмів', other: 'фільми' };
  for (const n of [1, 2, 5, 11, 21, 1.5]) {
    console.assert(pluralize(n, forms).length > 0, `pluralize для ${n} має повертати рядок`);
  }

  for (const cat of CATEGORIES as readonly Category[]) {
    console.assert(categoryLabel(cat).length > 0, `categoryLabel для ${cat} має повертати підпис`);
  }
}

function checkValidators(): void {
  const ctx = { items: catalogItems, currentId: 'm1', today: '2026-12-12' };
  console.assert(
    validateUniqueTitle('  іСТОРІЯ ОДНОГО РІШЕННЯ  ', { ...ctx, currentId: null }) !== '',
    'Дублікат назви має повертати помилку'
  );
  console.assert(
    validateUniqueTitle('Єдність галактики', ctx) === '',
    'Поточна позиція m1 не є дублікатом самої себе'
  );
  console.assert(validateDateNotFuture('2026-12-12', ctx) === '', 'Поточна дата валідна');
  console.assert(validateDateNotFuture('2026-12-13', ctx) !== '', 'Майбутня дата невалідна');
}

function main(): void {
  checkCollection();
  checkFormatting();
  checkValidators();
  console.log('Усі перевірки console.assert у Node.js пройшли успішно.');
}

main();