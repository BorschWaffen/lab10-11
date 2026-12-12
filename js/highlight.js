import { normalize } from './collection.js';
export function createHighlightedText(text, query) {
    const source = String(text ?? '');
    const needle = normalize(query);
    if (needle === '') {
        return [source];
    }
    const lowerSource = source.toLocaleLowerCase('uk-UA');
    const matchIndex = lowerSource.indexOf(needle);
    if (matchIndex === -1) {
        return [source];
    }
    const before = source.slice(0, matchIndex);
    const matched = source.slice(matchIndex, matchIndex + needle.length);
    const after = source.slice(matchIndex + needle.length);
    const mark = document.createElement('mark');
    mark.className = 'search-highlight';
    mark.textContent = matched;
    return [before, mark, after];
}
//# sourceMappingURL=highlight.js.map