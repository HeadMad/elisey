<!-- Переключатель с ролью switch для бинарных настроек интерфейса -->
<script>
	let { checked = $bindable(false), label = '', hint = '', onchange = undefined } = $props();

	function toggle() {
		const next = !checked;
		checked = next;
		onchange?.(next);
	}
</script>

<button type="button" class="toggle" role="switch" aria-checked={checked} onclick={toggle}>
	<span class="toggle__box" class:toggle__box--on={checked} aria-hidden="true">
		<span class="toggle__dot"></span>
	</span>
	<span class="toggle__text">
		<span class="toggle__label">{label}</span>
		{#if hint}<span class="toggle__hint">{hint}</span>{/if}
	</span>
</button>

<style>
	.toggle {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-3);
		padding: var(--sp-1);
		border: none;
		background: transparent;
		cursor: pointer;
		text-align: left;
	}

	.toggle__box {
		position: relative;
		flex: 0 0 auto;
		width: var(--sp-10);
		height: var(--sp-5);
		border-radius: var(--r-pill);
		background: var(--c-line-strong);
		transition: background var(--dur-base) var(--ease);
	}

	.toggle__box--on {
		background: var(--c-accent);
	}

	.toggle__dot {
		position: absolute;
		top: var(--sp-1);
		left: var(--sp-1);
		width: var(--sp-3);
		height: var(--sp-3);
		border-radius: var(--r-pill);
		background: var(--c-surface);
		transition: transform var(--dur-base) var(--ease);
	}

	.toggle__box--on .toggle__dot {
		transform: translateX(var(--sp-5));
	}

	.toggle__text {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.toggle__label {
		font-size: var(--fs-xs);
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.toggle__hint {
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}
</style>
