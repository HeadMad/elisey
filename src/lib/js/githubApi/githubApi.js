/**
 * Клиент GitHub REST API для браузера: чтение файлов, атомарный коммит и запуск деплоя.
 */
const API = 'https://api.github.com';

const MESSAGES = {
	401: 'Токен не принят: проверьте срок действия и права.',
	403: 'Нет прав на запись. Нужен Contents: Read and write для этого репозитория.',
	404: 'Репозиторий или файл не найдены. Проверьте owner, repo и ветку.',
	409: 'Конфликт: ветка ушла вперёд. Перезагрузите файлы и повторите.',
	422: 'GitHub отклонил данные: чаще всего недопустимый путь или пустой коммит.'
};

function describe(status, message) {
	if (MESSAGES[status] && (!message || status !== 422)) return MESSAGES[status];
	if (MESSAGES[status]) return `${MESSAGES[status]} (${message})`;
	return message || `Запрос отклонён, HTTP ${status}.`;
}

/**
 * @param {{ token: string, owner: string, repo: string, branch?: string }} options
 */
export function createGitHubClient({ token, owner, repo, branch = 'main' }) {
	const root = `${API}/repos/${owner}/${repo}`;

	async function call(url, { method = 'GET', body } = {}) {
		const response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/vnd.github+json',
				Authorization: `Bearer ${token}`,
				'X-GitHub-Api-Version': '2022-11-28',
				...(body ? { 'Content-Type': 'application/json' } : {})
			},
			body: body ? JSON.stringify(body) : undefined
		});

		if (!response.ok) {
			let message = '';
			try {
				message = (await response.json())?.message ?? '';
			} catch {
				/* тело не JSON — оставляем пустым */
			}
			const error = new Error(describe(response.status, message));
			error.status = response.status;
			throw error;
		}
		return response.status === 204 ? null : response.json();
	}

	const repoCall = (path, options) => call(`${root}${path}`, options);

	return {
		owner,
		repo,
		branch,

		/** Кто владелец токена и к каким репозиториям он применим. */
		async whoami() {
			return call(`${API}/user`);
		},

		async repoInfo() {
			return repoCall('');
		},

		/** Метаданные файла без тела: нужен sha и размер. */
		async fileInfo(path) {
			try {
				const data = await repoCall(`/contents/${path}?ref=${encodeURIComponent(branch)}`);
				if (Array.isArray(data)) return null;
				return { sha: data.sha, size: data.size, path: data.path };
			} catch (error) {
				if (error.status === 404) return null;
				throw error;
			}
		},

		/** Текст файла; для отсутствующего возвращает пустой текст и sha: null. */
		async readFile(path) {
			try {
				const data = await repoCall(`/contents/${path}?ref=${encodeURIComponent(branch)}`);
				if (Array.isArray(data)) throw new Error(`${path} — это папка, а не файл.`);
				return {
					sha: data.sha,
					size: data.size,
					base64: String(data.content ?? '').replace(/\s+/g, ''),
					text: data.encoding === 'base64' ? atobUtf8(data.content) : String(data.content ?? '')
				};
			} catch (error) {
				if (error.status === 404) return { sha: null, size: 0, base64: '', text: '' };
				throw error;
			}
		},

		/**
		 * Атомарный коммит набора файлов через Git Data API: одна ревизия, один запуск деплоя.
		 * @param {{ files: Array<{path: string, base64?: string, text?: string, delete?: boolean}>, message: string }} options
		 */
		async commitFiles({ files, message }) {
			const pending = files.filter(Boolean);
			if (pending.length === 0) return { sha: '', url: '', count: 0 };

			const ref = await repoCall(`/git/ref/heads/${encodeURIComponent(branch)}`);
			const parentSha = ref.object.sha;
			const parent = await repoCall(`/git/commits/${parentSha}`);

			const tree = [];
			for (const file of pending) {
				if (file.delete) {
					tree.push({ path: file.path, mode: '100644', type: 'blob', sha: null });
					continue;
				}
				const blob = await repoCall('/git/blobs', {
					method: 'POST',
					body: file.base64
						? { content: file.base64, encoding: 'base64' }
						: { content: String(file.text ?? ''), encoding: 'utf-8' }
				});
				tree.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha });
			}

			const nextTree = await repoCall('/git/trees', {
				method: 'POST',
				body: { base_tree: parent.tree.sha, tree }
			});

			const commit = await repoCall('/git/commits', {
				method: 'POST',
				body: { message, tree: nextTree.sha, parents: [parentSha] }
			});

			await repoCall(`/git/refs/heads/${encodeURIComponent(branch)}`, {
				method: 'PATCH',
				body: { sha: commit.sha, force: false }
			});

			return { sha: commit.sha, url: commit.html_url, count: pending.length };
		},

		async listWorkflows() {
			return repoCall('/actions/workflows');
		},

		async dispatchWorkflow(workflowFile) {
			await repoCall(`/actions/workflows/${workflowFile}/dispatches`, {
				method: 'POST',
				body: { ref: branch }
			});
			return true;
		},

		/** Последний прогон workflow: статус и ссылка для админки. */
		async latestRun(workflowFile) {
			const data = await repoCall(
				`/actions/workflows/${workflowFile}/runs?per_page=1&branch=${encodeURIComponent(branch)}`
			);
			const run = data?.workflow_runs?.[0];
			if (!run) return null;
			return {
				id: run.id,
				status: run.status,
				conclusion: run.conclusion,
				url: run.html_url,
				sha: run.head_sha,
				createdAt: run.created_at
			};
		}
	};
}

function atobUtf8(base64) {
	const binary = atob(String(base64 ?? '').replace(/\s+/g, ''));
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
	return new TextDecoder().decode(bytes);
}
