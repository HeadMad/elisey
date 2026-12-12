# Как контрибьютить

## Новый модуль за 4 шага

```bash
mkdir -p src/lib/svelte/ui/UiSample
```

1. **Схема.** `UiSample/UiSample.schema.json`: `name`, `type`, `description` одним предложением,
   `imports`, `props` с `type`/`required`/`defaultValue`/`isBindable`.
2. **Реализация.** `UiSample/UiSample.svelte` на рунах: `$props()`, `$state`, `$derived`,
   `$bindable()`. Стили — в `<style>` модуля, числа — из токенов.
3. **Barrel.** `UiSample/index.js` — только реэкспорт, без логики.
4. **Проверка.** `npm run ai:sync && npm run check | tail -n 20`.

Нет `index.js` или схемы — `ai:sync` падает с кодом 1 и перечисляет нарушителей.

## Когда обновлять схему

В том же коммите, что и изменение публичного API. Добавили prop, переименовали метод стора,
поменяли форму возвращаемого объекта — это всё схема. Расхождение схемы и кода считается багом.

## Формат коммитов

Conventional Commits:

```
feat(ui): add UiProgressBar with tokenized track
fix(state): keep schedule summary in sync after reset
docs: describe storage migration policy
chore: wire ai:sync into npm scripts
```

Один коммит — одно логическое изменение. `.ai/STATE.md` обновляется в том же коммите.

## Перед пушем

```bash
npm run ai:sync
npm run check | tail -n 20
npm run build | tail -n 5
git status --short   # .env не должен быть в индексе
```
