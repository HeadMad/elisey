<!-- Шкала прогресса 0..1 с подписью слева и значением справа -->
<script>
	let { value = 0, label = '', caption = '' } = $props();

	const percent = $derived(Math.round(Math.min(1, Math.max(0, value)) * 100));
</script>

<div class="bar">
	{#if label || caption}
		<div class="bar__head">
			<span class="bar__label">{label}</span>
			<span class="bar__caption">{caption}</span>
		</div>
	{/if}
	<div
		class="bar__track"
		role="progressbar"
		aria-valuenow={percent}
		aria-valuemin="0"
		aria-valuemax="100"
		aria-label={label || 'Прогресс'}
	>
		<span class="bar__fill" style:width="{percent}%"></span>
	</div>
</div>

<style>
	.bar {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.bar__head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--sp-3);
		font-size: var(--fs-xs);
	}

	.bar__label {
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.bar__caption {
		color: var(--c-muted);
	}

	.bar__track {
		height: var(--sp-1);
		border-radius: var(--r-pill);
		background: var(--c-line);
		overflow: hidden;
	}

	.bar__fill {
		display: block;
		height: 100%;
		border-radius: var(--r-pill);
		background: var(--c-accent);
		transition: width var(--dur-slow) var(--ease);
	}
</style>
