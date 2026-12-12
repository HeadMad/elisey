<!-- Компактная метка-ярлык для тегов и статусов -->
<script>
	let { tone = 'neutral', uppercase = true, children } = $props();
</script>

<span class="badge badge--{tone}" class:badge--caps={uppercase}>
	{@render children?.()}
</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-1);
		padding: var(--sp-1) var(--sp-3);
		border-radius: var(--r-pill);
		font-size: var(--fs-micro);
		font-weight: 600;
		line-height: 1.6;
		white-space: nowrap;
	}

	.badge--caps {
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
	}

	.badge--neutral {
		background: var(--c-surface-alt);
		color: var(--c-ink-soft);
	}

	.badge--accent {
		background: var(--c-accent-wash);
		color: var(--c-accent);
	}

	.badge--ok {
		background: color-mix(in srgb, var(--c-ok) 16%, transparent);
		color: var(--c-ok);
	}

	.badge--idle {
		background: var(--c-surface-alt);
		color: var(--c-idle);
	}
</style>
