/**
 * Склейка base path SvelteKit с путём статики, чтобы ассеты работали и на домене, и на подпути.
 */
export function assetUrl(base, src) {
	if (!src) return '';
	if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;
	const cleanBase = (base ?? '').replace(/\/$/, '');
	return `${cleanBase}/${String(src).replace(/^\//, '')}`;
}
