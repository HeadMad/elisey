<!-- Сетка кадров галереи с лайками и общим счётчиком -->
<script>
	import { formatNumber } from '$lib/js/formatMeasure/index.js';
	import { mediaState } from '$lib/svelte/state/mediaState/index.js';
	import UiMediaTile from '$lib/svelte/ui/UiMediaTile/index.js';
</script>

<div class="gallery">
	<ul class="gallery__grid">
		{#each mediaState.gallery as item (item.id)}
			{@const isLiked = mediaState.likedIds.includes(item.id)}
			<li class="gallery__item">
				<UiMediaTile
					caption={item.caption}
					tone={item.tone}
					badge={item.duration}
					active={isLiked}
					src={item.src ?? ''}
					type={item.type ?? 'image'}
					poster={item.poster ?? ''}
					onclick={() => mediaState.toggleLike(item.id)}
				/>
				<div class="gallery__meta">
					<span class="gallery__caption">{item.caption}</span>
					<span class="gallery__likes" class:gallery__likes--on={isLiked}>
						<span aria-hidden="true">{isLiked ? '♥' : '♡'}</span>
						{formatNumber(item.likes)}
					</span>
				</div>
			</li>
		{/each}
	</ul>

	<p class="gallery__total">Всего лайков в галерее: {formatNumber(mediaState.totalLikes)}</p>
</div>

<style>
	.gallery {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.gallery__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
		gap: var(--sp-3);
	}

	.gallery__item {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.gallery__meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sp-2);
		font-size: var(--fs-xs);
	}

	.gallery__caption {
		color: var(--c-ink-soft);
	}

	.gallery__likes {
		display: inline-flex;
		align-items: center;
		gap: var(--sp-1);
		color: var(--c-muted);
		font-variant-numeric: tabular-nums;
	}

	.gallery__likes--on {
		color: var(--c-accent);
	}

	.gallery__total {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}
</style>
