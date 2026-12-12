/**
 * Минимальная обёртка над document.cookie как резервное хранилище, если localStorage недоступен.
 */
const DEFAULT_DAYS = 30;

export function readCookie(name) {
	if (typeof document === 'undefined') return '';
	const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
	return match ? decodeURIComponent(match[1]) : '';
}

/**
 * @param {string} name
 * @param {string} value
 * @param {{ days?: number, sameSite?: string }} [options]
 */
export function writeCookie(name, value, options = {}) {
	if (typeof document === 'undefined') return false;
	const days = options.days ?? DEFAULT_DAYS;
	const expires = new Date(Date.now() + days * 86_400_000).toUTCString();
	const secure = location.protocol === 'https:' ? '; Secure' : '';
	document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Expires=${expires}; SameSite=${options.sameSite ?? 'Strict'}${secure}`;
	return true;
}

export function removeCookie(name) {
	if (typeof document === 'undefined') return false;
	document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict`;
	return true;
}
