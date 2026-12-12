<!-- Редактор одного JSON-файла данных: валидация, форматирование, откат и сохранение -->
<script>
	import { parseJson, summarize } from '$lib/js/jsonText/index.js';
	import { adminDataState } from '$lib/svelte/state/adminDataState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';

	let { fileKey } = $props();

	const record = $derived(adminDataState.record(fileKey));
	const text = $derived(record?.text ?? '');
	const parsed = $derived(parseJson(text));
	const isDirty = $derived(adminDataState.isDirty(fileKey));
	const shape = $derived(parsed.ok ? summarize(parsed.value) : 'невалидный JSON');

	function handleInput(event) {
		adminDataState.setText(fileKey, event.currentTarget.value);
	}
</script>

<section class="editor">
	<header class="editor__head">
		<div class="editor__titles">
			<h2 class="editor__title">{record?.title ?? fileKey}</h2>
			<p class="editor__hint">{record?.hint}</p>
		</div>
		<div class="editor__meta">
			<span class="editor__shape">{shape}</span>
			{#if isDirty}<span class="editor__dirty">изменён</span>{/if}
		</div>
	</header>

	<UiField
		label="Содержимое файла"
		multiline
		rows={22}
		monospace
		value={text}
		oninput={handleInput}
		error={!parsed.ok && text ? `Строка ${parsed.line || '?'}: ${parsed.error}` : ''}
	/>

	{#if !parsed.ok && text}
		<UiAlert tone="danger" title="JSON не разбирается">
			Публикация заблокирована, пока файл не станет валидным. Проверьте запятые и кавычки.
		</UiAlert>
	{/if}

	<div class="editor__actions">
		<UiButton variant="ghost" size="sm" onclick={() => adminDataState.format(fileKey)}>Форматировать</UiButton>
		<UiButton variant="ghost" size="sm" disabled={!isDirty} onclick={() => adminDataState.revert(fileKey)}>
			Откатить
		</UiButton>
		<span class="editor__path">{record?.path}</span>
	</div>
</section>

<style>
	.editor {
		display: flex;
		flex-direction: column;
		gap: var(--sp-3);
		min-width: 0;
	}

	.editor__head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--sp-4);
	}

	.editor__titles {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
	}

	.editor__title {
		font-family: var(--font-display);
		font-size: var(--fs-lg);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: -0.01em;
	}

	.editor__hint {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}

	.editor__meta {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
		flex: 0 0 auto;
	}

	.editor__shape {
		font-size: var(--fs-micro);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.editor__dirty {
		padding: 2px var(--sp-2);
		border-radius: var(--r-pill);
		background: var(--c-accent-wash);
		font-size: var(--fs-micro);
		font-weight: 600;
		color: var(--c-accent);
	}

	.editor__actions {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
		flex-wrap: wrap;
	}

	.editor__path {
		margin-left: auto;
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}
</style>
