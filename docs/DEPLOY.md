# Деплой на GitHub Pages

Сайт статический: `adapter-static` пишет `build/`, GitHub Actions публикует содержимое как
Pages-артефакт. Ветки `gh-pages` нет и не нужно — источник сайта выбирается как «GitHub Actions».

## Как это работает

`.github/workflows/deploy.yml` запускается на каждый пуш в `main` (и вручную через
`workflow_dispatch`):

1. `npm ci` по зафиксированному `package-lock.json`.
2. `Install media tooling` + `Normalize media` — `HEIC`/`HEIF` пережимаются в WebP, `MOV`/`M4V`
   транскодируются в H.264 MP4 с постером; ссылки в `src/lib/data/*.json` переписываются, результат
   коммитится ботом. Пуш этим токеном не перезапускает workflow, поэтому рекурсии нет.
   Подробности — `docs/ADMIN.md`.
3. `npm run ai:sync` — структура модулей проверяется до сборки: модуль без `index.js` или схемы
   роняет деплой так же, как локальный запуск.
4. `npm run check` — типы и разметка, порог 0 ошибок и 0 предупреждений.
5. `npm run build` с `BASE_PATH` из `env` workflow.
6. `configure-pages` + `upload-pages-artifact` — папка `build/` уходит артефактом.
7. `deploy-pages` публикует артефакт в environment `github-pages`.

Права выдаются по джобам: сборке — `contents: write` (коммит нормализованного медиа) плюс
`pages: write` и `id-token: write`, деплою — только `pages: write` и `id-token: write`. Группа
`concurrency: pages` с `cancel-in-progress` не даёт двум пушам подряд бороться за один сайт.

## Домен

| Параметр            | Значение                                   |
| ------------------- | ------------------------------------------ |
| Кастомный домен     | `elisey.headmad.ru`                        |
| `static/CNAME`      | `elisey.headmad.ru` (копируется в `build/`) |
| DNS у `headmad.ru`  | `CNAME  elisey → headmad.github.io.`        |
| Enforce HTTPS       | включается после выпуска сертификата         |

Запись `CNAME` в корне сайта обязательна: без неё GitHub сбрасывает кастомный домен после каждой
публикации артефакта, даже если он задан в настройках репозитория.

## Base path

Домен обслуживает сайт из корня, поэтому `paths.base = ''`. Vite-сборка ссылается на ассеты как
на `/_app/…` — это корректно на `https://elisey.headmad.ru/`.

Для предпросмотра по адресу `headmad.github.io/elisey` нужен префикс:

```bash
BASE_PATH=/elisey npm run build
```

Поэтому `svelte.config.js` читает `process.env.BASE_PATH`, а workflow прокидывает значение из
`env.PUBLIC_BASE_PATH`. Менять base в двух местах не требуется — только в одном.

## Что проверить после первого прогона

1. Actions: оба джоба (`Build`, `Deploy`) зелёные, ссылка в `Deploy` ведёт на домен.
2. `https://elisey.headmad.ru/` отдаёт страницу, а `/_app/immutable/…` — 200, а не 404.
3. Settings → Pages: `Source: GitHub Actions`, домен `elisey.headmad.ru`, после выпуска
   сертификата включить `Enforce HTTPS`.
4. `curl -I https://elisey.headmad.ru/` → `HTTP/2 200`, затем `308` с `http` на `https`,
   когда HTTPS принудительный.

## Откат

Деплой не хранит историю сборок в репозитории. Откат — это `git revert` проблемного коммита и
пуш в `main`: workflow соберёт и опубликует предыдущее состояние заново. Ручной запуск старой
сборки возможен через `workflow_dispatch` на нужном коммите (Actions → Run workflow → ветка/тег).

## Локальная репетиция

```bash
npm run ai:sync && npm run check && npm run build
npx serve build    # проверка под корнем домена
BASE_PATH=/elisey npm run build && npx serve build   # проверка с префиксом
```
