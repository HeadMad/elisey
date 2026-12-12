<!-- Кадр галереи: тонированная подложка, подпись, длительность и активное состояние -->
<script>
	import { base } from '$app/paths';
	import { assetUrl } from '$lib/js/assetUrl/index.js';

	let {
		caption = '',
		tone = 'rose',
		badge = '',
		active = false,
		onclick = undefined,
		src = '',
		alt = '',
		type = 'image',
		poster = ''
	} = $props();

	const mediaUrl = $derived(assetUrl(base, src));
	const posterUrl = $derived(assetUrl(base, poster));
	const isVideo = $derived(type === 'video');

	let videoEl = $state(null);
	let playing = $state(false);

	function togglePlay(event) {
		event.stopPropagation();
		if (!videoEl) return;
		if (videoEl.paused) {
			videoEl.play();
			playing = true;
		} else {
			videoEl.pause();
			playing = false;
		}
	}

	function handleKeydown(event) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onclick?.(event);
		}
	}
</script>

<div
	class="tile tile--{tone}"
	class:tile--active={active}
	role="button"
	tabindex="0"
	aria-label={caption || 'Кадр галереи'}
	onclick={onclick}
	onkeydown={handleKeydown}
>
	{#if mediaUrl && isVideo}
		<video
			bind:this={videoEl}
			class="tile__image"
			src={mediaUrl}
			poster={posterUrl || undefined}
			muted
			loop
			playsinline
			preload="metadata"
			aria-label={alt || caption}
			onended={() => (playing = false)}
		></video>
	{:else if mediaUrl}
		<img class="tile__image" src={mediaUrl} alt={alt || caption} loading="lazy" decoding="async" />
	{:else}
		<span class="tile__glow" aria-hidden="true"></span>
	{/if}

	{#if isVideo && mediaUrl}
		<button
			type="button"
			class="tile__play tile__play--button"
			class:tile__play--on={playing}
			aria-label={playing ? 'Пауза' : 'Смотреть видео'}
			onclick={togglePlay}
		>
			<span class="tile__play-glyph" aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
		</button>
	{:else}
		<span class="tile__play" aria-hidden="true"></span>
	{/if}

	<span class="tile__caption">{caption}</span>
	{#if badge}<span class="tile__badge">{badge}</span>{/if}
</div>

<style>
	.tile {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 3 / 4;
		padding: var(--sp-4);
		overflow: hidden;
		border: 1px solid var(--c-line);
		border-radius: var(--r-lg);
		background: var(--c-surface-alt);
		cursor: pointer;
		text-align: left;
		transition: transform var(--dur-base) var(--ease), border-color var(--dur-base) var(--ease);
	}

	.tile:hover {
		transform: translateY(-2px);
		border-color: var(--c-accent-soft);
	}

	.tile--active {
		border-color: var(--c-accent);
	}

	.tile__glow {
		position: absolute;
		inset: 0;
		z-index: 0;
		opacity: 0.9;
	}

	.tile--rose .tile__glow {
		background: radial-gradient(circle at 50% 30%, var(--c-accent) 0%, var(--c-accent-wash) 78%);
	}

	.tile--night .tile__glow {
		background: linear-gradient(180deg, var(--c-ink) 0%, var(--c-accent-strong) 120%);
	}

	.tile--sand .tile__glow {
		background: linear-gradient(160deg, var(--c-accent-soft) 0%, var(--c-surface-alt) 90%);
	}

	.tile--stone .tile__glow {
		background: linear-gradient(200deg, var(--c-muted) 0%, var(--c-line) 100%);
	}

	.tile__image {
		position: absolute;
		inset: 0;
		z-index: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.tile__play--button {
		position: relative;
		z-index: 2;
		padding: 0;
		border: none;
		cursor: pointer;
		transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
	}

	.tile__play--button:hover {
		transform: scale(1.04);
	}

	.tile__play--on {
		background: var(--c-accent);
	}

	.tile__play-glyph {
		font-size: var(--fs-xs);
		line-height: 1;
		color: var(--c-ink);
	}

	.tile__play--on .tile__play-glyph {
		color: var(--c-on-accent);
	}

	.tile__play {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		width: var(--sp-12);
		height: var(--sp-12);
		margin: 0 auto;
		border-radius: var(--r-pill);
		background: color-mix(in srgb, var(--c-surface) 88%, transparent);
	}

	.tile__play::after {
		content: '';
		display: block;
		margin-left: var(--sp-1);
		border-left: var(--sp-3) solid var(--c-ink);
		border-top: var(--sp-2) solid transparent;
		border-bottom: var(--sp-2) solid transparent;
	}

	.tile__caption {
		position: absolute;
		inset-inline: var(--sp-4);
		bottom: var(--sp-4);
		z-index: 1;
		font-size: var(--fs-xs);
		font-weight: 600;
		letter-spacing: 0.02em;
		color: var(--c-surface);
		text-shadow: 0 1px 6px color-mix(in srgb, var(--c-ink) 60%, transparent);
	}

	.tile__badge {
		position: absolute;
		top: var(--sp-4);
		right: var(--sp-4);
		z-index: 1;
		padding: 2px var(--sp-2);
		border-radius: var(--r-pill);
		background: color-mix(in srgb, var(--c-ink) 70%, transparent);
		color: var(--c-surface);
		font-size: var(--fs-micro);
		font-variant-numeric: tabular-nums;
	}
</style>
