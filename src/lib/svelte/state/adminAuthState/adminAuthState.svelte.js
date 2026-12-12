/**
 * Сессия админки: PAT в localStorage с откатом на cookie, проверка токена и клиент GitHub API.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';
import { createGitHubClient } from '$lib/js/githubApi/index.js';
import { readCookie, writeCookie, removeCookie } from '$lib/js/cookieJar/index.js';
import { REPOSITORY } from '$lib/js/adminFiles/index.js';

const STORAGE_KEY = 'admin.session';
const COOKIE_KEY = 'elisey_admin';

function readSession() {
	const storage = createSafeStorage({ namespace: 'elisey-admin', version: 1 });
	const stored = storage.read(STORAGE_KEY, null);
	if (stored?.token) return stored;

	const fromSession = (() => {
		try {
			const raw = sessionStorage.getItem(STORAGE_KEY);
			return raw ? JSON.parse(raw) : null;
		} catch {
			return null;
		}
	})();
	if (fromSession?.token) return fromSession;

	const cookie = readCookie(COOKIE_KEY);
	if (!cookie) return null;
	try {
		return JSON.parse(decodeURIComponent(cookie));
	} catch {
		return null;
	}
}

export default function createAdminAuthState() {
	const storage = createSafeStorage({ namespace: 'elisey-admin', version: 1 });
	const session = readSession();

	let token = $state(session?.token ?? '');
	let owner = $state(session?.owner ?? REPOSITORY.owner);
	let repo = $state(session?.repo ?? REPOSITORY.repo);
	let branch = $state(session?.branch ?? REPOSITORY.branch);
	let user = $state(session?.user ?? '');
	let status = $state(session?.token ? 'restored' : 'idle');
	let error = $state('');

	const isAuthenticated = $derived(Boolean(token) && status !== 'error');

	function persist(data, remember = true) {
		if (remember) {
			storage.write(STORAGE_KEY, data);
			writeCookie(COOKIE_KEY, JSON.stringify(data));
			return;
		}
		storage.remove(STORAGE_KEY);
		removeCookie(COOKIE_KEY);
		try {
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch {
			/* приватный режим без sessionStorage — сессия живёт до перезагрузки */
		}
	}

	function clear() {
		storage.remove(STORAGE_KEY);
		removeCookie(COOKIE_KEY);
		try {
			sessionStorage.removeItem(STORAGE_KEY);
		} catch {
			/* нет sessionStorage — чистить нечего */
		}
	}

	return {
		get token() {
			return token;
		},
		get owner() {
			return owner;
		},
		get repo() {
			return repo;
		},
		get branch() {
			return branch;
		},
		get user() {
			return user;
		},
		get status() {
			return status;
		},
		get error() {
			return error;
		},
		get isAuthenticated() {
			return isAuthenticated;
		},
		/** Клиент собирается из текущих полей; null, пока нет токена. */
		get client() {
			return token ? createGitHubClient({ token, owner, repo, branch }) : null;
		},
		/** Проверяет токен запросом /user и сохраняет сессию. */
		async signIn({ token: nextToken, owner: nextOwner, repo: nextRepo, branch: nextBranch, remember = true }) {
			status = 'loading';
			error = '';
			const clean = String(nextToken ?? '').trim();
			if (!clean) {
				status = 'error';
				error = 'Вставьте personal access token.';
				return false;
			}
			try {
				const client = createGitHubClient({
					token: clean,
					owner: String(nextOwner ?? '').trim(),
					repo: String(nextRepo ?? '').trim(),
					branch: String(nextBranch ?? 'main').trim() || 'main'
				});
				await client.repoInfo();
				const account = await client.whoami();
				token = clean;
				owner = client.owner;
				repo = client.repo;
				branch = client.branch;
				user = account?.login ?? '';
				status = 'ready';
				persist({ token, owner, repo, branch, user }, remember);
				return true;
			} catch (cause) {
				status = 'error';
				error = cause instanceof Error ? cause.message : 'Не удалось проверить токен.';
				return false;
			}
		},
		/** Тихо перепроверяет сохранённую сессию при загрузке страницы. */
		async refresh() {
			if (!token) return false;
			try {
				const account = await this.client?.whoami();
				user = account?.login ?? user;
				status = 'ready';
				return true;
			} catch (cause) {
				status = 'error';
				error = cause instanceof Error ? cause.message : 'Сессия истекла.';
				return false;
			}
		},
		signOut() {
			token = '';
			user = '';
			status = 'idle';
			error = '';
			clear();
		}
	};
}
