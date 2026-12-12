<!-- Библиотека кадров: превью, подписи и удаление записи вместе с файлом -->
<script>
	import { base } from '$app/paths';
	import { assetUrl } from '$lib/js/assetUrl/index.js';
	import { galleryOf, removeFromGallery } from '$lib/js/mediaCatalog/index.js';
	import { adminDataState } from '$lib/svelte/state/adminDataState/index.js';
	import { adminMediaState } from '$lib/svelte/state/adminMediaState/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';

	const items = $derived(galleryOf(adminDataState.text('media')));

	function remove(id) {
		const result = removeFromGallery(adminDataState.text('media'), id);
		adminDataState.setText('media', result.text);
		if (result.removedSrc && !result.stillUsed) {
			adminMediaState.markDelete(`static${result.removedSrc}`);
		}
	}
</script>

<section class="library">
	<header class="library__head">
		<h2 class="library__title">Библиотека</h2>
		<span class="library__count">{items.length} кадров</span>
	</header>

	{#if items.length === 0}
		<p class="library__empty">Галерея пуста — загрузите первые файлы выше.</p>
	{:else}
		<ul class="library__grid">
			{#each items as item (item.id)}
				<li class="library__item">
					<div class="library__preview">
						{#if item.src && item.type === 'video'}
							<video
								class="library__video"
								src={assetUrl(base, item.src)}
								poster={item.poster ? assetUrl(base, item.poster) : undefined}
								muted
								loop
								playsinline
								controls
								preload="metadata"
								aria-label={item.caption}
							></video>
						{:else if item.src}
							<img src={assetUrl(base, item.src)} alt={item.caption} loading="lazy" decoding="async" />
						{:else}
							<span class="library__placeholder" aria-hidden="true"></span>
						{/if}
					</div>
					<div class="library__meta">
						<span class="library__caption">{item.caption}</span>
						<span class="library__src">{item.src || 'файл не привязан'}</span>
					</div>
					<div class="library__actions">
						{#if !item.src}
							<UiBadge tone="idle">заглушка</UiBadge>
						{:else if item.type === 'video'}
							<UiBadge tone="ok">видео</UiBadge>
						{/if}
						<UiButton variant="danger" size="sm" onclick={() => remove(item.id)}>Удалить</UiButton>
					</div>
				</li>
			{/each}
		</ul>
	{/if}

	{#if adminMediaState.deletePaths.length > 0}
		<p class="library__pending">
			К удалению при публикации: {adminMediaState.deletePaths.length} файл(ов).
		</p>
	{/if}
</section>

<style>
	.library {
		display: flex;
		flex-direction: column;
		gap: var(--sp-3);
	}

	.library__head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--sp-3);
	}

	.library__title {
		font-family: var(--font-display);
		font-size: var(--fs-lg);
		font-weight: 700;
		text-transform: uppercase;
	}

	.library__count {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}

	.library__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: var(--sp-3);
	}

	.library__item {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
		padding: var(--sp-2);
		border: 1px solid var(--c-line);
		border-radius: var(--r-md);
		background: var(--c-surface);
	}

	.library__preview {
		position: relative;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border-radius: var(--r-sm);
		background: var(--c-surface-alt);
	}

	.library__video {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.library__preview img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.library__placeholder {
		display: block;
		width: 100%;
		height: 100%;
		background: repeating-linear-gradient(
			-45deg,
			var(--c-surface-alt),
			var(--c-surface-alt) var(--sp-2),
			var(--c-line) var(--sp-2),
			var(--c-line) var(--sp-4)
		);
	}

	.library__meta {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}

	.library__caption {
		font-size: var(--fs-sm);
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.library__src {
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-micro);
		color: var(--c-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.library__actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sp-2);
	}

	.library__empty,
	.library__pending {
		font-size: var(--fs-xs);
		color: var(--c-muted);
	}
</style>
