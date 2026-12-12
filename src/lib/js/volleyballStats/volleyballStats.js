/**
 * Доменные расчёты по матчам: партии, победы, процент выигрыша и результативность.
 */
export function isPlayed(match) {
	return Boolean(match) && Array.isArray(match.sets) && match.sets.length > 0;
}

export function countSets(match) {
	if (!isPlayed(match)) return { won: 0, lost: 0 };
	return match.sets.reduce(
		(acc, pair) => {
			if (pair[0] > pair[1]) acc.won += 1;
			else acc.lost += 1;
			return acc;
		},
		{ won: 0, lost: 0 }
	);
}

export function matchScore(match) {
	const { won, lost } = countSets(match);
	return isPlayed(match) ? { won, lost } : null;
}

export function matchResult(match) {
	const score = matchScore(match);
	if (!score) return 'planned';
	return score.won > score.lost ? 'win' : 'loss';
}

export function summarizeMatches(matches = []) {
	const played = matches.filter(isPlayed);
	const totals = played.reduce(
		(acc, match) => {
			const { won, lost } = countSets(match);
			acc.setsWon += won;
			acc.setsLost += lost;
			if (won > lost) acc.wins += 1;
			else acc.losses += 1;
			return acc;
		},
		{ wins: 0, losses: 0, setsWon: 0, setsLost: 0 }
	);

	return {
		played: played.length,
		planned: matches.length - played.length,
		...totals,
		winRate: played.length ? totals.wins / played.length : 0,
		setRatio: totals.setsLost ? totals.setsWon / totals.setsLost : totals.setsWon
	};
}

/** Средняя результативность: очки / сыгранные матчи. */
export function pointsPerMatch(points, matches) {
	if (!Number.isFinite(points) || !Number.isFinite(matches) || matches <= 0) return 0;
	return points / matches;
}

/** Эффективность атаки в долях единицы: (очки − ошибки) / попытки. */
export function attackEfficiency(points, errors, attempts) {
	if (!Number.isFinite(attempts) || attempts <= 0) return 0;
	return (points - errors) / attempts;
}

/** Доля от максимума для шкал: 0..1. */
export function ratioOf(value, max) {
	if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
	return Math.min(1, Math.max(0, value / max));
}
