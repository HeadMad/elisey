<!-- Пилюля-действие со стрелкой: ссылка или кнопка с активным состоянием -->
<script>
	let { label, href = '', active = false, arrow = true, onclick = undefined } = $props();
</script>

{#if href}
	<a class="pill" class:pill--active={active} class:pill--still={!arrow} {href}>{label}</a>
{:else}
	<button type="button" class="pill" class:pill--active={active} class:pill--still={!arrow} {onclick}>
		{label}
		{#if arrow}<span class="pill__arrow" aria-hidden="true">↗</span>{/if}
	</button>
{/if}

<style>
	.pill {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-2);
		padding: var(--sp-1) var(--sp-2) var(--sp-1) var(--sp-4);
		border: 1px solid var(--c-line-strong);
		border-radius: var(--r-pill);
		background: transparent;
		font-size: var(--fs-xs);
		font-weight: 600;
		letter-spacing: 0.03em;
		color: var(--c-ink-soft);
		cursor: pointer;
		transition: border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease),
			background var(--dur-fast) var(--ease);
	}

	.pill--still {
		padding: var(--sp-1) var(--sp-4);
	}

	.pill:hover {
		border-color: var(--c-accent);
		color: var(--c-accent);
	}

	.pill--active {
		background: var(--c-ink);
		border-color: var(--c-ink);
		color: var(--c-surface);
	}

	.pill--active:hover {
		background: var(--c-accent);
		border-color: var(--c-accent);
		color: var(--c-on-accent);
	}

	.pill__arrow {
		display: grid;
		place-items: center;
		width: var(--sp-5);
		height: var(--sp-5);
		border-radius: var(--r-pill);
		background: var(--c-ink);
		color: var(--c-surface);
		font-size: var(--fs-micro);
		transition: background var(--dur-fast) var(--ease);
	}

	.pill--active .pill__arrow {
		background: var(--c-surface);
		color: var(--c-ink);
	}

	.pill:hover .pill__arrow {
		background: var(--c-accent);
		color: var(--c-on-accent);
	}
</style>
