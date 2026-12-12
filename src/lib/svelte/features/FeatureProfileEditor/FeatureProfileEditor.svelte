<!-- Редактор профиля: антропометрия и амплуа в модальном окне с валидацией -->
<script>
	import { POSITION_OPTIONS } from '$lib/js/playerSeed/index.js';
	import { profileState } from '$lib/svelte/state/profileState/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiModal from '$lib/svelte/ui/UiModal/index.js';
	import UiSelect from '$lib/svelte/ui/UiSelect/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';

	const limits = { height: [150, 230], weight: [55, 130], spike: [250, 400], block: [240, 380] };

	let isOpen = $state(false);
	let draft = $state({ ...profileState.profile });

	const problem = $derived.by(() => {
		if (!draft.displayName || draft.displayName.trim().length < 3) return 'Укажите имя игрока.';
		for (const [key, [min, max]] of Object.entries(limits)) {
			const value = Number(draft[key]);
			if (!Number.isFinite(value) || value < min || value > max) {
				return `Значение «${key}» должно быть в диапазоне ${min}–${max}.`;
			}
		}
		if (Number(draft.number) < 1 || Number(draft.number) > 99) return 'Игровой номер: от 1 до 99.';
		return '';
	});

	function open() {
		draft = { ...profileState.profile };
		isOpen = true;
	}

	function save() {
		if (problem) return;
		profileState.update({
			...draft,
			number: Number(draft.number),
			height: Number(draft.height),
			weight: Number(draft.weight),
			spike: Number(draft.spike),
			block: Number(draft.block)
		});
		isOpen = false;
	}
</script>

<div class="editor">
	<UiPillAction label="Редактировать профиль" onclick={open} />
	{#if profileState.isCustomized}
		<UiButton variant="danger" size="sm" onclick={() => profileState.reset()}>Сбросить к сиду</UiButton>
	{/if}
</div>

<UiModal bind:open={isOpen} title="Профиль игрока">
	<UiField label="Имя" bind:value={draft.displayName} />
	<UiSelect label="Амплуа" bind:value={draft.position} options={POSITION_OPTIONS} />
	<div class="editor__grid">
		<UiField label="Номер" type="number" min={1} max={99} bind:value={draft.number} />
		<UiField label="Рост, см" type="number" min={150} max={230} bind:value={draft.height} />
		<UiField label="Вес, кг" type="number" min={55} max={130} bind:value={draft.weight} />
		<UiField label="Съём, см" type="number" min={250} max={400} bind:value={draft.spike} />
		<UiField label="Блок, см" type="number" min={240} max={380} bind:value={draft.block} />
		<UiField label="Город" bind:value={draft.city} />
	</div>
	<UiField label="О игроке" multiline rows={4} bind:value={draft.bio} />
	{#if problem}<p class="editor__problem">{problem}</p>{/if}
	<div class="editor__submit">
		<UiButton variant="ghost" onclick={() => (isOpen = false)}>Отмена</UiButton>
		<UiButton variant="accent" disabled={Boolean(problem)} onclick={save}>Сохранить</UiButton>
	</div>
</UiModal>

<style>
	.editor {
		display: flex;
		align-items: center;
		gap: var(--sp-3);
		flex-wrap: wrap;
	}

	.editor__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
		gap: var(--sp-3);
	}

	.editor__submit {
		display: flex;
		justify-content: flex-end;
		gap: var(--sp-2);
	}

	.editor__problem {
		font-size: var(--fs-xs);
		color: var(--c-accent);
	}
</style>
