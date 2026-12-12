/**
 * Реестр JSON-файлов данных и путей медиа, которые редактирует админка.
 */
export const REPOSITORY = { owner: 'HeadMad', repo: 'elisey', branch: 'main' };

export const MEDIA_DIR = 'static/media';
export const MEDIA_PUBLIC_PREFIX = '/media';

export const DATA_FILES = [
	{
		key: 'profile',
		path: 'src/lib/data/profile.json',
		title: 'Профиль',
		hint: 'player — карточка игрока, hero — плашка на первом экране, socials — ссылки.'
	},
	{
		key: 'career',
		path: 'src/lib/data/career.json',
		title: 'Карьера',
		hint: 'milestones — вехи по годам, clubs — история клубов.'
	},
	{
		key: 'schedule',
		path: 'src/lib/data/schedule.json',
		title: 'Календарь',
		hint: 'matches — матчи с парами партий, aggregate — сводка сезона.'
	},
	{
		key: 'media',
		path: 'src/lib/data/media.json',
		title: 'Медиа',
		hint: 'news — новости, gallery — кадры со ссылками на файлы из static/media.'
	}
];

export function dataFileByKey(key) {
	return DATA_FILES.find((file) => file.key === key) ?? null;
}

export function dataFilePath(key) {
	return dataFileByKey(key)?.path ?? '';
}
