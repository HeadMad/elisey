/**
 * Namespaced JSON-хранилище поверх localStorage с безопасным фолбэком в память.
 */
const PROBE_KEY = '__elisey_probe__';

function resolveDriver() {
	try {
		if (typeof localStorage === 'undefined') return null;
		localStorage.setItem(PROBE_KEY, '1');
		localStorage.removeItem(PROBE_KEY);
		return localStorage;
	} catch {
		return null;
	}
}

/**
 * @param {{ namespace?: string, version?: number, driver?: Storage|null }} [options]
 */
export function createSafeStorage(options = {}) {
	const namespace = options.namespace ?? 'elisey';
	const version = options.version ?? 1;
	const driver = 'driver' in options ? options.driver : resolveDriver();
	const prefix = `${namespace}:v${version}:`;
	const memory = new Map();

	const keyOf = (key) => `${prefix}${key}`;

	return {
		/** Есть ли реальный Web Storage (false — работает in-memory фолбэк). */
		get available() {
			return Boolean(driver);
		},
		/** Полный ключ с namespace и версией схемы. */
		keyOf,
		read(key, fallback = null) {
			if (!driver) return memory.has(key) ? memory.get(key) : fallback;
			try {
				const raw = driver.getItem(keyOf(key));
				return raw === null ? fallback : JSON.parse(raw);
			} catch {
				return fallback;
			}
		},
		write(key, value) {
			if (!driver) {
				memory.set(key, value);
				return true;
			}
			try {
				driver.setItem(keyOf(key), JSON.stringify(value));
				return true;
			} catch {
				return false;
			}
		},
		remove(key) {
			memory.delete(key);
			if (!driver) return true;
			try {
				driver.removeItem(keyOf(key));
				return true;
			} catch {
				return false;
			}
		}
	};
}
