# Данные

## Модель

Бэкенда нет. Источник истины — сиды из `src/lib/js/*Seed`, поверх которых стор читает
пользовательские правки из `localStorage`. Первое чтение с пустым хранилищем даёт ровно то,
что описано в сиде.

| Сущность  | Сид                         | Ключ хранилища       | Поля                                                       |
| --------- | --------------------------- | -------------------- | ---------------------------------------------------------- |
| Профиль   | `playerSeed/PLAYER_PROFILE` | `profile`            | displayName, position, number, height, weight, spike, block, city, bio |
| Вехи      | `careerSeed/CAREER_MILESTONES` | `career.milestones` | id, code, year, title, summary                            |
| Клубы     | `careerSeed/CLUB_HISTORY`   | `career.clubs`       | id, club, city, from, to \| null, number                    |
| Матчи     | `matchSeed/MATCH_SCHEDULE`  | `schedule.matches`   | id, tournament, date, time, opponent, city, sets[][]        |
| Галерея   | `mediaSeed/GALLERY_ITEMS`   | `media.gallery`      | id, caption, tone, duration, likes                          |
| Лайки     | —                           | `media.liked`        | string[] id кадров                                          |
| Тема      | —                           | `theme`              | `light` \| `dark`                                           |

Новости (`NEWS_FEED`) и агрегаты сезона (`SEASON_AGGREGATE`) только для чтения — не персистятся.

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
