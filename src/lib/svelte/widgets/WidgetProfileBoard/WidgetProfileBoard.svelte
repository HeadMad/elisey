<!-- Карточка игрока: портрет, амплуа, антропометрия и вход в редактирование -->
<script>
	import { formatNumber } from '$lib/js/formatMeasure/index.js';
	import { profileState } from '$lib/svelte/state/profileState/index.js';
	import FeatureProfileEditor from '$lib/svelte/features/FeatureProfileEditor/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiPortrait from '$lib/svelte/ui/UiPortrait/index.js';
	import UiStatTile from '$lib/svelte/ui/UiStatTile/index.js';

	const profile = $derived(profileState.profile);

	const measures = $derived([
		{ label: 'Рост, см', value: profile.height },
		{ label: 'Вес, кг', value: profile.weight },
		{ label: 'Съём, см', value: profile.spike },
		{ label: 'Блок, см', value: profile.block }
	]);
</script>

<section class="board" id="profile">
	<UiCard padding="md">
		<div class="board__grid">
			<UiPortrait
				ratio="tall"
				number={profile.number}
				initials={profileState.initials}
				caption={profile.club}
				tone="night"
				src={profile.photo ?? ''}
				alt={profile.displayName}
			/>

			<div class="board__text">
				<p class="board__eyebrow">{profile.city} · {profile.born}</p>
				<h2 class="board__name">{profile.displayName}</h2>
				<p class="board__position">{profile.position}</p>
				<p class="board__bio">{profile.bio}</p>
				<FeatureProfileEditor />
			</div>

			<div class="board__stats">
				{#each measures as measure (measure.label)}
					<UiStatTile value={formatNumber(measure.value)} label={measure.label} tone="neutral" />
				{/each}
			</div>
		</div>
	</UiCard>
</section>

<style>
	.board {
		max-width: var(--layout-max);
		margin: 0 auto;
		padding: 0 var(--layout-gutter) var(--sp-12);
	}

	.board__grid {
		display: grid;
		grid-template-columns: minmax(0, 16rem) minmax(0, 1fr);
		gap: var(--sp-6);
	}

	.board__text {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.board__eyebrow {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.board__name {
		font-family: var(--font-display);
		font-size: var(--fs-xl);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: -0.01em;
		color: var(--c-accent);
		line-height: 1.05;
	}

	.board__position {
		font-size: var(--fs-sm);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.board__bio {
		max-width: 46ch;
		margin: var(--sp-2) 0 var(--sp-3);
		font-size: var(--fs-sm);
		color: var(--c-ink-soft);
	}

	.board__stats {
		grid-column: 2;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
		gap: var(--sp-2);
		align-self: start;
	}

	@media (max-width: 48rem) {
		.board__grid {
			grid-template-columns: 1fr;
		}

		.board__stats {
			grid-column: 1;
		}
	}
</style>
