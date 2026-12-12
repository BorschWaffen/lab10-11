const currencyFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0
});

const numberFormatter = new Intl.NumberFormat('uk-UA');

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'long',
  timeZone: 'UTC'
});

const pluralRules = new Intl.PluralRules('uk-UA');

export function formatPrice(amount) {
  return currencyFormatter.format(amount);
}

export function formatNumber(value) {
  return numberFormatter.format(value);
}

export function formatDate(isoDate) {
  const [yearStr, monthStr, dayStr] = String(isoDate).split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return String(isoDate);
  }

  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return dateFormatter.format(utcDate);
}

export function pluralize(count, forms) {
  const category = pluralRules.select(count);
  return forms[category] ?? forms.other;
}

export function formatFavoritesLabel(count) {
  const word = pluralize(count, {
    one: 'фільм',
    few: 'фільми',
    many: 'фільмів',
    other: 'фільми'
  });
  return `У вибраному ${formatNumber(count)} ${word}`;
}

export function buildDetailsUrl(id, baseHref = window.location.href) {
  const url = new URL('details.html', baseHref);
  url.searchParams.set('id', String(id));
  return url.toString();
}