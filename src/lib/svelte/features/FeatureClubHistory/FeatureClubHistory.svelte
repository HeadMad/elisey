<!-- Таблица клубной истории с сортировкой по периоду и номером в команде -->
<script>
	import { formatPeriod, formatMeasure } from '$lib/js/formatMeasure/index.js';
	import { careerState } from '$lib/svelte/state/careerState/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';

	const columns = ['Клуб', 'Город', 'Период', 'Номер'];
</script>

<div class="history">
	<table class="history__table">
		<thead>
			<tr>
				{#each columns as column, index (column)}
					<th scope="col" class:history__cell--num={index === 3}>
						{#if column === 'Период'}
							<button type="button" class="history__sort" onclick={() => careerState.toggleClubOrder()}>
								{column}
								<span aria-hidden="true">{careerState.clubOrder === 'desc' ? '↓' : '↑'}</span>
								<span class="history__sr">
									{careerState.clubOrder === 'desc' ? 'По возрастанию' : 'По убыванию'}
								</span>
							</button>
						{:else}
							{column}
						{/if}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each careerState.clubs as club, index (club.id)}
				<tr class:history__row--muted={index === careerState.clubs.length - 1}>
					<th scope="row">{club.club}</th>
					<td>{club.city}</td>
					<td>{formatPeriod(club.from, club.to)}</td>
					<td class="history__cell--num">
						<UiBadge tone={club.to === null ? 'accent' : 'neutral'} uppercase={false}>
							{formatMeasure(club.number)}
						</UiBadge>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.history {
		width: 100%;
		overflow-x: auto;
	}

	.history__table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--fs-sm);
	}

	.history__table th,
	.history__table td {
		padding: var(--sp-3) var(--sp-2);
		text-align: left;
		font-weight: 400;
	}

	.history__table thead th {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-accent);
		border-bottom: 1px solid var(--c-line-strong);
	}

	.history__table tbody tr {
		border-bottom: 1px solid var(--c-line);
	}

	.history__table tbody th {
		font-weight: 600;
		color: var(--c-ink);
	}

	.history__table tbody td {
		color: var(--c-ink-soft);
		font-variant-numeric: tabular-nums;
	}

	.history__row--muted th,
	.history__row--muted td {
		color: var(--c-muted);
	}

	.history__cell--num {
		text-align: right;
	}

	.history__sort {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-2);
		border: none;
		background: transparent;
		font: inherit;
		color: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		cursor: pointer;
	}

	.history__sort:hover {
		color: var(--c-accent-strong);
	}

	.history__sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
