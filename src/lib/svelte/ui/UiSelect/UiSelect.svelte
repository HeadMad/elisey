<!-- Выпадающий список выбора из массива строк с bindable-значением -->
<script>
	import { createId } from '$lib/js/uniqueId/index.js';

	let { label = '', value = $bindable(''), options = [], hint = '', disabled = false } = $props();

	const fieldId = createId('select');
</script>

<div class="select">
	<label class="select__label" for={fieldId}>{label}</label>
	<select id={fieldId} class="select__control" {disabled} bind:value>
		{#each options as option (option)}
			<option value={option}>{option}</option>
		{/each}
	</select>
	{#if hint}<p class="select__hint">{hint}</p>{/if}
</div>

<style>
	.select {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.select__label {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.select__control {
		width: 100%;
		padding: var(--sp-3) var(--sp-4);
		border: 1px solid var(--c-line);
		border-radius: var(--r-sm);
		background: var(--c-surface);
		font-size: var(--fs-base);
		appearance: none;
		cursor: pointer;
		transition: border-color var(--dur-fast) var(--ease);
	}

	.select__control:focus {
		border-color: var(--c-accent);
		outline: none;
	}

	.select__hint {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}
</style>
