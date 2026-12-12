<!-- Поле формы: подпись, подсказка, ошибка и bindable-значение, поддерживает многострочный ввод -->
<script>
	import { createId } from '$lib/js/uniqueId/index.js';

	let {
		label = '',
		value = $bindable(''),
		placeholder = '',
		type = 'text',
		multiline = false,
		hint = '',
		error = '',
		disabled = false,
		min = undefined,
		max = undefined,
		rows = 3,
		monospace = false,
		oninput = undefined
	} = $props();

	const fieldId = createId('field');
</script>

<div class="field" class:field--invalid={Boolean(error)}>
	<label class="field__label" for={fieldId}>{label}</label>

	{#if multiline}
		<textarea
			id={fieldId}
			class="field__control"
			class:field__control--mono={monospace}
			{placeholder}
			{disabled}
			{rows}
			{oninput}
			bind:value
		></textarea>
	{:else}
		<input
			id={fieldId}
			class="field__control"
			{type}
			{placeholder}
			{disabled}
			{min}
			{max}
			{oninput}
			bind:value
		/>
	{/if}

	{#if error}
		<p class="field__error">{error}</p>
	{:else if hint}
		<p class="field__hint">{hint}</p>
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.field__label {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.field__control {
		width: 100%;
		padding: var(--sp-3) var(--sp-4);
		border: 1px solid var(--c-line);
		border-radius: var(--r-sm);
		background: var(--c-surface);
		color: var(--c-ink);
		font-size: var(--fs-base);
		transition: border-color var(--dur-fast) var(--ease), background var(--dur-fast) var(--ease);
		resize: vertical;
	}

	.field__control--mono {
		font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
		font-size: var(--fs-sm);
		line-height: 1.55;
		tab-size: 2;
	}

	.field__control:focus {
		border-color: var(--c-accent);
		outline: none;
	}

	.field__control:disabled {
		background: var(--c-surface-alt);
		color: var(--c-muted);
	}

	.field--invalid .field__control {
		border-color: var(--c-accent-strong);
	}

	.field__hint {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}

	.field__error {
		font-size: var(--fs-xs);
		color: var(--c-accent);
	}
</style>
