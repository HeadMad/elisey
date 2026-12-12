<!-- Лента новостей с фильтром по тегу и заглушкой пустого результата -->
<script>
	import { mediaState } from '$lib/svelte/state/mediaState/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';
</script>

<div class="news">
	<div class="news__filters">
		{#each mediaState.tags as tag (tag)}
			<UiPillAction
				label={tag}
				arrow={false}
				active={mediaState.activeTag === tag}
				onclick={() => mediaState.setTag(tag)}
			/>
		{/each}
	</div>

	{#if mediaState.news.length === 0}
		<p class="news__empty">По этому тегу пока нет публикаций.</p>
	{:else}
		<ul class="news__list">
			{#each mediaState.news as item (item.id)}
				<li class="news__item news__item--{item.tone}">
					<UiBadge tone="neutral">{item.tag}</UiBadge>
					<p class="news__title">{item.title}</p>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.news {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.news__filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sp-1);
	}

	.news__list {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--sp-3);
	}

	.news__item {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: var(--sp-2);
		min-height: 9rem;
		padding: var(--sp-4);
		border-radius: var(--r-md);
		color: var(--c-surface);
	}

	.news__item--rose {
		background: linear-gradient(150deg, var(--c-accent) 0%, var(--c-accent-strong) 100%);
	}

	.news__item--night {
		background: linear-gradient(150deg, var(--c-ink) 0%, var(--c-ink-soft) 100%);
	}

	.news__item--sand {
		background: linear-gradient(150deg, var(--c-accent-soft) 0%, var(--c-muted) 120%);
	}

	.news__title {
		font-size: var(--fs-base);
		font-weight: 600;
		line-height: 1.3;
	}

	.news__empty {
		font-size: var(--fs-sm);
		color: var(--c-muted);
	}
</style>
