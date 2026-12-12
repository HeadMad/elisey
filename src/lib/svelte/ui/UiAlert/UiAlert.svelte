<!-- Блок сообщения с тоном: ошибка, успех, подсказка -->
<script>
	let { tone = 'info', title = '', children } = $props();
</script>

<div class="alert alert--{tone}" role={tone === 'danger' ? 'alert' : 'status'}>
	{#if title}<p class="alert__title">{title}</p>{/if}
	<div class="alert__body">
		{@render children?.()}
	</div>
</div>

<style>
	.alert {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
		padding: var(--sp-3) var(--sp-4);
		border-radius: var(--r-sm);
		border-left: 3px solid var(--c-line-strong);
		background: var(--c-surface-alt);
		font-size: var(--fs-sm);
	}

	.alert--info {
		border-left-color: var(--c-muted);
	}

	.alert--ok {
		border-left-color: var(--c-ok);
		background: color-mix(in srgb, var(--c-ok) 10%, var(--c-surface));
	}

	.alert--danger {
		border-left-color: var(--c-accent);
		background: color-mix(in srgb, var(--c-accent) 8%, var(--c-surface));
	}

	.alert--warn {
		border-left-color: var(--c-accent-soft);
	}

	.alert__title {
		font-size: var(--fs-micro);
		font-weight: 700;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.alert__body {
		color: var(--c-ink-soft);
		overflow-wrap: anywhere;
	}
</style>
