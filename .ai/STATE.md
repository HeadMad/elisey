# AI State

## Сделано (последняя задача)
- Контент в `src/lib/data/*.json`; `js/*Seed` реэкспортируют поля, публичный API слоёв не менялся.
- Админка `/admin/`: вход по PAT (localStorage → sessionStorage → cookie), JSON-редактор, загрузка
  медиа и публикация одним атомарным коммитом через Git Data API (blob → tree → commit → ref).
- CI пережимает HEIC/HEIF в WebP (`heif-convert` → `sharp`, фолбэк ImageMagick), правит ссылки
  в JSON и коммитит ботом; пуш этим токеном не перезапускает workflow — рекурсии нет.
- Грабли: `git checkout` не откатывает незакоммиченный `media.json` — тестовые записи убирались вручную.
- Грабли: `heif-convert` может отсутствовать — декодер выбирается цепочкой `heif-convert → magick → convert`.

## Изменённые файлы
- `src/lib/data/*.json`, `js/{adminFiles,githubApi,base64Codec,cookieJar,jsonText,mediaCatalog,mediaKind,assetUrl}`
- `state/{adminAuthState,adminDataState,adminMediaState}`, `ui/{UiAlert,UiSpinner,UiDropzone}` + `oninput`/`monospace`
- `features/{FeatureAdminLogin,FeatureJsonEditor,FeatureMediaUploader,FeatureAdminPublish,FeatureMediaLibrary}`
- `widgets/{WidgetAdminShell,WidgetAdminWorkspace}`, `pages/PageAdmin`, `routes/admin`, `static/robots.txt`
- `scripts/media-normalize.js`, `.github/workflows/deploy.yml`, `docs/ADMIN.md`

## Проверка
- `ai:sync` 65 модулей; `check` 0/0; `build` ок; `/admin` с `noindex`, `robots.txt` закрывает `/admin/`
- HEIC проверен локально: `probe.heic` → `probe.webp` (−74 %), ссылка в JSON переписана

## Следующий шаг
- Войти в `/admin/` реальным PAT и опубликовать тестовую правку профиля.
