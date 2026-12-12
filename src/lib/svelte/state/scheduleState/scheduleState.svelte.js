/**
 * Стор календаря: матчи по турнирам, отметки о результате и сводка сезона.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';
import { MATCH_SCHEDULE, SEASON_AGGREGATE } from '$lib/js/matchSeed/index.js';
import { summarizeMatches } from '$lib/js/volleyballStats/index.js';

const MATCH_KEY = 'schedule.matches';

export default function createScheduleState() {
	const storage = createSafeStorage({ namespace: 'elisey', version: 1 });

	let matches = $state(storage.read(MATCH_KEY, MATCH_SCHEDULE));

	const summary = $derived(summarizeMatches(matches));

	const tournaments = $derived.by(() => {
		const map = new Map();
		for (const match of matches) {
			if (!map.has(match.tournament)) map.set(match.tournament, []);
			map.get(match.tournament).push(match);
		}
		return [...map.entries()].map(([title, items]) => ({
			title,
			matches: [...items].sort((a, b) => a.date.localeCompare(b.date))
		}));
	});

	return {
		get matches() {
			return matches;
		},
		get tournaments() {
			return tournaments;
		},
		get summary() {
			return summary;
		},
		get aggregate() {
			return SEASON_AGGREGATE;
		},
		/** Записывает счёт по партиям; пустой массив возвращает матч в статус «ожидается». */
		setScore(id, sets) {
			matches = matches.map((match) => (match.id === id ? { ...match, sets } : match));
			storage.write(MATCH_KEY, matches);
		},
		/** Быстрая отметка победы 3:0 для демонстрации пересчёта сводки. */
		markWin(id) {
			this.setScore(id, [
				[25, 20],
				[25, 22],
				[25, 18]
			]);
		},
		resetMatch(id) {
			this.setScore(id, []);
		},
		resetAll() {
			matches = MATCH_SCHEDULE.map((match) => ({ ...match }));
			storage.remove(MATCH_KEY);
		}
	};
}
