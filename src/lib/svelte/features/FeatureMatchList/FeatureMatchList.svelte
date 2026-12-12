<!-- Календарь матчей по турнирам: счёт по партиям, результат и быстрые отметки -->
<script>
	import { formatDateLabel, formatScoreLine } from '$lib/js/formatMeasure/index.js';
	import { matchResult, matchScore } from '$lib/js/volleyballStats/index.js';
	import { scheduleState } from '$lib/svelte/state/scheduleState/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';

	const toneOf = { win: 'ok', loss: 'accent', planned: 'idle' };
	const labelOf = { win: 'Победа', loss: 'Поражение', planned: 'Ожидается' };
</script>

<div class="schedule">
	{#each scheduleState.tournaments as group (group.title)}
		<section class="schedule__group">
			<h3 class="schedule__group-title">{group.title}</h3>

			<ul class="schedule__list">
				{#each group.matches as match (match.id)}
					{@const score = matchScore(match)}
					{@const result = matchResult(match)}
					<li class="schedule__row" class:schedule__row--done={result !== 'planned'}>
						<div class="schedule__when">
							<span class="schedule__date">{formatDateLabel(match.date)}</span>
							<span class="schedule__time">{match.time}</span>
						</div>

						<div class="schedule__teams">
							<span class="schedule__opponent">{match.opponent}</span>
							<span class="schedule__city">{match.city}</span>
						</div>

						<span class="schedule__score">
							{#if score}
								<strong>{score.won}:{score.lost}</strong>
							{:else}
								<strong>—</strong>
							{/if}
						</span>

						<span class="schedule__sets">{formatScoreLine(match.sets)}</span>

						<UiBadge tone={toneOf[result]}>{labelOf[result]}</UiBadge>

						<div class="schedule__actions">
							{#if result === 'planned'}
								<UiButton variant="quiet" size="sm" onclick={() => scheduleState.markWin(match.id)}>
									3:0
								</UiButton>
							{:else}
								<UiButton variant="danger" size="sm" onclick={() => scheduleState.resetMatch(match.id)}>
									Сброс
								</UiButton>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style>
	.schedule {
		display: flex;
		flex-direction: column;
		gap: var(--sp-6);
	}

	.schedule__group {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.schedule__group-title {
		font-size: var(--fs-micro);
		font-weight: 700;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-ink);
	}

	.schedule__list {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
	}

	.schedule__row {
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr) 2.5rem minmax(0, 1.4fr) auto auto;
		align-items: center;
		gap: var(--sp-3);
		padding: var(--sp-3) var(--sp-4);
		border-radius: var(--r-sm);
		background: var(--c-surface-alt);
		font-size: var(--fs-sm);
	}

	.schedule__row--done {
		background: color-mix(in srgb, var(--c-surface-alt) 60%, var(--c-surface));
	}

	.schedule__when {
		display: flex;
		flex-direction: column;
		line-height: 1.3;
	}

	.schedule__date {
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}

	.schedule__time,
	.schedule__city {
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}

	.schedule__teams {
		display: flex;
		flex-direction: column;
		line-height: 1.3;
		min-width: 0;
	}

	.schedule__opponent {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.schedule__score {
		font-variant-numeric: tabular-nums;
		text-align: center;
	}

	.schedule__sets {
		font-size: var(--fs-xs);
		color: var(--c-muted);
		font-variant-numeric: tabular-nums;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.schedule__actions {
		display: flex;
		justify-content: flex-end;
	}

	@media (max-width: 46rem) {
		.schedule__row {
			grid-template-columns: 4rem minmax(0, 1fr) 2rem auto;
		}

		.schedule__sets {
			display: none;
		}
	}
</style>
