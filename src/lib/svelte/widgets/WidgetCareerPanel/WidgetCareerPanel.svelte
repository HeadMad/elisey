<!-- Область карьеры: лента вех и таблица клубной истории под общим заголовком -->
<script>
	import FeatureCareerTimeline from '$lib/svelte/features/FeatureCareerTimeline/index.js';
	import FeatureClubHistory from '$lib/svelte/features/FeatureClubHistory/index.js';
	import UiSectionTitle from '$lib/svelte/ui/UiSectionTitle/index.js';
</script>

<section class="career" id="career">
	<UiSectionTitle eyebrow="01 — путь" title="Карьера" align="right" />

	<div class="career__body">
		<FeatureCareerTimeline />
	</div>

	<UiSectionTitle eyebrow="02 — команды" title="Клубы" align="left" rule={false} />

	<div class="career__body">
		<FeatureClubHistory />
	</div>
</section>

<style>
	.career {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		max-width: var(--layout-max);
		margin: 0 auto;
		padding: 0 var(--layout-gutter) var(--sp-12);
	}

	.career__body {
		padding: var(--sp-2) 0 var(--sp-6);
	}
</style>
