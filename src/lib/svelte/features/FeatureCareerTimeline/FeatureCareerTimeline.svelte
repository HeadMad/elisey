<!-- Лента вех карьеры: раскрытие описания, добавление и удаление записей -->
<script>
	import { careerState } from '$lib/svelte/state/careerState/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiModal from '$lib/svelte/ui/UiModal/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';

	let expandedId = $state(careerState.milestones[0]?.id ?? null);
	let isOpen = $state(false);
	let draftTitle = $state('');
	let draftYear = $state(String(new Date().getFullYear()));
	let draftSummary = $state('');
	let error = $state('');

	const isValid = $derived(draftTitle.trim().length > 2 && Number(draftYear) >= 1990);

	function toggle(id) {
		expandedId = expandedId === id ? null : id;
	}

	function openForm() {
		isOpen = true;
		error = '';
	}

	function submit() {
		if (!isValid) {
			error = 'Укажите название вехи и год не раньше 1990.';
			return;
		}
		const created = careerState.addMilestone({
			title: draftTitle,
			summary: draftSummary,
			year: draftYear
		});
		expandedId = created.id;
		draftTitle = '';
		draftSummary = '';
		draftYear = String(new Date().getFullYear());
		isOpen = false;
	}
</script>

<div class="timeline">
	<ul class="timeline__list">
		{#each careerState.milestones as milestone (milestone.id)}
			<li class="timeline__item" class:timeline__item--open={expandedId === milestone.id}>
				<button
					type="button"
					class="timeline__trigger"
					aria-expanded={expandedId === milestone.id}
					onclick={() => toggle(milestone.id)}
				>
					<span class="timeline__code">{milestone.code}</span>
					<span class="timeline__title">{milestone.title}</span>
					<span class="timeline__year">{milestone.year}</span>
				</button>

				{#if expandedId === milestone.id}
					<div class="timeline__body">
						<p class="timeline__summary">{milestone.summary}</p>
						<UiButton variant="danger" size="sm" onclick={() => careerState.removeMilestone(milestone.id)}>
							Удалить веху
						</UiButton>
					</div>
				{/if}
			</li>
		{/each}
	</ul>

	<div class="timeline__actions">
		<UiPillAction label="Добавить веху" onclick={openForm} />
		<span class="timeline__count">всего {careerState.totalSeasons}</span>
	</div>
</div>

<UiModal bind:open={isOpen} title="Новая веха карьеры">
	<UiField label="Название" bind:value={draftTitle} placeholder="Например: дебют в сборной" />
	<UiField label="Год" type="number" min={1990} max={2100} bind:value={draftYear} />
	<UiField label="Описание" multiline rows={4} bind:value={draftSummary} />
	{#if error}<p class="timeline__error">{error}</p>{/if}
	<div class="timeline__submit">
		<UiButton variant="ghost" onclick={() => (isOpen = false)}>Отмена</UiButton>
		<UiButton variant="accent" disabled={!isValid} onclick={submit}>Сохранить</UiButton>
	</div>
</UiModal>

<style>
	.timeline {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.timeline__list {
		display: flex;
		flex-direction: column;
	}

	.timeline__item {
		border-top: 1px solid var(--c-line);
	}

	.timeline__item:last-child {
		border-bottom: 1px solid var(--c-line);
	}

	.timeline__trigger {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: baseline;
		gap: var(--sp-4);
		width: 100%;
		padding: var(--sp-4) 0;
		border: none;
		background: transparent;
		cursor: pointer;
		text-align: left;
		transition: color var(--dur-fast) var(--ease);
	}

	.timeline__trigger:hover {
		color: var(--c-accent);
	}

	.timeline__code {
		font-family: var(--font-display);
		font-size: var(--fs-base);
		font-weight: 700;
		color: var(--c-muted);
	}

	.timeline__item--open .timeline__code {
		color: var(--c-accent);
	}

	.timeline__title {
		font-size: var(--fs-base);
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.timeline__year {
		font-size: var(--fs-xs);
		color: var(--c-muted);
		font-variant-numeric: tabular-nums;
	}

	.timeline__body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--sp-3);
		padding: 0 0 var(--sp-4) var(--sp-10);
	}

	.timeline__summary {
		max-width: 56ch;
		font-size: var(--fs-sm);
		color: var(--c-ink-soft);
		border-left: 2px solid var(--c-accent);
		padding-left: var(--sp-4);
	}

	.timeline__actions {
		display: flex;
		align-items: center;
		gap: var(--sp-4);
	}

	.timeline__count {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}

	.timeline__submit {
		display: flex;
		justify-content: flex-end;
		gap: var(--sp-2);
	}

	.timeline__error {
		font-size: var(--fs-xs);
		color: var(--c-accent);
	}
</style>
