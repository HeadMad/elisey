<!-- Главный экран профиля: собирает все области сайта в единый лист -->
<script>
	import WidgetCareerPanel from '$lib/svelte/widgets/WidgetCareerPanel/index.js';
	import WidgetHero from '$lib/svelte/widgets/WidgetHero/index.js';
	import WidgetMatchDay from '$lib/svelte/widgets/WidgetMatchDay/index.js';
	import WidgetMediaPanel from '$lib/svelte/widgets/WidgetMediaPanel/index.js';
	import WidgetProfileBoard from '$lib/svelte/widgets/WidgetProfileBoard/index.js';
	import WidgetSiteFooter from '$lib/svelte/widgets/WidgetSiteFooter/index.js';
	import WidgetSiteHeader from '$lib/svelte/widgets/WidgetSiteHeader/index.js';
</script>

<div class="sheet">
	<WidgetSiteHeader />

	<main class="sheet__main">
		<WidgetHero />
		<WidgetProfileBoard />
		<WidgetCareerPanel />
		<WidgetMatchDay />
		<WidgetMediaPanel />
	</main>

	<WidgetSiteFooter />
</div>

<style>
	.sheet {
		max-width: 78rem;
		margin: var(--sp-6) auto var(--sp-10);
		background: var(--c-surface);
		border-radius: var(--r-lg);
		box-shadow: var(--shadow-soft);
		overflow: hidden;
	}

	.sheet__main {
		display: flex;
		flex-direction: column;
	}

	@media (max-width: 48rem) {
		.sheet {
			margin: 0;
			border-radius: 0;
		}
	}
</style>
