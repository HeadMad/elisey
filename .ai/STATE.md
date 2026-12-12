# AI State

## Сделано (последняя задача)
- Добавлен деплой на GitHub Pages: `.github/workflows/deploy.yml`, `build` → `deploy-pages`,
  права `contents: read` / `pages: write` / `id-token: write`, группа `concurrency: pages`.
- В workflow перед сборкой вызывается `npm run ai:sync` — нарушение структуры модулей роняет деплой.
- Подключён домен `elisey.headmad.ru`: `static/CNAME`, `static/.nojekyll`, Pages включён через API
  с `build_type: workflow`; `base` пустой, потому что домен обслуживает корень.
- Подводный камень: `PUT /pages` с `build_type` и `https_enforced` отдаёт 404 «certificate does not
  exist yet» — домен ставится отдельным запросом только с `cname`.
- Подводный камень: `PUT /pages` без `-o` печатает тело ошибки как «успех»; код ответа проверять
  отдельно (`-w`), а `204` означает применение.

## Изменённые файлы
- `.github/workflows/deploy.yml`
- `static/CNAME`, `static/.nojekyll`
- `svelte.config.js` (`paths.base` из `BASE_PATH`)
- `docs/DEPLOY.md`, `CLAUDE.md`, `README.md`

## Проверка
- `npm run ai:sync`: 42 модуля валидны
- `npm run check`: 0 errors, 0 warnings
- `npm run build`: успешно, `build/CNAME` и `build/.nojekyll` на месте, ассеты `/_app/…`

## Следующий шаг
- После первого зелёного прогона включить `https_enforced` (сейчас `false`, ждёт сертификат)
  и проверить, что `https://elisey.headmad.ru/_app/immutable/...` отдаёт 200.
