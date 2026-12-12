<!-- Кнопка действия с вариантами оформления и размером -->
<script>
	let {
		variant = 'solid',
		size = 'md',
		type = 'button',
		disabled = false,
		fullWidth = false,
		onclick = undefined,
		children
	} = $props();
</script>

<button
	{type}
	{disabled}
	class="btn btn--{variant} btn--{size}"
	class:btn--full={fullWidth}
	onclick={onclick}
>
	{@render children?.()}
</button>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--sp-2);
		border: 1px solid transparent;
		border-radius: var(--r-pill);
		font-size: var(--fs-sm);
		font-weight: 600;
		letter-spacing: 0.04em;
		cursor: pointer;
		transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease),
			border-color var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
	}

	.btn:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}

	.btn:not(:disabled):active {
		transform: translateY(1px);
	}

	.btn--sm {
		padding: var(--sp-1) var(--sp-4);
		min-height: 2rem;
	}

	.btn--md {
		padding: var(--sp-2) var(--sp-5);
		min-height: 2.5rem;
	}

	.btn--lg {
		padding: var(--sp-3) var(--sp-6);
		min-height: 3rem;
		font-size: var(--fs-base);
	}

	.btn--solid {
		background: var(--c-ink);
		color: var(--c-surface);
	}

	.btn--solid:not(:disabled):hover {
		background: var(--c-accent);
	}

	.btn--accent {
		background: var(--c-accent);
		color: var(--c-on-accent);
	}

	.btn--accent:not(:disabled):hover {
		background: var(--c-accent-strong);
	}

	.btn--ghost {
		background: transparent;
		border-color: var(--c-line-strong);
		color: var(--c-ink);
	}

	.btn--ghost:not(:disabled):hover {
		border-color: var(--c-accent);
		color: var(--c-accent);
	}

	.btn--quiet {
		background: var(--c-surface-alt);
		color: var(--c-ink-soft);
	}

	.btn--quiet:not(:disabled):hover {
		background: var(--c-accent-wash);
		color: var(--c-accent);
	}

	.btn--danger {
		background: transparent;
		border-color: var(--c-line-strong);
		color: var(--c-muted);
	}

	.btn--danger:not(:disabled):hover {
		border-color: var(--c-accent);
		color: var(--c-accent);
	}

	.btn--full {
		width: 100%;
	}
</style>
