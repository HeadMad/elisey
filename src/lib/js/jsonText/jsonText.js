/**
 * Разбор и форматирование JSON-файлов данных с указанием строки ошибки.
 */
export function parseJson(text) {
	const raw = String(text ?? '');
	try {
		return { ok: true, value: JSON.parse(raw), error: '', line: 0 };
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		const position = /position (\d+)/.exec(message);
		const line = position ? raw.slice(0, Number(position[1])).split('\n').length : 0;
		return { ok: false, value: null, error: message, line };
	}
}

export function formatJson(value) {
	return `${JSON.stringify(value, null, 2)}\n`;
}

/** Приводит текст к виду «один объект, 2 пробела отступа» или объясняет, почему нельзя. */
export function normalizeJson(text) {
	const parsed = parseJson(text);
	if (!parsed.ok) return { ok: false, text: String(text ?? ''), error: parsed.error, line: parsed.line };
	return { ok: true, text: formatJson(parsed.value), error: '', line: 0 };
}

/** Короткая сводка «3 ключа, 12 записей» для шапки редактора. */
export function summarize(value) {
	if (Array.isArray(value)) return `${value.length} записей`;
	if (value && typeof value === 'object') return `${Object.keys(value).length} ключей`;
	return 'скаляр';
}

export function isEqualText(left, right) {
	return String(left ?? '').trim() === String(right ?? '').trim();
}
