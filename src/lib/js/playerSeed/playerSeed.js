/**
 * Исходные данные профиля игрока: антропометрия, амплуа, контакты и обложка hero.
 */
export const PLAYER_PROFILE = {
	fullName: 'Малаев Елисей',
	displayName: 'Елисей Малаев',
	latinFirst: 'ELISEY',
	latinLast: 'MALAEV',
	position: 'Доигровщик',
	number: 11,
	height: 198,
	weight: 88,
	spike: 355,
	block: 338,
	city: 'Казань',
	born: 2001,
	club: 'Зенит-Казань',
	bio: 'Доигровщик с высоким съёмом и агрессивной подачей. Держит приём на планере, закрывает блоком диагональ и берёт на себя мячи в концовках партий.'
};

export const HERO_CALLOUT = {
	value: 214,
	label: 'очков в атаке',
	note: 'Плотная подача, быстрый замах и умение выбить блок в концовке партии.',
	caption: 'Суперлига, сезон 2025'
};

export const POSITION_OPTIONS = [
	'Доигровщик',
	'Диагональный',
	'Центральный блокирующий',
	'Связующий',
	'Либеро'
];

export const SOCIAL_LINKS = [
	{ id: 'social-tg', label: 'Telegram', handle: '@elisey.malaev', href: 'https://t.me/' },
	{ id: 'social-vk', label: 'VK', handle: 'elisey.malaev', href: 'https://vk.com/' },
	{ id: 'social-club', label: 'Клубный профиль', handle: 'zenit-kazan', href: 'https://www.zenit-kazan.com/' }
];
