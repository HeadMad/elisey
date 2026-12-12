/**
 * Классификация загружаемых файлов: тип, расширение, HEIC и видео-признаки, лимиты и имя.
 */
export const HEIC_EXTENSIONS = ['heic', 'heif'];
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif', 'svg'];
export const VIDEO_EXTENSIONS = ['mp4', 'webm', 'mov', 'm4v'];
/** Пережимаем в CI: .mov/.m4v от телефона почти всегда HEVC и в браузере не играют. */
export const TRANSCODE_EXTENSIONS = ['mov', 'm4v'];

export const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
/** Обратная совместимость: предел картинки. */
export const MAX_UPLOAD_BYTES = MAX_IMAGE_BYTES;

export function extensionOf(name) {
	const match = /\.([a-z0-9]+)$/i.exec(String(name ?? ''));
	return match ? match[1].toLowerCase() : '';
}

export function baseNameOf(name) {
	return String(name ?? '').replace(/\.[^.]+$/, '');
}

export function mediaKind(name) {
	const extension = extensionOf(name);
	if (IMAGE_EXTENSIONS.includes(extension) || HEIC_EXTENSIONS.includes(extension)) return 'image';
	if (VIDEO_EXTENSIONS.includes(extension)) return 'video';
	return 'unknown';
}

export function isHeic(name) {
	return HEIC_EXTENSIONS.includes(extensionOf(name));
}

export function isVideo(name) {
	return VIDEO_EXTENSIONS.includes(extensionOf(name));
}

/** Видео, которое CI обязан перекодировать в H.264 MP4. */
export function needsTranscode(name) {
	return TRANSCODE_EXTENSIONS.includes(extensionOf(name));
}

/** GIF и SVG не пережимаем: анимация и вектор ломаются при конвертации. */
export function isConvertible(name) {
	const extension = extensionOf(name);
	return ['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(extension);
}

export function slugify(name) {
	return String(name ?? '')
		.toLowerCase()
		.replace(/\.[^.]+$/, '')
		.replace(/[а-яё]/g, (char) =>
			({ а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' })[char] ?? ''
		)
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 48);
}

/** Имя файла в статике: `slam-9f21a3.heic`. Расширение сохраняется до нормализации в CI. */
export function mediaFileName(originalName, token) {
	const base = slugify(originalName) || 'media';
	const extension = extensionOf(originalName) || 'bin';
	return `${base}-${token}.${extension}`;
}

export function humanSize(bytes) {
	if (!Number.isFinite(bytes) || bytes <= 0) return '0 Б';
	const units = ['Б', 'КБ', 'МБ', 'ГБ'];
	const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
	const value = bytes / 1024 ** index;
	return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[index]}`;
}

/** Предел для конкретного файла: видео тяжелее, но и режется сильнее при транскодинге. */
export function limitFor(name) {
	return mediaKind(name) === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
}

/** Причина отказа или пустая строка, если файл принимается. */
export function uploadProblem(file) {
	if (!file) return 'Файл не выбран.';
	const kind = mediaKind(file.name);
	if (kind === 'unknown') return `Формат .${extensionOf(file.name) || '?'} не поддерживается.`;
	const limit = limitFor(file.name);
	if (file.size > limit) return `Файл больше ${humanSize(limit)} (${kind === 'video' ? 'видео' : 'изображение'}).`;
	return '';
}
