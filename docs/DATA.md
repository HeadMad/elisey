# Данные

## Модель

Бэкенда нет. Источник истины — JSON-файлы в `src/lib/data/`, которые импортируются на этапе
сборки и попадают в пререндеренный HTML. Правка JSON = правка контента сайта.

```
src/lib/data/profile.json   →  js/playerSeed   →  state/profileState   →  ui/… → widgets/…
src/lib/data/career.json    →  js/careerSeed   →  state/careerState
src/lib/data/schedule.json  →  js/matchSeed    →  state/scheduleState
src/lib/data/media.json     →  js/mediaSeed    →  state/mediaState
```

Модули `js` ничего не решают: они реэкспортируют поля JSON под прежними именами
(`PLAYER_PROFILE`, `CAREER_MILESTONES`, `MATCH_SCHEDULE`, `GALLERY_ITEMS`), поэтому слои выше
о формате файлов не знают. Изменение структуры JSON требует правки только соответствующего
`*Seed`-модуля и его схемы.

Админка (`/admin/`) редактирует эти же файлы через GitHub API и коммитит их в `main`; см.
`docs/ADMIN.md`.

В браузере стор по-прежнему хранит пользовательские правки (профиль, счёт матчей, лайки) — это
локальный слой поверх данных из репозитория.

| Сущность  | Источник JSON               | Ключ хранилища       | Поля                                                       |
| --------- | --------------------------- | -------------------- | ---------------------------------------------------------- |
| Профиль   | `data/profile.json#player`  | `profile`            | displayName, position, number, height, weight, spike, block, city, bio, photo |
| Вехи      | `data/career.json#milestones` | `career.milestones` | id, code, year, title, summary                            |
| Клубы     | `data/career.json#clubs`    | `career.clubs`       | id, club, city, from, to \| null, number                    |
| Матчи     | `data/schedule.json#matches` | `schedule.matches`  | id, tournament, date, time, opponent, city, sets[][]        |
| Галерея   | `data/media.json#gallery`   | `media.gallery`      | id, caption, tone, duration, likes, src, type, poster        |
| Лайки     | —                           | `media.liked`        | string[] id кадров                                          |
| Тема      | —                           | `theme`              | `light` \| `dark`                                           |
| Сессия админки | —                      | `admin.session` (namespace `elisey-admin`) | token, owner, repo, branch, user      |

Новости (`data/media.json#news`) и агрегаты сезона (`data/schedule.json#aggregate`) только для
чтения — не персистятся.

Поле `photo` в профиле и `src` в кадре галереи — путь вида `/media/file.webp`. Пустая строка
означает заглушку (силуэт или тонированный прямоугольник).

Кадр галереи после нормализации в CI получает поля `type` (`image` \| `video`), `poster` (путь к
постеру WebP) и `duration` (`0:42`). `type: "video"` переключает плитку на `<video>`; для картинок
`poster` пустой, `duration` используется как бейдж на плитке.

## Схема хранения и версия

- Namespace: `elisey`. Версия схемы: **1**. Полный ключ: `elisey:v1:<key>`.
- Версия задаётся в `createSafeStorage({ namespace: 'elisey', version })` внутри стора.
- В `localStorage` лежит JSON; битый JSON не роняет приложение — `safeStorage.read` вернёт `fallback`.
- Нет Web Storage (приватный режим, SSR) — стор работает на in-memory фолбэке.

## Миграции

При изменении формы данных:

1. Поднять `version` в затронутом сторе до `2` — старые ключи `elisey:v1:*` перестают читаться,
   приложение стартует с сида.
2. Если перенос данных обязателен, добавить в стор одноразовую функцию миграции: прочитать
   `elisey:v1:<key>`, привести к новой форме, записать в `elisey:v2:<key>`, удалить старое.
3. Зафиксировать изменение здесь, в таблице и в разделе «Схема хранения».

## Инварианты

- `sets` — массив пар `[наши, соперник]`. Пустой массив = матч ещё не сыгран.
- `to === null` в клубе = текущий клуб.
- `likes` не может стать отрицательным: `mediaState.toggleLike` меняет счётчик вместе с `media.liked`.
