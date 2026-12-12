# AI State

## Сделано (последняя задача)
- Видео в админке: `.mov/.m4v/.mp4/.webm`, лимит 50 МБ (фото 25 МБ), предупреждение о перекодировании.
- `scripts/media-normalize.js`: HEIC → WebP и MOV/M4V → H.264 MP4 (≤1280 px, CRF 26, AAC 128k,
  faststart) + постер WebP + длительность; в JSON правятся `src`, `type`, `poster`, `duration`.
- `UiMediaTile` играет видео по кнопке (`muted loop playsinline`, постер); плитка стала `div role=button`.
- Грабли: правки модулей терялись при параллельных `git checkout`/записях — делать через `file_write`
  и проверять `node -e import(...)`.
- Грабли: скрипт переформатировал JSON без медиа-ссылок (guard по `"/media/"`); `transcodeVideo`
  не была async, а постер не ожидался.

## Изменённые файлы
- `scripts/media-normalize.js`, `.github/workflows/deploy.yml` (ffmpeg в apt)
- `src/lib/js/mediaKind/*`, `src/lib/js/mediaSeed/mediaSeed.schema.json`, `src/lib/data/media.json`
- `ui/UiMediaTile/*`, `features/{FeatureGalleryGrid,FeatureMediaLibrary,FeatureMediaUploader,FeatureAdminPublish}`
- `docs/{ADMIN,DATA,DEPLOY}.md`, `README.md`

## Проверка
- `ai:sync` 65 модулей; `check` 0/0; `build` ок
- Локально: `probe.heic → probe.webp` (−74 %); `probe.mov` 1080p → `probe.mp4` 1280x720 h264 (−39 %),
  постер 1280x720 WebP, `duration: 0:03`; менялся только `media.json`; пробы удалены

## Следующий шаг
- Загрузить реальное видео с телефона через `/admin/` и проверить воспроизведение на мобильном.
