<!-- Зона выбора файлов: клик или перетаскивание, мультивыбор и ограничение по типам -->
<script>
	import { createId } from '$lib/js/uniqueId/index.js';

	let {
		label = 'Перетащите файлы или выберите на устройстве',
		hint = '',
		accept = 'image/*',
		multiple = true,
		disabled = false,
		onfiles = undefined
	} = $props();

	const inputId = createId('drop');
	let isOver = $state(false);

	function emit(fileList) {
		const files = Array.from(fileList ?? []);
		if (!files.length) return;
		onfiles?.(files);
	}

	function handleInput(event) {
		emit(event.currentTarget.files);
		event.currentTarget.value = '';
	}

	function handleDrop(event) {
		event.preventDefault();
		isOver = false;
		if (disabled) return;
		emit(event.dataTransfer?.files);
	}

	function handleDragOver(event) {
		event.preventDefault();
		if (!disabled) isOver = true;
	}
</script>

<label
	class="drop"
	class:drop--over={isOver}
	class:drop--disabled={disabled}
	for={inputId}
	ondragover={handleDragOver}
	ondragleave={() => (isOver = false)}
	ondrop={handleDrop}
>
	<input
		id={inputId}
		class="drop__input"
		type="file"
		{accept}
		{multiple}
		{disabled}
		onchange={handleInput}
	/>
	<span class="drop__icon" aria-hidden="true">↑</span>
	<span class="drop__label">{label}</span>
	{#if hint}<span class="drop__hint">{hint}</span>{/if}
</label>

<style>
	.drop {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sp-2);
		padding: var(--sp-8) var(--sp-4);
		border: 1px dashed var(--c-line-strong);
		border-radius: var(--r-md);
		background: var(--c-surface-alt);
		text-align: center;
		cursor: pointer;
		transition: border-color var(--dur-fast) var(--ease), background var(--dur-fast) var(--ease);
	}

	.drop:hover,
	.drop--over {
		border-color: var(--c-accent);
		background: var(--c-accent-wash);
	}

	.drop--disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.drop__input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
		pointer-events: none;
	}

	.drop__icon {
		display: grid;
		place-items: center;
		width: var(--sp-8);
		height: var(--sp-8);
		border-radius: var(--r-pill);
		background: var(--c-surface);
		border: 1px solid var(--c-line);
		font-size: var(--fs-md);
		color: var(--c-accent);
	}

	.drop__label {
		font-size: var(--fs-sm);
		font-weight: 600;
	}

	.drop__hint {
		font-size: var(--fs-xs);
		color: var(--c-muted);
		max-width: 42ch;
	}
</style>
