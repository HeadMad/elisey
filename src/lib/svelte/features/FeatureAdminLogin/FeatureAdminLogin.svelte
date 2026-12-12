<!-- Вход в админку: одно поле секретного кода, свитчер запоминания и кнопка входа -->
<script>
	import { REPOSITORY } from '$lib/js/adminFiles/index.js';
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import UiAlert from '$lib/svelte/ui/UiAlert/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';
	import UiCard from '$lib/svelte/ui/UiCard/index.js';
	import UiField from '$lib/svelte/ui/UiField/index.js';
	import UiSpinner from '$lib/svelte/ui/UiSpinner/index.js';
	import UiToggle from '$lib/svelte/ui/UiToggle/index.js';

	let code = $state('');
	// По умолчанию не запоминаем: сессия живёт до закрытия вкладки.
	let remember = $state(false);
	let rejected = $state(false);

	const isLoading = $derived(adminAuthState.status === 'loading');
	const canSubmit = $derived(code.trim().length > 0 && !isLoading);

	async function submit(event) {
		event?.preventDefault?.();
		if (!canSubmit) return;
		rejected = false;
		const ok = await adminAuthState.signIn({
			token: code.trim(),
			owner: adminAuthState.owner || REPOSITORY.owner,
			repo: adminAuthState.repo || REPOSITORY.repo,
			branch: adminAuthState.branch || REPOSITORY.branch,
			remember
		});
		if (!ok) {
			// Причина остаётся в консоли: форма не пересказывает внутренности доступа.
			console.warn('admin sign-in failed:', adminAuthState.error);
			rejected = true;
		}
	}
</script>

<UiCard padding="lg" tone="surface" elevated>
	<form class="login" onsubmit={submit}>
		<UiField
			label="Секретный код администратора"
			type="password"
			bind:value={code}
			placeholder="Код"
		/>

		<UiToggle bind:checked={remember} label="Запомнить на этом устройстве" />

		{#if rejected}
			<UiAlert tone="danger">Код не подошёл. Попробуйте ещё раз.</UiAlert>
		{/if}

		<div class="login__actions">
			{#if isLoading}
				<UiSpinner label="Проверяем" />
			{:else}
				<UiButton variant="accent" size="lg" type="submit" fullWidth disabled={!canSubmit}>
					Войти
				</UiButton>
			{/if}
		</div>
	</form>
</UiCard>

<style>
	.login {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		width: 100%;
		max-width: 24rem;
		margin: 0 auto;
	}

	.login__actions {
		display: flex;
		justify-content: stretch;
	}
</style>
