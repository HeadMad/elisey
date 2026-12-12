/**
 * Правки каталога галереи внутри media.json: добавление, удаление и поиск осиротевших файлов.
 */
import { parseJson, formatJson } from '$lib/js/jsonText/index.js';

function toObject(text) {
	const parsed = parseJson(text);
	if (!parsed.ok || !parsed.value || typeof parsed.value !== 'object') return null;
	return parsed.value;
}

/** Возвращает новый текст media.json с добавленным кадром в конец галереи. */
export function appendToGallery(text, item) {
	const data = toObject(text) ?? { news: [], gallery: [] };
	const gallery = Array.isArray(data.gallery) ? data.gallery : [];
	return formatJson({ ...data, gallery: [...gallery, item] });
}

/** Удаляет кадр и сообщает, ссылается ли на файл кто-то ещё. */
export function removeFromGallery(text, id) {
	const data = toObject(text);
	if (!data || !Array.isArray(data.gallery)) return { text, removedSrc: '', stillUsed: true };
	const target = data.gallery.find((entry) => entry.id === id) ?? null;
	const gallery = data.gallery.filter((entry) => entry.id !== id);
	const removedSrc = target?.src ?? '';
	const stillUsed = removedSrc ? gallery.some((entry) => entry.src === removedSrc) : true;
	return { text: formatJson({ ...data, gallery }), removedSrc, stillUsed };
}

export function galleryOf(text) {
	const data = toObject(text);
	return Array.isArray(data?.gallery) ? data.gallery : [];
}

/** Пути файлов, на которые ссылается каталог: `/media/a.webp` → `static/media/a.webp`. */
export function referencedPaths(text, prefix = '/media') {
	const data = toObject(text);
	const list = Array.isArray(data?.gallery) ? data.gallery : [];
	return list
		.map((entry) => String(entry.src ?? ''))
		.filter((src) => src.startsWith(`${prefix}/`))
		.map((src) => `static${src}`);
}
