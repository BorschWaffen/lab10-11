const VALIDITY_MESSAGES = {
    valueMissing: () => 'Заповніть це обов’язкове поле.',
    typeMismatch: (field) => field.type === 'email'
        ? 'Введіть електронну пошту у форматі name@example.com.'
        : 'Введіть значення у коректному форматі.',
    patternMismatch: (field) => field.dataset.patternMessage ||
        field.title ||
        'Значення не відповідає очікуваному формату.',
    tooShort: (field) => `Введіть щонайменше ${field.minLength} символів.`,
    tooLong: (field) => `Введіть не більше ${field.maxLength} символів.`,
    rangeUnderflow: (field) => `Значення має бути не менше ${field.min}.`,
    rangeOverflow: (field) => `Значення має бути не більше ${field.max}.`,
    stepMismatch: (field) => `Оберіть значення з кроком ${field.step}.`,
    badInput: () => 'Введіть коректне значення.'
};
export function getNativeMessage(field) {
    if (!field || !field.validity) {
        return '';
    }
    for (const [key, buildMessage] of Object.entries(VALIDITY_MESSAGES)) {
        if (field.validity[key]) {
            return buildMessage(field);
        }
    }
    return '';
}
//# sourceMappingURL=messages.js.map