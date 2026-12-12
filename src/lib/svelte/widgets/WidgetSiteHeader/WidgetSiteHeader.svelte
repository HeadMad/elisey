<!-- Верхняя панель: номер игрока, навигация по секциям и переключение темы -->
<script>
	import { profileState } from '$lib/svelte/state/profileState/index.js';
	import { themeState } from '$lib/svelte/state/themeState/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';
	import UiToggle from '$lib/svelte/ui/UiToggle/index.js';

	const navItems = [
		{ href: '#hero', label: 'Главная' },
		{ href: '#career', label: 'Карьера' },
		{ href: '#stats', label: 'Статистика' },
		{ href: '#schedule', label: 'Календарь' },
		{ href: '#news', label: 'Новости' },
		{ href: '#gallery', label: 'Галерея' }
	];
</script>

<header class="header">
	<div class="header__inner">
		<span class="header__number">{profileState.profile.number}</span>

		<nav class="header__nav" aria-label="Основная навигация">
			<ul class="header__list">
				{#each navItems as item (item.href)}
					<li><a class="header__link" href={item.href}>{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="header__tools">
			<UiToggle
				checked={themeState.isDark}
				label="Тёмная тема"
				onchange={() => themeState.toggle()}
			/>
			<UiPillAction label="Контакты" href="#contact" />
		</div>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		padding: var(--sp-3) var(--layout-gutter);
		background: color-mix(in srgb, var(--c-surface) 88%, transparent);
		border-bottom: 1px solid var(--c-line);
		backdrop-filter: blur(10px);
	}

	.header__inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sp-4);
		max-width: var(--layout-max);
		margin: 0 auto;
	}

	.header__number {
		font-family: var(--font-display);
		font-size: var(--fs-md);
		font-weight: 700;
		letter-spacing: 0.04em;
	}

	.header__nav {
		flex: 1;
		display: flex;
		justify-content: center;
	}

	.header__list {
		display: flex;
		align-items: center;
		gap: var(--sp-1);
		padding: var(--sp-1);
		border: 1px solid var(--c-line);
		border-radius: var(--r-pill);
		background: var(--c-surface);
	}

	.header__link {
		display: inline-block;
		padding: var(--sp-1) var(--sp-3);
		border-radius: var(--r-pill);
		font-size: var(--fs-xs);
		font-weight: 500;
		color: var(--c-ink-soft);
		white-space: nowrap;
		transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
	}

	.header__link:hover {
		background: var(--c-accent-wash);
		color: var(--c-accent);
	}

	.header__tools {
		display: flex;
		align-items: center;
		gap: var(--sp-3);
	}

	@media (max-width: 62rem) {
		.header__nav {
			display: none;
		}
	}
</style>
