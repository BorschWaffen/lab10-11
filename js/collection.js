const titleCollator = new Intl.Collator('uk-UA', {
  sensitivity: 'variant'
});

export function normalize(text) {
  return String(text ?? '').trim().toLocaleLowerCase('uk-UA');
}

export function matchesQuery(item, query) {
  const needle = normalize(query);
  if (needle === '') {
    return true;
  }
  const titleMatch = normalize(item.title).includes(needle);
  const summaryMatch = normalize(item.summary).includes(needle);
  const descriptionMatch = normalize(item.description).includes(needle);
  return titleMatch || summaryMatch || descriptionMatch;
}

export function filterByQuery(items, query) {
  return items.filter((item) => matchesQuery(item, query));
}

export function filterByCategory(items, category) {
  if (!category || category === 'all') {
    return items.slice();
  }
  return items.filter((item) => item.category === category);
}

export function compareByTitle(a, b) {
  return titleCollator.compare(a.title, b.title);
}

export function compareByPriceAsc(a, b) {
  return a.price - b.price;
}

export function compareByPriceDesc(a, b) {
  return b.price - a.price;
}

export function compareByDurationAsc(a, b) {
  return a.durationMinutes - b.durationMinutes;
}

export function compareByDateDesc(a, b) {
  return String(b.addedAt).localeCompare(String(a.addedAt));
}

const COMPARATORS = {
  'title-asc': compareByTitle,
  'price-asc': compareByPriceAsc,
  'price-desc': compareByPriceDesc,
  'duration-asc': compareByDurationAsc,
  'date-desc': compareByDateDesc
};

export function getComparator(sortKey) {
  return COMPARATORS[sortKey] ?? compareByTitle;
}

export function applyFilters(items, state) {
  const safeState = {
    query: state?.query ?? '',
    category: state?.category ?? 'all',
    sort: state?.sort ?? 'title-asc'
  };

  const filtered = filterByCategory(
    filterByQuery(items, safeState.query),
    safeState.category
  );

  return filtered.toSorted(getComparator(safeState.sort));
}

export function calculateStats(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      count: 0,
      averagePrice: null,
      minPrice: null,
      maxPrice: null,
      totalDurationMinutes: 0,
      averageDurationMinutes: null,
      availableCount: 0
    };
  }

  const acc = items.reduce(
    (result, item) => ({
      count: result.count + 1,
      totalPrice: result.totalPrice + item.price,
      minPrice: Math.min(result.minPrice, item.price),
      maxPrice: Math.max(result.maxPrice, item.price),
      totalDurationMinutes: result.totalDurationMinutes + item.durationMinutes,
      availableCount: result.availableCount + (item.inStock ? 1 : 0)
    }),
    {
      count: 0,
      totalPrice: 0,
      minPrice: Infinity,
      maxPrice: -Infinity,
      totalDurationMinutes: 0,
      availableCount: 0
    }
  );

  return {
    count: acc.count,
    averagePrice: Math.round(acc.totalPrice / acc.count),
    minPrice: acc.minPrice,
    maxPrice: acc.maxPrice,
    totalDurationMinutes: acc.totalDurationMinutes,
    averageDurationMinutes: Math.round(acc.totalDurationMinutes / acc.count),
    availableCount: acc.availableCount
  };
}

export function countByCategory(items) {
  return items.reduce((counts, item) => {
    const key = item.category;
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});
}