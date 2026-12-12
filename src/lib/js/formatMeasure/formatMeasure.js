/**
 * Приведение чисел, дат и счётов к строкам интерфейса в локали ru-RU.
 */
const LOCALE = 'ru-RU';

export function formatNumber(value, digits = 0) {
	if (!Number.isFinite(value)) return '—';
	return new Intl.NumberFormat(LOCALE, {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(value);
}

export function formatPercent(ratio, digits = 1) {
	if (!Number.isFinite(ratio)) return '—';
	return `${formatNumber(ratio * 100, digits)} %`;
}

/** `formatMeasure(198, 'см')` → `198 см` */
export function formatMeasure(value, unit = '', digits = 0) {
	if (!Number.isFinite(value)) return '—';
	const text = formatNumber(value, digits);
	return unit ? `${text} ${unit}` : text;
}

/** `formatPeriod(2021, 2024)` → `2021 — 2024`; `formatPeriod(2024, null)` → `2024 — н.в.` */
export function formatPeriod(from, to) {
	if (!from) return '—';
	return `${from} — ${to ? to : 'н.в.'}`;
}

/** `formatDateLabel('2025-09-21')` → `21/09` */
export function formatDateLabel(isoDate) {
	if (typeof isoDate !== 'string') return '—';
	const [, month, day] = isoDate.split('-');
	if (!month || !day) return isoDate;
	return `${day}/${month}`;
}

/** `formatSetScore([25, 21])` → `25:21` */
export function formatSetScore(pair) {
	if (!Array.isArray(pair) || pair.length < 2) return '—';
	return `${pair[0]}:${pair[1]}`;
}

/** `formatScoreLine([[25,23],[20,25]])` → `25:23 · 20:25` */
export function formatScoreLine(sets) {
	if (!Array.isArray(sets) || sets.length === 0) return '—';
	return sets.map(formatSetScore).join(' · ');
}
