<!-- Загрузка медиа: очередь, подписи, HEIC-предупреждение и добавление кадров в media.json -->
<script>
	import { appendToGallery } from '$lib/js/mediaCatalog/index.js';
	import { humanSize, MAX_IMAGE_BYTES, MAX_VIDEO_BYTES } from '$lib/js/mediaKind/index.js';
	import { adminDataState } from '$lib/svelte/state/adminDataState/index.js';
	import { adminMediaState } from '$lib/svelte/state/adminMediaState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiDropzone from '$lib/svelte/ui/UiDropzone/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';

	const TONES = ['rose', 'night', 'sand', 'stone'];
	const queue = $derived(adminMediaState.queue);
	const ready = $derived(queue.filter((item) => item.status === 'ready'));
	const attached = $derived(ready.filter((item) => item.attached));
	const pendingAttach = $derived(ready.filter((item) => !item.attached));

	function handleFiles(files) {
		adminMediaState.add(files);
		adminMediaState.prepare();
	}

	/** Дописывает кадры в черновик media.json; коммит делает панель публикации. */
	function attach() {
		let text = adminDataState.text('media');
		const ids = [];
		pendingAttach.forEach((item, index) => {
			text = appendToGallery(text, {
				id: item.id,
				caption: item.caption || item.originalName,
				tone: TONES[index % TONES.length],
				duration: '',
				likes: 0,
				src: item.src
			});
			ids.push(item.id);
		});
		adminDataState.setText('media', text);
		adminMediaState.markAttached(ids);
	}
</script>

<section class="uploader">
	<UiDropzone
		label="Перетащите фото или видео"
		hint={`Фото: JPG, PNG, WebP, AVIF, HEIC/HEIF до ${humanSize(MAX_IMAGE_BYTES)}. Видео: MOV, MP4, M4V, WebM до ${humanSize(MAX_VIDEO_BYTES)}.`}
		accept="image/*,video/*,.heic,.heif,.mov,.m4v"
		onfiles={handleFiles}
	/>

	{#if queue.length > 0}
		<ul class="uploader__list">
			{#each queue as item (item.id)}
				<li class="uploader__item" class:uploader__item--error={item.status === 'error'}>
					<div class="uploader__info">
						<span class="uploader__name">{item.originalName}</span>
						<span class="uploader__meta">
							{item.sizeLabel} · {adminMediaState.extensionLabel(item)}
							{item.isHeic ? ' · HEIC' : ''}
						</span>
						{#if item.error}<span class="uploader__error">{item.error}</span>{/if}
					</div>

					{#if item.status === 'ready'}
						<div class="uploader__caption">
							<UiField
								label="Подпись"
								value={item.caption}
								oninput={(event) => adminMediaState.setCaption(item.id, event.currentTarget.value)}
							/>
						</div>
					{/if}

					<div class="uploader__status">
						{#if item.attached}
							<UiBadge tone="ok">в публикации</UiBadge>
						{:else if item.status === 'error'}
							<UiBadge tone="accent">пропущен</UiBadge>
						{:else if item.status === 'reading'}
							<UiBadge tone="idle">читаем</UiBadge>
						{:else}
							<UiBadge tone="neutral">готов</UiBadge>
						{/if}
						<UiButton variant="danger" size="sm" onclick={() => adminMediaState.remove(item.id)}>
							Убрать
						</UiButton>
					</div>
				</li>
			{/each}
		</ul>
	{/if}

	{#if attached.some((item) => item.isHeic)}
		<UiAlert tone="warn" title="HEIC будет пережат при деплое">
			Файлы {attached.filter((item) => item.isHeic).length} шт. уже попали в каталог как есть:
			GitHub Actions сконвертирует их в WebP, обновит ссылки в media.json и закоммитит результат.
		</UiAlert>
	{/if}

	{#if attached.some((item) => item.kind === 'video' && /\.(mov|m4v)$/i.test(item.name))}
		<UiAlert tone="warn" title="Видео будет перекодировано при деплое">
			MOV/M4V с телефона обычно содержат HEVC, который не играет в Chrome и Firefox.
			GitHub Actions пережмёт их в H.264 MP4, снимет постер WebP, подставит длительность
			и обновит media.json.
		</UiAlert>
	{/if}

	<div class="uploader__actions">
		<UiButton variant="accent" size="sm" disabled={pendingAttach.length === 0} onclick={attach}>
			Добавить в каталог{ pendingAttach.length ? ` (${pendingAttach.length})` : '' }
		</UiButton>
		<UiButton variant="ghost" size="sm" disabled={queue.length === 0} onclick={() => adminMediaState.clear()}>
			Очистить очередь
		</UiButton>
	</div>
</section>

<style>
	.uploader {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.uploader__list {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
	}

	.uploader__item {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--sp-3);
		padding: var(--sp-3);
		border: 1px solid var(--c-line);
		border-radius: var(--r-sm);
		background: var(--c-surface);
	}

	.uploader__item--error {
		border-color: var(--c-accent-soft);
		background: color-mix(in srgb, var(--c-accent) 6%, var(--c-surface));
	}

	.uploader__info {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}

	.uploader__name {
		font-size: var(--fs-sm);
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.uploader__meta {
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}

	.uploader__error {
		font-size: var(--fs-micro);
		color: var(--c-accent);
	}

	.uploader__status {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
	}

	.uploader__actions {
		display: flex;
		gap: var(--sp-2);
		flex-wrap: wrap;
	}

	@media (max-width: 46rem) {
		.uploader__item {
			grid-template-columns: 1fr;
		}
	}
</style>
