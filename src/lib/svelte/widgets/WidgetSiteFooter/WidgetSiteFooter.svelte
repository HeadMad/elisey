<!-- Подвал: карта секций, контакты игрока и вертикальный номер с фамилией -->
<script>
	import { SOCIAL_LINKS } from '$lib/js/playerSeed/index.js';
	import { profileState } from '$lib/svelte/state/profileState/index.js';
	import UiPillAction from '$lib/svelte/ui/UiPillAction/index.js';

	const sections = [
		{ title: 'Карьера', links: [{ href: '#career', label: 'Вехи' }, { href: '#profile', label: 'Профиль' }] },
		{ title: 'Статистика', links: [{ href: '#stats', label: 'Сезон' }, { href: '#schedule', label: 'Календарь' }] },
		{ title: 'Медиа', links: [{ href: '#news', label: 'Новости' }, { href: '#gallery', label: 'Галерея' }] }
	];

	const profile = $derived(profileState.profile);
	const year = new Date().getFullYear();
</script>

<footer class="footer" id="contact">
	<div class="footer__inner">
		<div class="footer__grid">
			{#each sections as section (section.title)}
				<div class="footer__column">
					<p class="footer__title">{section.title}</p>
					<ul class="footer__links">
						{#each section.links as link (link.href)}
							<li><a class="footer__link" href={link.href}>{link.label}</a></li>
						{/each}
					</ul>
				</div>
			{/each}

			<div class="footer__column">
				<p class="footer__title">Контакты</p>
				<ul class="footer__links">
					{#each SOCIAL_LINKS as social (social.id)}
						<li>
							<a class="footer__link" href={social.href} rel="noreferrer" target="_blank">
								<span class="footer__handle">{social.label}</span>
								<span class="footer__meta">{social.handle}</span>
							</a>
						</li>
					{/each}
				</ul>
				<UiPillAction label="Написать" href={SOCIAL_LINKS[0].href} />
			</div>

			<div class="footer__mark" aria-hidden="true">
				<span class="footer__number">{profile.number}</span>
				<span class="footer__stamp">{profile.latinLast}</span>
			</div>
		</div>

		<div class="footer__bottom">
			<p>© {year} {profile.displayName}. Личный профиль игрока в волейбол.</p>
			<p>{profile.club} · {profile.city}</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		padding: var(--sp-10) var(--layout-gutter) var(--sp-6);
		background: var(--c-surface);
		border-top: 1px solid var(--c-line);
	}

	.footer__inner {
		display: flex;
		flex-direction: column;
		gap: var(--sp-8);
		max-width: var(--layout-max);
		margin: 0 auto;
	}

	.footer__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: var(--sp-6);
	}

	.footer__column {
		display: flex;
		flex-direction: column;
		gap: var(--sp-2);
		align-items: flex-start;
	}

	.footer__title {
		font-size: var(--fs-micro);
		font-weight: 700;
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--c-ink);
	}

	.footer__links {
		display: flex;
		flex-direction: column;
		gap: var(--sp-1);
	}

	.footer__link {
		display: inline-flex;
		flex-direction: column;
		font-size: var(--fs-xs);
		color: var(--c-ink-soft);
		transition: color var(--dur-fast) var(--ease);
	}

	.footer__link:hover {
		color: var(--c-accent);
	}

	.footer__meta {
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}

	.footer__mark {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: var(--sp-2);
	}

	.footer__number {
		font-family: var(--font-display);
		font-size: var(--fs-2xl);
		font-weight: 700;
		color: var(--c-accent);
		line-height: 1;
	}

	.footer__stamp {
		font-family: var(--font-display);
		font-size: var(--fs-xs);
		letter-spacing: 0.12em;
		writing-mode: vertical-rl;
		color: var(--c-muted);
	}

	.footer__bottom {
		display: flex;
		justify-content: space-between;
		gap: var(--sp-4);
		padding-top: var(--sp-4);
		border-top: 1px solid var(--c-line);
		font-size: var(--fs-micro);
		color: var(--c-muted);
	}
</style>
