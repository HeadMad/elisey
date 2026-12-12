<!-- Поверхность-контейнер с настраиваемыми отступом и фоном -->
<script>
	let { padding = 'md', tone = 'surface', elevated = false, children } = $props();
</script>

<div class="card card--{padding} card--{tone}" class:card--elevated={elevated}>
	{@render children?.()}
</div>

<style>
	.card {
		border-radius: var(--r-lg);
		transition: background var(--dur-base) var(--ease), border-color var(--dur-base) var(--ease);
	}

	.card--none {
		padding: 0;
	}

	.card--sm {
		padding: var(--sp-4);
	}

	.card--md {
		padding: var(--sp-6);
	}

	.card--lg {
		padding: var(--sp-8);
	}

	.card--surface {
		background: var(--c-surface);
		border: 1px solid var(--c-line);
	}

	.card--alt {
		background: var(--c-surface-alt);
		border: 1px solid transparent;
	}

	.card--outline {
		background: transparent;
		border: 1px solid var(--c-line);
	}

	.card--elevated {
		box-shadow: var(--shadow-soft);
		border-color: transparent;
	}
</style>
