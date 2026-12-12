/**
 * Очередь загрузок админки: проверка файлов, имя в static/media и чтение в base64.
 */
import { createId } from '$lib/js/uniqueId/index.js';
import { MEDIA_DIR, MEDIA_PUBLIC_PREFIX } from '$lib/js/adminFiles/index.js';
import {
	mediaFileName,
	mediaKind,
	uploadProblem,
	isHeic,
	humanSize,
	extensionOf
} from '$lib/js/mediaKind/index.js';

function toBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const result = String(reader.result ?? '');
			resolve(result.slice(result.indexOf(',') + 1));
		};
		reader.onerror = () => reject(new Error('Не удалось прочитать файл.'));
		reader.readAsDataURL(file);
	});
}

export default function createAdminMediaState() {
	let queue = $state([]);
	let deletePaths = $state([]);

	const totalBytes = $derived(queue.reduce((sum, item) => sum + (item.size ?? 0), 0));
	const readyCount = $derived(queue.filter((item) => item.status === 'ready').length);
	const failedCount = $derived(queue.filter((item) => item.status === 'error').length);
	const isBusy = $derived(queue.some((item) => item.status === 'reading'));

	return {
		get queue() {
			return queue;
		},
		get totalBytes() {
			return totalBytes;
		},
		get readyCount() {
			return readyCount;
		},
		get failedCount() {
			return failedCount;
		},
		get isBusy() {
			return isBusy;
		},
		get hasReady() {
			return readyCount > 0;
		},
		get deletePaths() {
			return deletePaths;
		},
		/** Файл, на который больше никто не ссылается: удалим в том же коммите. */
		markDelete(path) {
			if (path && !deletePaths.includes(path)) deletePaths = [...deletePaths, path];
		},
		clearDeletes() {
			deletePaths = [];
		},
		/** Кладёт файлы в очередь: сразу отсекает неподдерживаемые и слишком большие. */
		add(files) {
			const list = Array.from(files ?? []);
			const accepted = [];
			for (const file of list) {
				const problem = uploadProblem(file);
				const token = createId('m').replace('m-', '').slice(0, 6);
				const name = mediaFileName(file.name, token);
				const item = {
					id: createId('upload'),
					originalName: file.name,
					name,
					path: `${MEDIA_DIR}/${name}`,
					src: `${MEDIA_PUBLIC_PREFIX}/${name}`,
					kind: mediaKind(file.name),
					isHeic: isHeic(file.name),
					size: file.size,
					sizeLabel: humanSize(file.size),
					status: problem ? 'error' : 'queued',
					error: problem,
					base64: '',
					caption: file.name.replace(/\.[^.]+$/, ''),
					file
				};
				queue = [...queue, item];
				if (!problem) accepted.push(item.id);
			}
			return accepted;
		},
		/** Читает принятые файлы в base64 — это шаг перед коммитом. */
		async prepare() {
			const pending = queue.filter((item) => item.status === 'queued');
			for (const item of pending) {
				item.status = 'reading';
				try {
					item.base64 = await toBase64(item.file);
					item.status = 'ready';
				} catch (cause) {
					item.status = 'error';
					item.error = cause instanceof Error ? cause.message : 'Ошибка чтения.';
				}
			}
			return readyCount;
		},
		/** Файлы для commitFiles: путь в static/media и base64-содержимое. */
		readyFiles() {
			return queue
				.filter((item) => item.status === 'ready' && item.base64)
				.map((item) => ({ path: item.path, base64: item.base64, name: item.name, src: item.src, kind: item.kind, isHeic: item.isHeic, caption: item.caption, size: item.size }));
		},
		setCaption(id, caption) {
			const item = queue.find((entry) => entry.id === id);
			if (item) item.caption = caption;
		},
		remove(id) {
			queue = queue.filter((item) => item.id !== id);
		},
		clear() {
			queue = [];
		},
		/** Убирает из очереди только успешно закоммиченные файлы. */
		dropUploaded(ids) {
			queue = queue.filter((item) => !ids.includes(item.id));
		},
		markAttached(ids) {
			for (const item of queue) if (ids.includes(item.id)) item.attached = true;
		},
		extensionLabel(item) {
			return extensionOf(item?.name) || '—';
		}
	};
}
