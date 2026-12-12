<!-- Первый экран: вертикальное имя, портрет и плашка с ключевой статистикой -->
<script>
	import { HERO_CALLOUT } from '$lib/js/playerSeed/index.js';
	import { formatNumber } from '$lib/js/formatMeasure/index.js';
	import { profileState } from '$lib/svelte/state/profileState/index.js';
	import UiPortrait from '$lib/svelte/ui/UiPortrait/index.js';

	const profile = $derived(profileState.profile);
</script>

<section class="hero" id="hero">
	<div class="hero__stage">
		<span class="hero__name hero__name--first" aria-hidden="true">{profile.latinFirst}</span>

		<div class="hero__media">
			<UiPortrait ratio="wide" number={profile.number} tone="rose" />
			<figure class="hero__callout">
				<p class="hero__value">
					{formatNumber(HERO_CALLOUT.value)}
					<span class="hero__label">{HERO_CALLOUT.label}</span>
				</p>
				<p class="hero__note">{HERO_CALLOUT.note}</p>
				<p class="hero__caption">{HERO_CALLOUT.caption}</p>
			</figure>
		</div>

		<span class="hero__name hero__name--last" aria-hidden="true">{profile.latinLast}</span>

		<div class="hero__intro">
			<h1 class="hero__who">{profile.displayName}</h1>
			<p class="hero__role">{profile.position} · {profile.club}</p>
		</div>
	</div>
</section>

<style>
	.hero {
		padding: var(--sp-8) var(--layout-gutter) var(--sp-12);
	}

	.hero__stage {
		position: relative;
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--sp-4);
		max-width: var(--layout-max);
		margin: 0 auto;
	}

	.hero__name {
		font-family: var(--font-display);
		font-size: clamp(var(--fs-2xl), 9vw, var(--fs-3xl));
		font-weight: 700;
		letter-spacing: 0.06em;
		line-height: 0.9;
		writing-mode: vertical-rl;
		color: var(--c-ink);
		user-select: none;
	}

	.hero__name--first {
		transform: rotate(180deg);
	}

	.hero__media {
		position: relative;
	}

	.hero__callout {
		position: absolute;
		top: var(--sp-4);
		left: var(--sp-4);
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
		max-width: 15rem;
		padding: var(--sp-4);
		border: 1px solid var(--c-line);
		border-radius: var(--r-md);
		background: color-mix(in srgb, var(--c-surface) 92%, transparent);
		backdrop-filter: blur(6px);
	}

	.hero__value {
		display: flex;
		align-items: baseline;
		gap: var(--sp-2);
		font-family: var(--font-display);
		font-size: var(--fs-xl);
		font-weight: 700;
		line-height: 1;
		color: var(--c-ink);
	}

	.hero__label {
		font-family: var(--font-body);
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.hero__note {
		font-size: var(--fs-xs);
		line-height: 1.4;
		color: var(--c-ink-soft);
	}

	.hero__caption {
		padding-top: var(--sp-2);
		border-top: 1px solid var(--c-line);
		font-size: var(--fs-micro);
		letter-spacing: 0.04em;
		color: var(--c-muted);
	}

	.hero__intro {
		grid-column: 1 / -1;
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
		padding-top: var(--sp-4);
		border-top: 1px solid var(--c-line-strong);
	}

	.hero__who {
		font-family: var(--font-display);
		font-size: clamp(var(--fs-xl), 6vw, var(--fs-2xl));
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: -0.01em;
		color: var(--c-accent);
		line-height: 1.05;
	}

	.hero__role {
		font-size: var(--fs-sm);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-muted);
	}

	@media (max-width: 40rem) {
		.hero__name {
			font-size: var(--fs-xl);
		}

		.hero__callout {
			position: static;
			margin-top: var(--sp-3);
			max-width: none;
		}
	}
</style>
