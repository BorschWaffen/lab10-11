export function requireElement(selectorOrId, root = document) {
    if (typeof selectorOrId !== 'string' || selectorOrId.trim() === '') {
        throw new Error('Селектор або ідентифікатор елемента не може бути порожнім.');
    }
    const element = selectorOrId.startsWith('#') || selectorOrId.startsWith('.') || selectorOrId.includes('[') || selectorOrId.includes(' ')
        ? root.querySelector(selectorOrId)
        : root.getElementById(selectorOrId);
    if (!element) {
        throw new Error(`Обов'язковий елемент не знайдено: ${selectorOrId}`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map