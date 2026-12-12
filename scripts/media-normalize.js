// scripts/media-normalize.js — пережимает тяжёлые форматы (HEIC/HEIF) в WebP и правит ссылки в данных.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const MEDIA_DIR = 'static/media';
const DATA_DIR = 'src/lib/data';
const HEIC = /\.(heic|heif)$/i;
const TARGET_WIDTH = 1600;
const QUALITY = 82;

function walk(dir) {
	if (!fs.existsSync(dir)) return [];
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	return entries.flatMap((entry) => {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) return walk(full);
		return [full];
	});
}

function freeTarget(target) {
	if (!fs.existsSync(target)) return target;
	const ext = path.extname(target);
	const base = target.slice(0, -ext.length);
	let index = 1;
	while (fs.existsSync(`${base}-${index}${ext}`)) index += 1;
	return `${base}-${index}${ext}`;
}

/** Промежуточный PNG: heif-convert из libheif, при его отсутствии — ImageMagick с HEIC-делегатом. */
function decodeToPng(source, target) {
	const attempts = [
		() => execFileSync('heif-convert', ['-q', '95', source, target], { stdio: ['ignore', 'ignore', 'pipe'] }),
		() => execFileSync('magick', [source, '-quality', '95', target], { stdio: ['ignore', 'ignore', 'pipe'] }),
		() => execFileSync('convert', [source, '-quality', '95', target], { stdio: ['ignore', 'ignore', 'pipe'] })
	];
	const errors = [];
	for (const attempt of attempts) {
		try {
			attempt();
			if (fs.existsSync(target)) return;
		} catch (error) {
			errors.push(error instanceof Error ? error.message.split('\n')[0] : String(error));
		}
	}
	throw new Error(`нет HEIC-декодера. ${errors.join(' · ')}`);
}

async function convert(source) {
	const tmp = path.join(os.tmpdir(), `${path.basename(source, path.extname(source))}-${Date.now()}.png`);
	decodeToPng(source, tmp);
	const target = freeTarget(`${source.slice(0, -path.extname(source).length)}.webp`);
	await sharp(tmp)
		.rotate()
		.resize({ width: TARGET_WIDTH, withoutEnlargement: true })
		.webp({ quality: QUALITY, effort: 4 })
		.toFile(target);
	fs.unlinkSync(tmp);
	const before = fs.statSync(source).size;
	fs.unlinkSync(source);
	return { from: path.basename(source), to: path.basename(target), before, after: fs.statSync(target).size };
}

function rewriteReferences(renameMap) {
	if (renameMap.size === 0 || !fs.existsSync(DATA_DIR)) return 0;
	let touched = 0;
	for (const file of fs.readdirSync(DATA_DIR).filter((name) => name.endsWith('.json'))) {
		const full = path.join(DATA_DIR, file);
		const original = fs.readFileSync(full, 'utf8');
		let next = original;
		for (const [from, to] of renameMap) {
			next = next.split(`/media/${from}`).join(`/media/${to}`);
		}
		if (next !== original) {
			fs.writeFileSync(full, next);
			touched += 1;
			console.log(`   ссылки обновлены: ${full}`);
		}
	}
	return touched;
}

function assertTooling() {
	const has = (bin) => {
		try {
			execFileSync(bin, ['--version'], { stdio: 'ignore' });
			return true;
		} catch {
			return false;
		}
	};
	if (!['heif-convert', 'magick', 'convert'].some(has)) {
		console.error('❌ Нет HEIC-декодера. Установите libheif-examples или imagemagick.');
		process.exit(1);
	}
}

async function main() {
	const files = walk(MEDIA_DIR).filter((file) => HEIC.test(file));
	if (files.length === 0) {
		console.log('✅ [MEDIA] HEIC/HEIF не найдены, нормализация не нужна.');
		return;
	}

	assertTooling();
	console.log(`🎞 [MEDIA] Найдено HEIC/HEIF: ${files.length}`);

	const renameMap = new Map();
	for (const file of files) {
		try {
			const result = await convert(file);
			renameMap.set(result.from, result.to);
			const saved = Math.round((1 - result.after / result.before) * 100);
			console.log(`   ${result.from} → ${result.to} (−${saved} %)`);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			console.error(`❌ [MEDIA] Не удалось пережать ${file}: ${message}`);
			process.exit(1);
		}
	}

	rewriteReferences(renameMap);
	console.log(`✅ [MEDIA] Готово: пережато ${renameMap.size}, файлы данных обновлены.`);
}

await main();
