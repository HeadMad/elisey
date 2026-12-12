/**
 * Календарь сезона и агрегированная статистика игрока по турнирам.
 */
export const MATCH_SCHEDULE = [
	{
		id: 'match-cup-1',
		tournament: 'Кубок страны',
		date: '2025-09-21',
		time: '16:30',
		opponent: 'Нижний Новгород',
		city: 'Казань',
		sets: [
			[25, 23],
			[23, 25],
			[25, 19],
			[25, 21]
		]
	},
	{
		id: 'match-cup-2',
		tournament: 'Кубок страны',
		date: '2025-09-24',
		time: '19:00',
		opponent: 'Москва',
		city: 'Казань',
		sets: [
			[25, 19],
			[25, 19],
			[25, 15]
		]
	},
	{
		id: 'match-cup-3',
		tournament: 'Кубок страны',
		date: '2025-09-27',
		time: '18:00',
		opponent: 'Тула',
		city: 'Тула',
		sets: [
			[21, 25],
			[25, 22],
			[22, 25],
			[25, 17],
			[13, 15]
		]
	},
	{
		id: 'match-league-1',
		tournament: 'Суперлига',
		date: '2025-10-03',
		time: '18:30',
		opponent: 'Уфа',
		city: 'Казань',
		sets: []
	},
	{
		id: 'match-league-2',
		tournament: 'Суперлига',
		date: '2025-10-07',
		time: '19:00',
		opponent: 'Санкт-Петербург',
		city: 'Санкт-Петербург',
		sets: []
	},
	{
		id: 'match-league-3',
		tournament: 'Суперлига',
		date: '2025-10-12',
		time: '17:00',
		opponent: 'Новосибирск',
		city: 'Казань',
		sets: []
	}
];

export const SEASON_AGGREGATE = {
	label: 'Суперлига 2025',
	attackPoints: 214,
	attackErrors: 63,
	attackAttempts: 412,
	blockPoints: 41,
	acePoints: 29,
	bestMatchPoints: 24,
	matches: 18
};
