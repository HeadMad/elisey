<!-- Индикатор занятости с подписью для длинных операций -->
<script>
	let { label = 'Загрузка', size = 'md' } = $props();
</script>

<span class="spinner spinner--{size}" role="status" aria-live="polite">
	<span class="spinner__ring" aria-hidden="true"></span>
	{#if label}<span class="spinner__label">{label}</span>{/if}
</span>

<style>
	.spinner {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-2);
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}

	.spinner__ring {
		width: var(--sp-4);
		height: var(--sp-4);
		border: 2px solid var(--c-line-strong);
		border-top-color: var(--c-accent);
		border-radius: var(--r-pill);
		animation: spin 700ms linear infinite;
	}

	.spinner--sm .spinner__ring {
		width: var(--sp-3);
		height: var(--sp-3);
		border-width: 1px;
	}

	.spinner--lg .spinner__ring {
		width: var(--sp-6);
		height: var(--sp-6);
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.spinner__ring {
			animation-duration: 2s;
		}
	}
</style>
