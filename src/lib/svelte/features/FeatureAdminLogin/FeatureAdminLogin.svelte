<!-- Вход в админку: одно поле с PAT, свитчер запоминания и кнопка входа -->
<script>
	import { REPOSITORY } from '$lib/js/adminFiles/index.js';
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiSpinner from '$lib/svelte/ui/UiSpinner/index.js';
	import UiToggle from '$lib/svelte/ui/UiToggle/index.js';

	let token = $state(adminAuthState.token);
	// По умолчанию не запоминаем: токен живёт до закрытия вкладки.
	let remember = $state(false);

	const isLoading = $derived(adminAuthState.status === 'loading');
	const canSubmit = $derived(token.trim().length > 0 && !isLoading);

	async function submit(event) {
		event?.preventDefault?.();
		if (!canSubmit) return;
		await adminAuthState.signIn({
			token,
			owner: adminAuthState.owner || REPOSITORY.owner,
			repo: adminAuthState.repo || REPOSITORY.repo,
			branch: adminAuthState.branch || REPOSITORY.branch,
			remember
		});
	}
</script>

<UiCard padding="lg" tone="surface" elevated>
	<div class="login">
		<div class="login__intro">
			<p class="login__eyebrow">Панель управления</p>
			<h1 class="login__title">Вход по токену</h1>
			<p class="login__text">
				Вставьте fine-grained PAT с правами <strong>Contents: Read and write</strong> и
				<strong>Actions: Read and write</strong> только на этот репозиторий. Токен уходит напрямую
				в <code>api.github.com</code> и нигде не сохраняется на сервере.
			</p>
		</div>

		<form class="login__form" onsubmit={submit}>
			<UiField
				label="Personal access token"
				type="password"
				bind:value={token}
				placeholder="github_pat_…"
				hint={`Репозиторий: ${adminAuthState.owner || REPOSITORY.owner}/${adminAuthState.repo || REPOSITORY.repo}, ветка ${adminAuthState.branch || REPOSITORY.branch}.`}
			/>

			<UiToggle
				bind:checked={remember}
				label="Запомнить на устройстве"
				hint={remember ? 'Токен останется в браузере после закрытия' : 'Токен живёт до закрытия вкладки'}
			/>

			{#if adminAuthState.error}
				<UiAlert tone="danger" title="Не удалось войти">{adminAuthState.error}</UiAlert>
			{/if}

			<div class="login__actions">
				{#if isLoading}
					<UiSpinner label="Проверяем токен" />
				{:else}
					<UiButton variant="accent" size="lg" type="submit" fullWidth disabled={!canSubmit}>
						Войти в панель
					</UiButton>
				{/if}
			</div>
		</form>
	</div>
</UiCard>

<style>
	.login {
		display: flex;
		flex-direction: column;
		gap: var(--sp-6);
		max-width: 30rem;
		margin: 0 auto;
	}

	.login__intro {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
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

	.login__actions {
		display: flex;
		justify-content: stretch;
	}
</style>
