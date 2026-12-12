<!-- Плитка числового показателя с подписью и единицей измерения -->
<script>
	let { value, unit = '', label = '', tone = 'neutral' } = $props();
</script>

<div class="tile tile--{tone}">
	<p class="tile__value">
		{value}{#if unit}<span class="tile__unit">{unit}</span>{/if}
	</p>
	{#if label}<p class="tile__label">{label}</p>{/if}
</div>

<style>
	.tile {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
		padding: var(--sp-4);
		border-radius: var(--r-md);
		background: var(--c-surface-alt);
	}

	.tile--accent {
		background: var(--c-accent);
		color: var(--c-on-accent);
	}

	.tile--bare {
		background: transparent;
		padding: 0;
	}

	.tile__value {
		font-family: var(--font-display);
		font-size: var(--fs-xl);
		font-weight: 700;
		line-height: 1.1;
	}

	.tile__unit {
		margin-left: var(--sp-1);
		font-family: var(--font-body);
		font-size: var(--fs-xs);
		font-weight: 500;
		color: var(--c-muted);
	}

	.tile--accent .tile__unit {
		color: color-mix(in srgb, var(--c-on-accent) 70%, transparent);
	}

	.tile__label {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}
</style>
