/**
 * Генератор коротких уникальных идентификаторов для сущностей профиля.
 */
let counter = 0;

const randomPart = () => {
	const cryptoApi = typeof crypto !== 'undefined' ? crypto : null;
	if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
		return cryptoApi.randomUUID().slice(0, 8);
	}
	if (cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
		const buffer = new Uint32Array(1);
		cryptoApi.getRandomValues(buffer);
		return buffer[0].toString(36).slice(0, 8);
	}
	return Math.random().toString(36).slice(2, 10);
};

/**
 * @param {string} [prefix]
 * @returns {string} например `career-3f9a1c2b`
 */
export function createId(prefix = 'id') {
	counter = (counter + 1) % 1_000;
	return `${prefix}-${randomPart()}${counter.toString(36)}`;
}
