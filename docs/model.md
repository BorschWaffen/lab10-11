# Словник моделі даних — Каталог фільмів та серіалів (Варіант 2)

| Поле моделі | Тип даних | Обов'язкове | Вбудовані обмеження HTML | Власні правила валідації (JS) | Приклад |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Так | `required` | Непорожній ідентифікатор після `trim()` | `"m13"` |
| `title` | `string` | Так | `required`, `minlength="2"`, `maxlength="100"` | Непорожнє після `trim()`, довжина `>= 2`; унікальна назва (окрім `currentId`) | `"Єдність галактики"` |
| `category` | `string` | Так | `required` | Входить до допустимих категорій каталогу | `"Наукова фантастика"` |
| `releaseYear` | `number` | Так | `type="number"`, `min="1888"`, `max="2027"`, `step="1"`, `required` | Ціле число в межах `1888..2027` | `2024` |
| `addedAt` | `string` (`YYYY-MM-DD`) | Так | `type="date"`, `required` | Коректна дата `<= context.today` (не в майбутньому) | `"2026-12-12"` |
| `price` | `number` | Так | `type="number"`, `min="0"`, `max="10000"`, `step="1"`, `required` | Число не менше `0` і не більше `10000` | `180` |
| `durationMinutes` | `number` | Так | `type="number"`, `min="1"`, `max="600"`, `step="1"`, `required` | Число в межах `1..600` хвилин | `166` |
| `isSeries` | `boolean` | Ні (прапорець) | `type="checkbox"` | Перетворюється на `Boolean(formData.has('isSeries'))` | `true` |
| `seasonsCount` | `number \| null` | Залежно від `isSeries` | `type="number"`, `min="1"`, `max="50"`, `step="1"` | Якщо `isSeries === true` — обов'язкове число `>= 1`; якщо `isSeries === false` — має бути порожнім (`null`) | `2` або `null` |
| `inStock` | `boolean` | Ні (прапорець) | `type="checkbox"` | Перетворюється на `Boolean(formData.has('inStock'))` | `true` |
| `image` | `string` | Так | `type="text"`, `required` | Непорожній шлях після `trim()` | `"images/dune2.jpg"` |
| `imageAlt` | `string` | Так | `type="text"`, `required`, `minlength="5"`, `maxlength="200"` | Довжина після `trim()` не менше `5` символів | `"Постер фільму..."` |
| `summary` | `string` | Так | `type="text"`, `required`, `minlength="10"`, `maxlength="240"` | Довжина після `trim()` не менше `10` символів | `"Короткий опис..."` |
| `description` | `string` | Так | `required`, `minlength="15"`, `maxlength="1200"` | Довжина після `trim()` не менше `15` символів | `"Повний опис..."` |