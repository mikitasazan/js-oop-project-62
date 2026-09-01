### Hexlet tests and linter status:
[![Actions Status](https://github.com/mikitasazan/js-oop-project-62/workflows/hexlet-check/badge.svg)](https://github.com/mikitasazan/js-oop-project-62/actions)

# Валидатор данных (JS)

Библиотека для валидации данных через цепочки схем — свой аналог Joi/Yup:
`Validator` создаёт `string()`/`number()`/`array()`/`object()` схемы,
у каждой можно вызывать `required()` и предметные проверки
(`minLength`, `contains`, `positive`, `range`, `sizeof`, вложенный `shape()`
для объектов), а `isValid(value)` прогоняет все накопленные предикаты сразу.
Поддерживает и собственные проверки через `validator.addValidator(type, name,
fn)` + `.test(name, ...args)` на схеме.

## Стек

- Чистый JavaScript (ES-модули), без рантайм-зависимостей
- Jest — тесты
- ESLint (airbnb-base) + Prettier

## Использование

```bash
npm install
npm test
```

Пример (то же самое покрывают тесты в `__tests__/`, дополнительно
прогонялось вручную 2026-09-02 через реальный импорт `./index.js` — 21/21
проверка):

```js
import Validator from './index.js';

const v = new Validator();

const userSchema = v.object().shape({
  name: v.string().required().minLength(3),
  age: v.number().positive().range(1, 120),
});

userSchema.isValid({ name: 'Rebecca', age: 33 }); // true
userSchema.isValid({ name: 'Re', age: -1 });       // false

v.addValidator('string', 'startsWithCapital', (value) => /^[A-Z]/.test(value));
v.string().test('startsWithCapital').isValid('Rebecca'); // true
```
