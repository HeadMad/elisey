<!-- Модальное окно на нативном dialog с закрытием по Esc и клику подложки -->
<script>
	let { open = $bindable(false), title = '', onclose = undefined, children } = $props();

	let dialog = $state(null);

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});

	function handleClose() {
		if (!open) return;
		open = false;
		onclose?.();
	}

	function handleClick(event) {
		if (event.target === dialog) handleClose();
	}
</script>

<dialog bind:this={dialog} class="modal" aria-label={title} onclose={handleClose} onclick={handleClick}>
	<div class="modal__panel">
		<header class="modal__head">
			<h2 class="modal__title">{title}</h2>
			<button type="button" class="modal__close" aria-label="Закрыть" onclick={handleClose}>×</button>
		</header>
		<div class="modal__body">
			{@render children?.()}
		</div>
	</div>
</dialog>

<style>
	.modal {
		width: min(34rem, calc(100vw - var(--sp-8)));
		max-height: calc(100vh - var(--sp-12));
		padding: 0;
		border: none;
		border-radius: var(--r-lg);
		background: var(--c-surface);
		color: var(--c-ink);
		box-shadow: var(--shadow-lift);
	}

	.modal::backdrop {
		background: color-mix(in srgb, var(--c-ink) 48%, transparent);
		backdrop-filter: blur(2px);
	}

	.modal__panel {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		padding: var(--sp-6);
	}

	.modal__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sp-4);
	}

	.modal__title {
		font-family: var(--font-display);
		font-size: var(--fs-lg);
		font-weight: 700;
	}

	.modal__close {
		display: grid;
		place-items: center;
		width: var(--sp-8);
		height: var(--sp-8);
		border: 1px solid var(--c-line);
		border-radius: var(--r-pill);
		background: transparent;
		font-size: var(--fs-md);
		line-height: 1;
		cursor: pointer;
		transition: border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
	}

	.modal__close:hover {
		border-color: var(--c-accent);
		color: var(--c-accent);
	}

	.modal__body {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		overflow-y: auto;
	}
</style>
