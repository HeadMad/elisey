# Архитектура

## Слои

```
src/lib/js/                  чистые функции и данные (без Svelte и DOM)
src/lib/svelte/state/        сторы на рунах + персистентность
src/lib/svelte/ui/           презентационные примитивы (Ui*)
src/lib/svelte/features/     составные блоки с логикой (Feature*)
src/lib/svelte/widgets/      самостоятельные области экрана (Widget*)
src/lib/svelte/pages/        экраны целиком (Page*)
src/routes/                  тонкая сборка страниц + метаданные
```

Стрелка зависимостей направлена только вниз:

```
pages → widgets → features → ui → state → js
```

Widget может обратиться к `ui` напрямую (слой ниже), feature — к `js`. А вот `ui` о `features`
не знает никогда, и `js` не импортирует `state`.

## Правила, которые проверяет ревью

1. Импорт только по алиасу и только в barrel: `$lib/svelte/ui/UiCard/index.js`.
2. Соседи по слою не импортируют друг друга. Нужен общий примитив — выносите его ниже.
3. `js` не знает Svelte. Появился `$state` в `js` — логика принадлежит `state`.
4. `routes/` — это `<Page />`, `export const prerender` и `<svelte:head>`. Пусто по логике.
5. Стили модуля — в его `<style>`. В `app.css` только токены, темы и базовая типографика.

## Правильно / неправильно

```js
// правильно: feature берёт примитив и стор снизу
import UiCard from '$lib/svelte/ui/UiCard/index.js';
import { careerState } from '$lib/svelte/state/careerState/index.js';

// неправильно: компонент лезет в соседний компонент того же слоя
import UiCard from '../UiCard/UiCard.svelte';

// неправильно: ui знает про фичу
import FeatureMatchList from '$lib/svelte/features/FeatureMatchList/index.js';
```

## Как добавить модуль

1. Придумать слой по ответственности, а не по удобству.
2. Создать папку `src/lib/svelte/<слой>/<Name>/`.
3. Написать `<Name>.schema.json` — контракт наружу.
4. Написать реализацию.
5. Написать `index.js`-barrel без логики.
6. `npm run ai:sync` — модуль появится в `.ai/MAP.md`, а проверка упадёт, если забыли схему
   или barrel.

## Пример трассировки одной фичи

`WidgetMatchDay` → `FeatureMatchList` + `FeatureStatSummary` → `scheduleState` →
`volleyballStats` + `matchSeed` + `safeStorage` → `UiBadge`, `UiButton`, `UiStatTile`,
`UiProgressBar`, `UiCard`. Каждый шаг — только вниз.
