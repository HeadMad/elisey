<!-- Главная страница профиля игрока в волейбол; собирает PageHome и метаданные. -->
<script>
	import PageHome from '$lib/svelte/pages/PageHome/index.js';
</script>

<svelte:head>
	<title>Елисей Малаев — доигровщик, профиль игрока</title>
	<meta
		name="description"
		content="Профиль волейболиста Елисея Малаева: карьера, антропометрия, статистика сезона, календарь матчей и медиа."
	/>
	<meta property="og:title" content="Елисей Малаев — профиль игрока" />
	<meta property="og:type" content="profile" />
	<meta name="theme-color" content="#8c1d33" />
</svelte:head>

<PageHome />
