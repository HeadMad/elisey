<!-- Медийная область: новости с фильтром и галерея кадров -->
<script>
	import FeatureGalleryGrid from '$lib/svelte/features/FeatureGalleryGrid/index.js';
	import FeatureNewsFeed from '$lib/svelte/features/FeatureNewsFeed/index.js';
	import UiSectionTitle from '$lib/svelte/ui/UiSectionTitle/index.js';
</script>

<section class="media" id="news">
	<UiSectionTitle eyebrow="05 — пресса" title="Новости" align="right" />
	<div class="media__body">
		<FeatureNewsFeed />
	</div>
</section>

<section class="media" id="gallery">
	<UiSectionTitle eyebrow="06 — видео" title="Галерея" align="left" />
	<div class="media__body">
		<FeatureGalleryGrid />
	</div>
</section>

<style>
	.media {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
		max-width: var(--layout-max);
		margin: 0 auto;
		padding: 0 var(--layout-gutter) var(--sp-12);
	}

	.media__body {
		padding: var(--sp-2) 0;
	}
</style>
