import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Сайт живёт на собственном домене (elisey.headmad.ru), поэтому base по умолчанию пустой.
// Для предпросмотра по адресу headmad.github.io/elisey задайте BASE_PATH=/elisey.
const base = process.env.BASE_PATH ?? '';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined, strict: true }),
		alias: { $lib: 'src/lib' },
		paths: { base, relative: false },
		prerender: { entries: ['*'], handleHttpError: 'warn' }
	}
};

export default config;
