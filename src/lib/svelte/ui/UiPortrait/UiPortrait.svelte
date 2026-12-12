<!-- Портрет игрока: стилизованная заглушка с номером и пропорциями кадра -->
<script>
	import { base } from '$app/paths';
	import { assetUrl } from '$lib/js/assetUrl/index.js';

	let { number = '', initials = '', caption = '', tone = 'rose', ratio = 'tall', src = '', alt = '' } = $props();

	const imageUrl = $derived(assetUrl(base, src));
</script>

<figure class="portrait portrait--{tone} portrait--{ratio}">
	<svg class="portrait__silhouette" viewBox="0 0 120 160" aria-hidden="true" focusable="false">
		<circle cx="60" cy="52" r="21" />
		<path d="M20 160c4-38 18-60 40-60s36 22 40 60z" />
	</svg>
	{#if imageUrl}
		<img class="portrait__image" src={imageUrl} alt={alt || caption || 'Портрет игрока'} loading="lazy" decoding="async" />
	{:else if initials}
		<span class="portrait__initials" aria-hidden="true">{initials}</span>
	{/if}
	{#if number !== ''}<span class="portrait__number">{number}</span>{/if}
	{#if caption}
		<figcaption class="portrait__caption">{caption}</figcaption>
	{/if}
</figure>

<style>
	.portrait {
		position: relative;
		display: block;
		overflow: hidden;
		border-radius: var(--r-md);
		background: var(--c-surface-alt);
		isolation: isolate;
	}

	.portrait--tall {
		aspect-ratio: 4 / 5;
	}

	.portrait--square {
		aspect-ratio: 1 / 1;
	}

	.portrait--wide {
		aspect-ratio: 16 / 9;
	}

	.portrait--rose {
		background: radial-gradient(circle at 60% 40%, var(--c-accent) 0%, var(--c-accent-wash) 72%);
	}

	.portrait--night {
		background: linear-gradient(150deg, var(--c-ink) 0%, var(--c-accent-strong) 100%);
	}

	.portrait--sand {
		background: linear-gradient(160deg, var(--c-surface-alt) 0%, var(--c-accent-soft) 130%);
	}

	.portrait--stone {
		background: linear-gradient(200deg, var(--c-line) 0%, var(--c-muted) 140%);
	}

	.portrait__image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.portrait__silhouette {
		position: absolute;
		bottom: 0;
		left: 50%;
		width: 78%;
		height: auto;
		transform: translateX(-50%);
		fill: color-mix(in srgb, var(--c-surface) 62%, transparent);
	}

	.portrait__initials {
		position: absolute;
		top: var(--sp-4);
		left: var(--sp-4);
		font-family: var(--font-display);
		font-size: var(--fs-md);
		font-weight: 700;
		letter-spacing: var(--tracking-wide);
		color: color-mix(in srgb, var(--c-surface) 88%, transparent);
	}

	.portrait__number {
		position: absolute;
		right: var(--sp-4);
		bottom: var(--sp-2);
		font-family: var(--font-display);
		font-size: var(--fs-2xl);
		font-weight: 700;
		line-height: 1;
		color: var(--c-surface);
		mix-blend-mode: soft-light;
	}

	.portrait__caption {
		position: absolute;
		inset-inline: var(--sp-4);
		bottom: var(--sp-4);
		font-size: var(--fs-xs);
		letter-spacing: 0.04em;
		color: color-mix(in srgb, var(--c-surface) 90%, transparent);
	}
</style>
