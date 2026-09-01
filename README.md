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

## Что было не так и что исправлено (2026-09-02)

`minLength`/`range`/`sizeof` (пороговые проверки) хранили каждый вызов как
независимый пункт в общем массиве предикатов, поэтому повторный вызов —
`v.string().minLength(10).minLength(4)` — не заменял старое ограничение, а
добавлял второе: строка короче 10 символов проваливала проверку даже после
`.minLength(4)`. Это вскрылось на скрытом эталонном тесте Hexlet (не входит в
этот репозиторий) — `hexlet-check` красный именно на этом сценарии. Тесты в
этом репозитории такой сценарий не покрывали ни разу.

Исправлено точечно: `minLength`/`range`/`positive`/`sizeof` теперь хранят
последнее значение под фиксированным ключом (повторный вызов заменяет), а
`contains`/`shape` — по-прежнему накапливают независимые ограничения
(`.contains('a').contains('b')` требует и то, и другое; `.shape({a}).shape({b})`
объединяет оба набора полей) — это поведение уже было закреплено
существующими тестами («double contains», «two shapes») и осталось
неизменным. Добавлены регрессионные тесты на замену для `minLength`, `range`
и `sizeof`.
