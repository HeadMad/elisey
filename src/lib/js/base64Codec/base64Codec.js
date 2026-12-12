/**
 * Кодирование UTF-8 текста и бинарных данных в base64 для GitHub Contents и Blobs API.
 */
export function encodeText(text) {
	return encodeBytes(new TextEncoder().encode(text));
}

export function decodeText(base64) {
	const binary = atob(String(base64 ?? '').replace(/\s+/g, ''));
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
	return new TextDecoder().decode(bytes);
}

export function encodeBytes(bytes) {
	let binary = '';
	const chunk = 0x8000;
	for (let index = 0; index < bytes.length; index += chunk) {
		binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunk));
	}
	return btoa(binary);
}

/** Размер после декодирования, не читая данные целиком. */
export function base64Size(base64) {
	const clean = String(base64 ?? '').replace(/\s+/g, '');
	if (!clean) return 0;
	const padding = clean.endsWith('==') ? 2 : clean.endsWith('=') ? 1 : 0;
	return (clean.length * 3) / 4 - padding;
}
