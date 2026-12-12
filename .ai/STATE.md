# AI State

## Сделано (последняя задача)
- Развёрнут каркас репозитория: SvelteKit 5 + runes + `adapter-static`, пререндер всей статики.
- 6 слоёв, 42 модуля; каждый — папка + реализация + `*.schema.json` + `index.js`.
- `scripts/ai-sync.js` генерирует `.ai/MAP.md` и падает с кодом 1 на модуле без barrel/схемы.
- Подводный камень: `UiToggle` нельзя биндить к геттеру стора — добавлен `onchange`, геттер
  `themeState.isDark` остаётся read-only.
- Подводный камень: `git clone` с токеном в URL пишет токен в `.git/config` — URL сразу
  переустановлен на чистый, токен живёт только в `.env`.

## Изменённые файлы
- `package.json`, `svelte.config.js`, `vite.config.js`, `jsconfig.json`
- `src/app.css`, `src/app.html`, `src/routes/*`
- `src/lib/js/*` (8), `src/lib/svelte/state/*` (5), `ui/*` (13), `features/*` (7), `widgets/*` (7), `pages/*` (1)
- `scripts/ai-sync.js`, `CLAUDE.md`, `docs/*`, `README.md`

## Проверка
- `npm run check`: 0 errors, 0 warnings
- `npm run build`: успешно, 42 модуля валидны

## Следующий шаг
- Добавить `node --test` для `volleyballStats` и `formatMeasure` (см. `docs/TESTING.md`).
