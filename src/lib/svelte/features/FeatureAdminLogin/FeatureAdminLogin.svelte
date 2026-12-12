<!-- Вход в админку: PAT, репозиторий и ветка с проверкой токена перед сохранением -->
<script>
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiSpinner from '$lib/svelte/ui/UiSpinner/index.js';
	import UiToggle from '$lib/svelte/ui/UiToggle/index.js';

	let token = $state(adminAuthState.token);
	let owner = $state(adminAuthState.owner);
	let repo = $state(adminAuthState.repo);
	let branch = $state(adminAuthState.branch);
	let remember = $state(true);

	const isLoading = $derived(adminAuthState.status === 'loading');
	const canSubmit = $derived(token.trim().length > 0 && owner.trim() && repo.trim() && !isLoading);

	async function submit(event) {
		event?.preventDefault?.();
		if (!canSubmit) return;
		await adminAuthState.signIn({ token, owner, repo, branch, remember });
	}
</script>

<UiCard padding="lg" tone="surface" elevated>
	<div class="login">
		<div class="login__intro">
			<p class="login__eyebrow">Панель управления</p>
			<h1 class="login__title">Вход по токену</h1>
			<p class="login__text">
				Токен хранится только в этом браузере (localStorage, с резервом в cookie) и уходит напрямую
				в <code>api.github.com</code>. Нужен fine-grained PAT с правами <strong>Contents: Read and write</strong>
				и <strong>Actions: Read and write</strong> лишь на этот репозиторий.
			</p>
		</div>

		<form class="login__form" onsubmit={submit}>
			<UiField
				label="Personal access token"
				type="password"
				bind:value={token}
				placeholder="github_pat_…"
				hint="Токен не попадает в репозиторий и в логи сборки."
			/>
			<div class="login__grid">
				<UiField label="Owner" bind:value={owner} />
				<UiField label="Репозиторий" bind:value={repo} />
				<UiField label="Ветка" bind:value={branch} />
			</div>
			<UiToggle bind:checked={remember} label="Запомнить на устройстве" hint="Выключите на чужом компьютере" />

			{#if adminAuthState.error}
				<UiAlert tone="danger" title="Не удалось войти">{adminAuthState.error}</UiAlert>
			{/if}

			<div class="login__actions">
				{#if isLoading}
					<UiSpinner label="Проверяем токен" />
				{:else}
					<UiButton variant="accent" size="lg" type="submit" disabled={!canSubmit}>
						Войти в панель
					</UiButton>
				{/if}
			</div>
		</form>
	</div>
</UiCard>

<style>
	.login {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: var(--sp-8);
		align-items: start;
	}

	.login__intro {
		display: flex;
		flex-direction: column;
		gap: var(--sp-3);
	}

	.login__eyebrow {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.login__title {
		font-family: var(--font-display);
		font-size: var(--fs-xl);
		font-weight: 700;
		text-transform: uppercase;
		color: var(--c-accent);
		line-height: 1.05;
	}

	.login__text {
		font-size: var(--fs-sm);
		color: var(--c-ink-soft);
		max-width: 42ch;
	}

	.login__text code {
		font-family: ui-monospace, Menlo, monospace;
		font-size: var(--fs-xs);
		background: var(--c-surface-alt);
		padding: 1px var(--sp-1);
		border-radius: var(--r-xs);
	}

	.login__form {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
	}

	.login__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
		gap: var(--sp-3);
	}

	.login__actions {
		display: flex;
		justify-content: flex-end;
	}

	@media (max-width: 48rem) {
		.login {
			grid-template-columns: 1fr;
		}
	}
</style>
