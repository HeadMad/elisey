<!-- Заголовок секции с надзаголовком, линией и выравниванием -->
<script>
	let { eyebrow = '', title, align = 'right', rule = true } = $props();
</script>

<header class="title title--{align}">
	{#if rule}<span class="title__rule" aria-hidden="true"></span>{/if}
	<div class="title__text">
		{#if eyebrow}<p class="title__eyebrow">{eyebrow}</p>{/if}
		<h2 class="title__heading">{title}</h2>
	</div>
</header>

<style>
	.title {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.title__rule {
		display: block;
		width: 100%;
		height: 1px;
		background: var(--c-line-strong);
	}

	.title__text {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
	}

	.title--right .title__text {
		align-items: flex-end;
		text-align: right;
	}

	.title__eyebrow {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.title__heading {
		font-family: var(--font-display);
		font-size: clamp(var(--fs-xl), 5vw, var(--fs-2xl));
		font-weight: 700;
		letter-spacing: -0.01em;
		text-transform: uppercase;
		color: var(--c-accent);
		line-height: 1.05;
	}
</style>
