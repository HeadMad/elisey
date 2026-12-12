/**
 * Стор темы интерфейса: светлая и тёмная, значение применяется на `<html data-theme>`.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';

const STORAGE_KEY = 'theme';
const THEMES = ['light', 'dark'];

export default function createThemeState() {
	const storage = createSafeStorage({ namespace: 'elisey', version: 1 });
	const stored = storage.read(STORAGE_KEY, 'light');

	let theme = $state(THEMES.includes(stored) ? stored : 'light');

	const apply = (value) => {
		if (typeof document === 'undefined') return;
		document.documentElement.setAttribute('data-theme', value);
	};

	apply(theme);

	return {
		get theme() {
			return theme;
		},
		get isDark() {
			return theme === 'dark';
		},
		set(value) {
			if (!THEMES.includes(value)) return;
			theme = value;
			storage.write(STORAGE_KEY, theme);
			apply(theme);
		},
		toggle() {
			this.set(theme === 'light' ? 'dark' : 'light');
		}
	};
}
