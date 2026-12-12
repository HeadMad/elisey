<!-- Область статистики и календаря: сводка сезона и расписание матчей -->
<script>
	import FeatureMatchList from '$lib/svelte/features/FeatureMatchList/index.js';
	import FeatureStatSummary from '$lib/svelte/features/FeatureStatSummary/index.js';
	import UiSectionTitle from '$lib/svelte/ui/UiSectionTitle/index.js';
</script>

<section class="matchday" id="stats">
	<UiSectionTitle eyebrow="03 — сезон" title="Статистика" align="right" />
	<div class="matchday__body">
		<FeatureStatSummary />
	</div>
</section>

<section class="matchday" id="schedule">
	<UiSectionTitle eyebrow="04 — игры" title="Календарь" align="left" />
	<div class="matchday__body">
		<FeatureMatchList />
	</div>
</section>

<style>
	.matchday {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		max-width: var(--layout-max);
		margin: 0 auto;
		padding: 0 var(--layout-gutter) var(--sp-12);
	}

	.matchday__body {
		padding: var(--sp-2) 0 var(--sp-4);
	}
</style>
