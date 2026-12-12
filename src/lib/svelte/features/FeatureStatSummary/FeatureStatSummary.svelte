<!-- Сводка сезона: очки в атаке, блок, эйсы, эффективность и процент побед -->
<script>
	import { formatMeasure, formatPercent, formatNumber } from '$lib/js/formatMeasure/index.js';
	import { attackEfficiency, pointsPerMatch, ratioOf } from '$lib/js/volleyballStats/index.js';
	import { scheduleState } from '$lib/svelte/state/scheduleState/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiProgressBar from '$lib/svelte/ui/UiProgressBar/index.js';
	import UiStatTile from '$lib/svelte/ui/UiStatTile/index.js';

	const aggregate = $derived(scheduleState.aggregate);
	const summary = $derived(scheduleState.summary);

	const efficiency = $derived(
		attackEfficiency(aggregate.attackPoints, aggregate.attackErrors, aggregate.attackAttempts)
	);
	const perMatch = $derived(pointsPerMatch(aggregate.attackPoints, aggregate.matches));
	const efficiencyScale = $derived(ratioOf(efficiency, 0.6));
</script>

<UiCard padding="sm" tone="alt">
	<div class="summary">
		<div class="summary__figures">
			<UiStatTile value={formatNumber(aggregate.attackPoints)} label="очков в атаке" tone="accent" />
			<UiStatTile value={formatNumber(aggregate.blockPoints)} label="блок" />
			<UiStatTile value={formatNumber(aggregate.acePoints)} label="эйсы" />
		</div>

		<div class="summary__details">
			<div class="summary__head">
				<UiBadge tone="neutral">{aggregate.label}</UiBadge>
				<h3 class="summary__title">Результативность</h3>
			</div>

			<p class="summary__text">
				{formatMeasure(perMatch, 'очка', 1)} за матч, эффективность атаки {formatPercent(efficiency)}.
				Сыграно {formatNumber(summary.played)} матчей из {formatNumber(
					summary.played + summary.planned
				)}, выиграно {formatNumber(summary.wins)}.
			</p>

			<UiProgressBar
				value={efficiencyScale}
				label="Эффективность атаки"
				caption={formatPercent(efficiency)}
			/>
			<UiProgressBar value={summary.winRate} label="Процент побед" caption={formatPercent(summary.winRate)} />
		</div>
	</div>
</UiCard>

<style>
	.summary {
		display: grid;
		grid-template-columns: minmax(0, 12rem) minmax(0, 1fr);
		gap: var(--sp-6);
		align-items: stretch;
	}

	.summary__figures {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--sp-2);
	}

	.summary__figures > :global(:first-child) {
		grid-column: 1 / -1;
		grid-row: span 2;
		display: flex;
		flex-direction: column-reverse;
		justify-content: space-between;
	}

	.summary__details {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		justify-content: center;
	}

	.summary__head {
		display: flex;
		align-items: center;
		gap: var(--sp-3);
	}

	.summary__title {
		font-family: var(--font-display);
		font-size: var(--fs-md);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.02em;
	}

	.summary__text {
		font-size: var(--fs-sm);
		color: var(--c-ink-soft);
		max-width: 42ch;
	}

	@media (max-width: 48rem) {
		.summary {
			grid-template-columns: 1fr;
		}
	}
</style>
