<!-- Рабочая область: вкладки по JSON-файлам, библиотека медиа и панель публикации -->
<script>
	import { DATA_FILES } from '$lib/js/adminFiles/index.js';
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import { adminDataState } from '$lib/svelte/state/adminDataState/index.js';
	import FeatureAdminPublish from '$lib/svelte/features/FeatureAdminPublish/index.js';
	import FeatureJsonEditor from '$lib/svelte/features/FeatureJsonEditor/index.js';
	import FeatureMediaLibrary from '$lib/svelte/features/FeatureMediaLibrary/index.js';
	import FeatureMediaUploader from '$lib/svelte/features/FeatureMediaUploader/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';
	import UiSpinner from '$lib/svelte/ui/UiSpinner/index.js';

	const TABS = [
		...DATA_FILES.map((file) => ({ key: file.key, label: file.title })),
		{ key: 'library', label: 'Файлы медиа' },
		{ key: 'publish', label: 'Публикация' }
	];

	let active = $state(DATA_FILES[0]?.key ?? 'profile');
	let attempted = $state(false);

	const isLoading = $derived(adminDataState.status === 'loading');

	$effect(() => {
		if (attempted || !adminAuthState.client) return;
		attempted = true;
		adminDataState.load(adminAuthState.client);
	});

	async function reload() {
		if (!adminAuthState.client) return;
		await adminDataState.load(adminAuthState.client);
	}
</script>

<section class="workspace">
	<nav class="workspace__tabs" aria-label="Разделы админки">
		{#each TABS as tab (tab.key)}
			<UiPillAction
				label={tab.label}
				arrow={false}
				active={active === tab.key}
				onclick={() => (active = tab.key)}
			/>
		{/each}
		<div class="workspace__tabs-tail">
			{#if adminDataState.hasChanges}
				<span class="workspace__dirty">{adminDataState.dirtyKeys.length} к публикации</span>
			{/if}
			<UiButton variant="quiet" size="sm" disabled={isLoading} onclick={reload}>Перечитать</UiButton>
		</div>
	</nav>

	{#if adminDataState.status === 'error'}
		<UiAlert tone="danger" title="Не удалось прочитать данные">
			{adminDataState.error}
		</UiAlert>
	{:else if adminDataState.status === 'partial'}
		<UiAlert tone="warn" title="Часть файлов недоступна">{adminDataState.error}</UiAlert>
	{/if}

	<div class="workspace__body">
		{#if isLoading}
			<UiSpinner label="Читаем файлы из репозитория" size="lg" />
		{:else if active === 'publish'}
			<FeatureAdminPublish />
		{:else if active === 'library'}
			<FeatureMediaUploader />
			<FeatureMediaLibrary />
		{:else}
			<FeatureJsonEditor fileKey={active} />
		{/if}
	</div>
</section>

<style>
	.workspace {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.workspace__tabs {
		display: flex;
		align-items: center;
		gap: var(--sp-1);
		flex-wrap: wrap;
		padding-bottom: var(--sp-3);
		border-bottom: 1px solid var(--c-line);
	}

	.workspace__tabs-tail {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
		margin-left: auto;
	}

	.workspace__dirty {
		font-size: var(--fs-xs);
		color: var(--c-accent);
	}

	.workspace__body {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
	}
</style>
