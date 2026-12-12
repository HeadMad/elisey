# CLAUDE.md — протокол работы агента

## 1. Экономия контекста (критично)

- Старт сессии: читать ТОЛЬКО `CLAUDE.md`, `.ai/STATE.md`, `.ai/MAP.md`.
- Не запускать `find`, `ls -R`, `git/trees?recursive=1`, не читать lock-файлы и `static/`.
- Контрактный подход: понимать соседние модули по `*.schema.json`, а не по исходникам.
- Исходник открывать только для тех 1–3 файлов, которые правишь сейчас.
- Docs читать по одному и только по теме задачи.
- Логи команд обрезать: `npm run check | tail -n 20`.

## 2. Атомарная архитектура

- Поток слоёв: `js` → `state` → `ui` → `features` → `widgets` → `pages` → `routes`.
- Только вниз, только через barrel `index.js` нижнего слоя.
- Соседи по слою друг друга не импортируют.
- Каждый модуль: папка + реализация + `<Name>.schema.json` + `index.js`.
- Меняешь публичный API — обнови схему в том же коммите.

## 3. Правила стека

- Только руны Svelte 5: `$state`, `$derived`, `$effect`, `$props()`, `$bindable()`. Никакого `export let`, `$:`, `createEventDispatcher`.
- Статика через `base` из `$app/paths`, без корневых путей.
- Данные только в `localStorage` через слой `state`; сетевых вызовов не добавлять.
- Стили — в `<style>` модуля; в `app.css` живут только токены и темы.

## 4. Данные и админка

- Контент живёт в `src/lib/data/*.json`; модули `js/*Seed` только реэкспортируют поля.
- `/admin/` — клиентская админка на PAT (localStorage + cookie), коммитит через GitHub API.
- Медиа: `static/media/`; HEIC пережимается в WebP в CI (`scripts/media-normalize.js`).
- Новые редактируемые файлы добавляются в `js/adminFiles/DATA_FILES` и получают запись в схеме.

## 5. Деплой

- Продакшен: GitHub Pages, домен `elisey.headmad.ru`, workflow `.github/workflows/deploy.yml`.
- Сайт живёт в корне домена: `paths.base = ''`. Другой base — только через `BASE_PATH`.
- `static/CNAME` и `static/.nojekyll` не удалять: без них кастомный домен и ассеты ломаются.
- Подробности и откат — `docs/DEPLOY.md`.

## 6. Завершение задачи

- `npm run ai:sync && npm run check | tail -n 20`.
- Проверить `git status`: `.env` не в индексе.
- Обновить `.ai/STATE.md` (≤ 25 строк).
- `git commit` + `git push`. В ответ — краткий отчёт и хеш коммита.
