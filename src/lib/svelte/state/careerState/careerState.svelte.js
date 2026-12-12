/**
 * Стор карьеры: вехи игрока и история клубов с сортировкой и персистентностью.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';
import { CAREER_MILESTONES, CLUB_HISTORY } from '$lib/js/careerSeed/index.js';
import { createId } from '$lib/js/uniqueId/index.js';

const MILESTONE_KEY = 'career.milestones';
const CLUB_KEY = 'career.clubs';

export default function createCareerState() {
	const storage = createSafeStorage({ namespace: 'elisey', version: 1 });

	let milestones = $state(storage.read(MILESTONE_KEY, CAREER_MILESTONES));
	let clubs = $state(storage.read(CLUB_KEY, CLUB_HISTORY));
	let clubOrder = $state('desc');

	const orderedMilestones = $derived([...milestones].sort((a, b) => a.year - b.year));

	const orderedClubs = $derived(
		[...clubs].sort((a, b) => (clubOrder === 'desc' ? b.from - a.from : a.from - b.from))
	);

	return {
		get milestones() {
			return orderedMilestones;
		},
		get clubs() {
			return orderedClubs;
		},
		get clubOrder() {
			return clubOrder;
		},
		get totalSeasons() {
			return milestones.length;
		},
		/** Добавляет веху в конец списка и выдаёт следующий номер. */
		addMilestone({ title, summary, year }) {
			const code = String(milestones.length + 1).padStart(2, '0');
			const entry = {
				id: createId('career'),
				code,
				year: Number(year) || new Date().getFullYear(),
				title: String(title ?? '').trim(),
				summary: String(summary ?? '').trim()
			};
			milestones = [...milestones, entry];
			storage.write(MILESTONE_KEY, milestones);
			return entry;
		},
		removeMilestone(id) {
			milestones = milestones.filter((item) => item.id !== id);
			storage.write(MILESTONE_KEY, milestones);
		},
		toggleClubOrder() {
			clubOrder = clubOrder === 'desc' ? 'asc' : 'desc';
		}
	};
}
