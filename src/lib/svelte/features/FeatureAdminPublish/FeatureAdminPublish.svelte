<!-- Публикация: список изменений, коммит одним заходом и статус запущенного деплоя -->
<script>
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import { adminDataState } from '$lib/svelte/state/adminDataState/index.js';
	import { adminMediaState } from '$lib/svelte/state/adminMediaState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiSpinner from '$lib/svelte/ui/UiSpinner/index.js';

	const WORKFLOW = 'deploy.yml';

	let message = $state('content: обновление данных профиля');
	let state = $state('idle');
	let error = $state('');
	let notice = $state('');
	let run = $state(null);
	let commitSha = $state('');

	const dirty = $derived(adminDataState.dirtyKeys);
	const invalid = $derived(adminDataState.invalidKeys);
	const uploads = $derived(adminMediaState.readyFiles());
	const deletes = $derived(adminMediaState.deletePaths);
	const total = $derived(dirty.length + uploads.length + deletes.length);
	const canPublish = $derived(total > 0 && invalid.length === 0 && state !== 'working');

	async function publish() {
		const client = adminAuthState.client;
		if (!client || !canPublish) return;
		state = 'working';
		error = '';
		notice = '';
		try {
			const files = [
				...adminDataState.pendingFiles(),
				...uploads.map((file) => ({ path: file.path, base64: file.base64 })),
				...deletes.map((path) => ({ path, delete: true }))
			];
			const commit = await client.commitFiles({ files, message });
			commitSha = commit.sha;
			adminDataState.markSaved();
			adminMediaState.clear();
			adminMediaState.clearDeletes();
			state = 'done';
			notice = `Коммит ${commit.sha.slice(0, 7)} отправлен. GitHub Actions собирает сайт.`;
			await checkRun();
		} catch (cause) {
			state = 'error';
			error = cause instanceof Error ? cause.message : 'Коммит не удался.';
		}
	}

	async function checkRun() {
		const client = adminAuthState.client;
		if (!client) return;
		try {
			run = await client.latestRun(WORKFLOW);
		} catch {
			run = null;
		}
	}

	async function redeploy() {
		const client = adminAuthState.client;
		if (!client) return;
		state = 'working';
		error = '';
		try {
			await client.dispatchWorkflow(WORKFLOW);
			notice = 'Деплой запущен вручную. Через минуту появится новый прогон.';
			state = 'done';
			setTimeout(checkRun, 4000);
		} catch (cause) {
			state = 'error';
			error = cause instanceof Error ? cause.message : 'Не удалось запустить workflow.';
		}
	}
</script>

<UiCard padding="md" tone="surface">
	<div class="publish">
		<header class="publish__head">
			<div>
				<h2 class="publish__title">Публикация</h2>
				<p class="publish__text">
					Файлы данных, загруженные изображения и удаления уходят одним атомарным коммитом.
					Пуш запускает <code>deploy.yml</code>: сайт пересобирается в статику и уходит на
					elisey.headmad.ru.
				</p>
			</div>
			<UiBadge tone={total > 0 ? 'accent' : 'neutral'}>{total} изменений</UiBadge>
		</header>

		<ul class="publish__list">
			{#each dirty as key (key)}
				<li>
					<span class="publish__dot publish__dot--data" aria-hidden="true"></span>
					<span class="publish__name">{adminDataState.record(key)?.title}</span>
					<span class="publish__path">{adminDataState.record(key)?.path}</span>
				</li>
			{/each}
			{#each uploads as file (file.path)}
				<li>
					<span class="publish__dot publish__dot--media" aria-hidden="true"></span>
					<span class="publish__name">{file.name}</span>
					<span class="publish__path">
						{file.path}{file.isHeic ? ' · будет пережат в WebP' : ''}{file.kind === 'video' ? ' · будет перекодировано в MP4' : ''}
					</span>
				</li>
			{/each}
			{#each deletes as path (path)}
				<li>
					<span class="publish__dot publish__dot--delete" aria-hidden="true"></span>
					<span class="publish__name">Удаление файла</span>
					<span class="publish__path">{path}</span>
				</li>
			{/each}
			{#if total === 0}
				<li class="publish__empty">Нет изменений: правьте JSON или загрузите медиа.</li>
			{/if}
		</ul>

		<UiField label="Сообщение коммита" bind:value={message} hint="Conventional Commits: content, feat, fix, chore." />

		{#if invalid.length > 0}
			<UiAlert tone="danger" title="Есть невалидный JSON">
				Исправьте {invalid.map((key) => adminDataState.record(key)?.title).join(', ')} — публикация
				заблокирована, чтобы не сломать сборку.
			</UiAlert>
		{/if}

		{#if error}
			<UiAlert tone="danger" title="Ошибка публикации">{error}</UiAlert>
		{/if}

		{#if notice}
			<UiAlert tone="ok" title="Готово">{notice}</UiAlert>
		{/if}

		<div class="publish__actions">
			{#if state === 'working'}
				<UiSpinner label="Отправляем в GitHub" />
			{:else}
				<UiButton variant="accent" disabled={!canPublish} onclick={publish}>Опубликовать и задеплоить</UiButton>
			{/if}
			<UiButton variant="ghost" size="sm" onclick={redeploy}>Перезапустить деплой</UiButton>
			<UiButton variant="danger" size="sm" disabled={dirty.length === 0} onclick={() => adminDataState.revertAll()}>
				Откатить всё
			</UiButton>
		</div>

		{#if run}
			<div class="publish__run">
				<span class="publish__run-label">Последний прогон</span>
				<UiBadge tone={run.conclusion === 'success' ? 'ok' : run.conclusion ? 'accent' : 'idle'}>
					{run.conclusion ?? run.status}
				</UiBadge>
				<span class="publish__run-sha">{run.sha?.slice(0, 7)}</span>
				<a class="publish__link" href={run.url} target="_blank" rel="noreferrer">Открыть в Actions ↗</a>
				<UiButton variant="quiet" size="sm" onclick={checkRun}>Обновить</UiButton>
			</div>
		{:else}
			<UiButton variant="quiet" size="sm" onclick={checkRun}>Показать последний прогон</UiButton>
		{/if}

		{#if commitSha}
			<p class="publish__sha">Коммит: {commitSha.slice(0, 7)}</p>
		{/if}
	</div>
</UiCard>

<style>
	.publish {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.publish__head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--sp-4);
	}

	.publish__title {
		font-family: var(--font-display);
		font-size: var(--fs-lg);
		font-weight: 700;
		text-transform: uppercase;
	}

	.publish__text {
		margin-top: var(--sp-1);
		max-width: 60ch;
		font-size: var(--fs-sm);
		color: var(--c-ink-soft);
	}

	.publish__text code {
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-xs);
		background: var(--c-surface-alt);
		padding: 1px var(--sp-1);
		border-radius: var(--r-xs);
	}

	.publish__list {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
		padding: var(--sp-2) 0;
		border-block: 1px solid var(--c-line);
	}

	.publish__list li {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--sp-2);
		font-size: var(--fs-sm);
	}

	.publish__dot {
		width: var(--sp-2);
		height: var(--sp-2);
		border-radius: var(--r-pill);
		background: var(--c-accent);
	}

	.publish__dot--media {
		background: var(--c-ok);
	}

	.publish__dot--delete {
		background: var(--c-muted);
	}

	.publish__name {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.publish__path {
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-micro);
		color: var(--c-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.publish__empty {
		grid-template-columns: 1fr;
		color: var(--c-muted);
	}

	.publish__actions {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
		flex-wrap: wrap;
	}

	.publish__run {
		display: flex;
		align-items: center;
		gap: var(--sp-2);
		flex-wrap: wrap;
		padding-top: var(--sp-2);
		border-top: 1px solid var(--c-line);
		font-size: var(--fs-xs);
	}

	.publish__run-label {
		color: var(--c-muted);
	}

	.publish__run-sha,
	.publish__sha {
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}

	.publish__link {
		color: var(--c-accent);
		text-decoration: underline;
		text-underline-offset: 2px;
	}
</style>
