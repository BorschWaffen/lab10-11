import { cleanText } from './validators.js';
function toNullableNumber(raw) {
    const text = String(raw ?? '').trim();
    if (text === '') {
        return null;
    }
    const parsed = Number(text);
    return Number.isFinite(parsed) ? parsed : null;
}
export function formDataToItem(formData, existingId = null) {
    const rawId = cleanText(formData.get('id'));
    const id = existingId || rawId || `m-${crypto.randomUUID().slice(0, 8)}`;
    const isSeries = formData.has('isSeries');
    const inStock = formData.has('inStock');
    const parsedSeasons = toNullableNumber(formData.get('seasonsCount'));
    const seasonsCount = isSeries ? parsedSeasons : null;
    const releaseYear = Number(formData.get('releaseYear'));
    const price = Number(formData.get('price'));
    const durationMinutes = Number(formData.get('durationMinutes'));
    const addedAt = String(formData.get('addedAt') ?? '').trim();
    const title = cleanText(formData.get('title'));
    const category = cleanText(formData.get('category'));
    const image = cleanText(formData.get('image'));
    const imageAlt = cleanText(formData.get('imageAlt'));
    const summary = cleanText(formData.get('summary'));
    const description = cleanText(formData.get('description'));
    const seasons = isSeries && seasonsCount
        ? Array.from({ length: seasonsCount }, (_, idx) => ({
            season: `Сезон ${idx + 1}`,
            year: releaseYear,
            episodes: 6
        }))
        : [
            {
                season: 'Основний реліз',
                year: releaseYear,
                episodes: 1
            }
        ];
    return {
        id,
        title,
        category,
        releaseYear,
        addedAt,
        price,
        durationMinutes,
        isSeries,
        seasonsCount,
        inStock,
        image,
        imageAlt,
        summary,
        description,
        seasons
    };
}
export function fillForm(form, item) {
    if (!form || !item) {
        return;
    }
    for (const [key, value] of Object.entries(item)) {
        const control = form.elements.namedItem(key);
        if (!control) {
            continue;
        }
        if (typeof RadioNodeList !== 'undefined' && control instanceof RadioNodeList) {
            control.value = value === null || value === undefined ? '' : String(value);
            continue;
        }
        if (control.type === 'checkbox') {
            control.checked = Boolean(value);
            continue;
        }
        control.value = value === null || value === undefined ? '' : String(value);
    }
}
//# sourceMappingURL=form-data.js.map