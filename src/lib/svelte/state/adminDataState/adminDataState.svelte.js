/**
 * Черновики JSON-файлов данных: загрузка из репозитория, правка, откат и список изменений.
 */
import { DATA_FILES } from '$lib/js/adminFiles/index.js';
import { normalizeJson, parseJson, summarize, isEqualText } from '$lib/js/jsonText/index.js';

function blankRecord(meta) {
	return { key: meta.key, path: meta.path, title: meta.title, hint: meta.hint, text: '', original: '', sha: null, loaded: false, error: '' };
}

export default function createAdminDataState() {
	let records = $state(Object.fromEntries(DATA_FILES.map((meta) => [meta.key, blankRecord(meta)])));
	let status = $state('idle');
	let error = $state('');
	let loadedAt = $state('');

	const dirtyKeys = $derived(
		Object.values(records)
			.filter((record) => record.loaded && !isEqualText(record.text, record.original))
			.map((record) => record.key)
	);

	const invalidKeys = $derived(
		Object.values(records)
			.filter((record) => record.loaded && !parseJson(record.text).ok)
			.map((record) => record.key)
	);

	return {
		get records() {
			return records;
		},
		get status() {
			return status;
		},
		get error() {
			return error;
		},
		get loadedAt() {
			return loadedAt;
		},
		get dirtyKeys() {
			return dirtyKeys;
		},
		get invalidKeys() {
			return invalidKeys;
		},
		get hasChanges() {
			return dirtyKeys.length > 0;
		},
		record(key) {
			return records[key] ?? null;
		},
		text(key) {
			return records[key]?.text ?? '';
		},
		isDirty(key) {
			return dirtyKeys.includes(key);
		},
		/** Читает все файлы из репозитория; sha сохраняется для последующей записи. */
		async load(client) {
			if (!client) return false;
			status = 'loading';
			error = '';
			try {
				const results = await Promise.all(
					DATA_FILES.map(async (meta) => {
						try {
							const file = await client.readFile(meta.path);
							return { meta, file, failure: '' };
						} catch (cause) {
							return { meta, file: null, failure: cause instanceof Error ? cause.message : 'ошибка чтения' };
						}
					})
				);

				const failures = [];
				for (const item of results) {
					if (item.failure) {
						failures.push(`${item.meta.title}: ${item.failure}`);
						continue;
					}
					const text = item.file?.text ?? '';
					records[item.meta.key] = {
						...blankRecord(item.meta),
						text,
						original: text,
						sha: item.file?.sha ?? null,
						loaded: true
					};
				}

				status = failures.length ? 'partial' : 'ready';
				error = failures.join(' · ');
				loadedAt = new Date().toISOString();
				return failures.length === 0;
			} catch (cause) {
				status = 'error';
				error = cause instanceof Error ? cause.message : 'Не удалось прочитать файлы.';
				return false;
			}
		},
		setText(key, text) {
			const record = records[key];
			if (!record) return;
			record.text = String(text ?? '');
			record.error = '';
		},
		/** Переформатирует JSON либо пишет ошибку в запись. */
		format(key) {
			const record = records[key];
			if (!record) return false;
			const result = normalizeJson(record.text);
			if (!result.ok) {
				record.error = result.line ? `${result.error} (строка ${result.line})` : result.error;
				return false;
			}
			record.text = result.text;
			record.error = '';
			return true;
		},
		revert(key) {
			const record = records[key];
			if (!record) return;
			record.text = record.original;
			record.error = '';
		},
		revertAll() {
			for (const record of Object.values(records)) {
				record.text = record.original;
				record.error = '';
			}
		},
		/** Приводит изменённые файлы к списку для commitFiles. */
		pendingFiles() {
			return dirtyKeys
				.filter((key) => parseJson(records[key].text).ok)
				.map((key) => ({ path: records[key].path, text: normalizeJson(records[key].text).text }));
		},
		summary(key) {
			const record = records[key];
			if (!record) return '';
			const parsed = parseJson(record.text);
			return parsed.ok ? summarize(parsed.value) : 'невалидный JSON';
		},
		markSaved(commit) {
			for (const record of Object.values(records)) {
				record.original = record.text;
				record.sha = commit?.sha ?? record.sha;
			}
			status = 'ready';
		}
	};
}
