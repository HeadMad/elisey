<!-- Каркас админки: шапка с репозиторием, выход и шлюз входа по токену -->
<script>
	import { onMount } from 'svelte';
	import { adminAuthState } from '$lib/svelte/state/adminAuthState/index.js';
	import FeatureAdminLogin from '$lib/svelte/features/FeatureAdminLogin/index.js';
	import UiBadge from '$lib/svelte/ui/UiBadge/index.js';
	import UiButton from '$lib/svelte/ui/UiButton/index.js';

	let { children } = $props();

	onMount(() => {
		if (adminAuthState.isAuthenticated) adminAuthState.refresh();
	});
</script>

<div class="shell">
	<header class="shell__head">
		<div class="shell__brand">
			<span class="shell__mark">11</span>
			<div class="shell__titles">
				<p class="shell__eyebrow">Админка профиля</p>
				<h1 class="shell__title">
					{#if adminAuthState.isAuthenticated}
						{adminAuthState.owner}/{adminAuthState.repo} · {adminAuthState.branch}
					{:else}
						Доступ по токену
					{/if}
				</h1>
			</div>
		</div>

		<div class="shell__tools">
			{#if adminAuthState.user}
				<UiBadge tone="neutral">{adminAuthState.user}</UiBadge>
			{/if}
			<a class="shell__link" href="/">На сайт ↗</a>
			{#if adminAuthState.isAuthenticated}
				<UiButton variant="ghost" size="sm" onclick={() => adminAuthState.signOut()}>Выйти</UiButton>
			{/if}
		</div>
	</header>

	<main class="shell__body">
		{#if adminAuthState.isAuthenticated}
			{@render children?.()}
		{:else}
			<FeatureAdminLogin />
		{/if}
	</main>
</div>

<style>
	.shell {
		display: flex;
		flex-direction: column;
		gap: var(--sp-6);
		max-width: 82rem;
		margin: 0 auto;
		padding: var(--sp-6) var(--layout-gutter) var(--sp-12);
	}

	.shell__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sp-4);
		flex-wrap: wrap;
		padding-bottom: var(--sp-4);
		border-bottom: 1px solid var(--c-line);
	}

	.shell__brand {
		display: flex;
		align-items: center;
		gap: var(--sp-3);
	}

	.shell__mark {
		display: grid;
		place-items: center;
		width: var(--sp-10);
		height: var(--sp-10);
		border-radius: var(--r-md);
		background: var(--c-accent);
		color: var(--c-on-accent);
		font-family: var(--font-display);
		font-size: var(--fs-md);
		font-weight: 700;
	}

	.shell__titles {
		display: flex;
		flex-direction: column;
	}

	.shell__eyebrow {
		font-size: var(--fs-micro);
		font-weight: 600;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-muted);
	}

	.shell__title {
		font-family: var(--font-display);
		font-size: var(--fs-md);
		font-weight: 700;
		letter-spacing: 0.01em;
	}

	.shell__tools {
		display: flex;
		align-items: center;
		gap: var(--sp-3);
		flex-wrap: wrap;
	}

	.shell__link {
		font-size: var(--fs-xs);
		color: var(--c-ink-soft);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.shell__link:hover {
		color: var(--c-accent);
	}

	.shell__body {
		display: flex;
		flex-direction: column;
		gap: var(--sp-5);
	}
</style>
