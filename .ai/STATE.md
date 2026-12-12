# AI State

## Сделано (последняя задача)
- Деплой на GitHub Pages: `.github/workflows/deploy.yml` (`build` → `deploy-pages`), права
  `contents: read` / `pages: write` / `id-token: write`, `concurrency: pages` без параллельных гонок.
- В CI перед сборкой вызывается `npm run ai:sync`: модуль без barrel/схемы роняет деплой.
- Домен `elisey.headmad.ru` подключён и отвечает 200 по HTTPS; `static/CNAME` + `static/.nojekyll`
  в сборке, Pages включён через API с `build_type: workflow`, `https_enforced: true`.
- Подводный камень: `PUT /pages` с `build_type`/`https_enforced` сразу после создания отдаёт
  404 «certificate does not exist yet» — сначала только `cname`, флаг HTTPS позже, когда сертификат выпущен.
- Подводный камень: `paths.base` обязателен для будущего предпросмотра на `headmad.github.io/elisey`;
  сейчас base пустой, потому что домен обслуживает корень.

## Изменённые файлы
- `.github/workflows/deploy.yml`
- `static/CNAME`, `static/.nojekyll`
- `svelte.config.js` (`paths.base` из `BASE_PATH`)
- `docs/DEPLOY.md`, `CLAUDE.md`, `README.md`

## Проверка
- `npm run ai:sync`: 42 модуля валидны; `npm run check`: 0 errors, 0 warnings; `npm run build`: ок
- Actions run 48942620104: Build + Deploy — success
- `https://elisey.headmad.ru/` → 200, `/_app/immutable/…` → 200, `/favicon.svg` → 200, `/nope/` → 404

## Следующий шаг
- Добавить `node --test` для `volleyballStats` и `formatMeasure` (см. `docs/TESTING.md`).
