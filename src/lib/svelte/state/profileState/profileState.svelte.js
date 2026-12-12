/**
 * Стор профиля игрока: антропометрия и амплуа с персистентностью в localStorage.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';
import { PLAYER_PROFILE } from '$lib/js/playerSeed/index.js';

const STORAGE_KEY = 'profile';

export default function createProfileState() {
	const storage = createSafeStorage({ namespace: 'elisey', version: 1 });
	const saved = storage.read(STORAGE_KEY, null);

	let profile = $state({ ...PLAYER_PROFILE, ...(saved ?? {}) });

	const initials = $derived(
		[profile.displayName?.split(' ')[0]?.[0], profile.displayName?.split(' ')[1]?.[0]]
			.filter(Boolean)
			.join('')
	);

	return {
		get profile() {
			return profile;
		},
		get initials() {
			return initials;
		},
		get isCustomized() {
			return Object.keys(PLAYER_PROFILE).some((key) => PLAYER_PROFILE[key] !== profile[key]);
		},
		/** Частичное обновление профиля с записью в localStorage. */
		update(patch) {
			profile = { ...profile, ...patch };
			storage.write(STORAGE_KEY, profile);
		},
		/** Сброс к исходным данным из `playerSeed`. */
		reset() {
			profile = { ...PLAYER_PROFILE };
			storage.remove(STORAGE_KEY);
		}
	};
}
