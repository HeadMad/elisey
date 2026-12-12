// scripts/media-normalize.js — приводит загруженное медиа к веб-форматам и правит ссылки в данных.
// Изображения: HEIC/HEIF → WebP. Видео: .mov/.m4v → H.264 MP4 + постер WebP.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const MEDIA_DIR = 'static/media';
const DATA_DIR = 'src/lib/data';
const HEIC = /\.(heic|heif)$/i;
const VIDEO = /\.(mov|m4v)$/i;

const IMAGE_WIDTH = 1600;
const IMAGE_QUALITY = 82;
const VIDEO_WIDTH = 1280;
const VIDEO_CRF = 26;
const POSTER_QUALITY = 80;

const renames = new Map();

function walk(dir) {
	if (!fs.existsSync(dir)) return [];
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = path.join(dir, entry.name);
		return entry.isDirectory() ? walk(full) : [full];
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

function hasBinary(bin) {
	try {
		execFileSync(bin, ['-version'], { stdio: 'ignore' });
		return true;
	} catch {
		return false;
	}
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

async function convertImage(source) {
	const tmp = path.join(os.tmpdir(), `${path.basename(source, path.extname(source))}-${Date.now()}.png`);
	decodeToPng(source, tmp);
	const target = freeTarget(`${source.slice(0, -path.extname(source).length)}.webp`);
	await sharp(tmp)
		.rotate()
		.resize({ width: IMAGE_WIDTH, withoutEnlargement: true })
		.webp({ quality: IMAGE_QUALITY, effort: 4 })
		.toFile(target);
	fs.unlinkSync(tmp);
	const before = fs.statSync(source).size;
	fs.unlinkSync(source);
	return { to: path.basename(target), before, after: fs.statSync(target).size };
}

function probeDuration(source) {
	try {
		const out = execFileSync(
			'ffprobe',
			['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', source],
			{ encoding: 'utf8' }
		).trim();
		const seconds = Math.round(Number(out));
		if (!Number.isFinite(seconds) || seconds <= 0) return '';
		return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
	} catch {
		return '';
	}
}

async function transcodeVideo(source) {
	const stem = source.slice(0, -path.extname(source).length);
	const target = freeTarget(`${stem}.mp4`);
	const poster = freeTarget(`${stem}-poster.webp`);
	const height = `-2`;

	execFileSync(
		'ffmpeg',
		[
			'-y',
			'-loglevel', 'error',
			'-i', source,
			'-vf', `scale='min(${VIDEO_WIDTH},iw)':${height}:flags=lanczos`,
			'-c:v', 'libx264',
			'-preset', 'medium',
			'-crf', String(VIDEO_CRF),
			'-profile:v', 'high',
			'-pix_fmt', 'yuv420p',
			'-movflags', '+faststart',
			'-c:a', 'aac',
			'-b:a', '128k',
			'-ac', '2',
			target
		],
		{ stdio: ['ignore', 'ignore', 'pipe'] }
	);

	const frame = path.join(os.tmpdir(), `${path.basename(stem)}-${Date.now()}.png`);
	execFileSync(
		'ffmpeg',
		['-y', '-loglevel', 'error', '-ss', '0.5', '-i', target, '-frames:v', '1', frame],
		{ stdio: ['ignore', 'ignore', 'pipe'] }
	);
	const duration = probeDuration(target);
	await writePoster(frame, poster);

	const before = fs.statSync(source).size;
	fs.unlinkSync(source);
	return { to: path.basename(target), poster: path.basename(poster), duration, before, after: fs.statSync(target).size };
}

/** Постер режется по ширине видео и пережимается в WebP тем же sharp. */
function writePoster(frame, poster) {
	return sharp(frame)
		.resize({ width: VIDEO_WIDTH, withoutEnlargement: true })
		.webp({ quality: POSTER_QUALITY, effort: 4 })
		.toFile(poster)
		.finally(() => fs.existsSync(frame) && fs.unlinkSync(frame));
}

/** Обходит JSON данных и заменяет ссылки на переименованные файлы, дописывая тип и постер. */
function rewriteReferences() {
	if (renames.size === 0 || !fs.existsSync(DATA_DIR)) return 0;
	let touched = 0;

	for (const file of fs.readdirSync(DATA_DIR).filter((name) => name.endsWith('.json'))) {
		const full = path.join(DATA_DIR, file);
		const original = fs.readFileSync(full, 'utf8');
		// Файл без ссылок на медиа не трогаем: иначе переформатирование даст шум в диффе.
		if (!original.includes('"/media/')) continue;
		let data;
		try {
			data = JSON.parse(original);
		} catch {
			console.warn(`   пропуск ${full}: невалидный JSON`);
			continue;
		}

		const visit = (node) => {
			if (Array.isArray(node)) return node.map(visit);
			if (!node || typeof node !== 'object') return node;

			const next = { ...node };
			const src = typeof next.src === 'string' ? next.src : '';
			const name = src.split('/').pop();
			const rename = name ? renames.get(name) : null;

			if (rename) {
				next.src = `/media/${rename.to}`;
				if (rename.poster) {
					next.poster = `/media/${rename.poster}`;
					next.type = 'video';
				}
				if (rename.duration) next.duration = rename.duration;
			} else if (src && !next.type) {
				next.type = /\.(mp4|webm|mov|m4v)$/i.test(src) ? 'video' : 'image';
			}

			for (const [key, value] of Object.entries(next)) {
				if (value && typeof value === 'object') next[key] = visit(value);
			}
			return next;
		};

		const updated = `${JSON.stringify(visit(data), null, 2)}\n`;
		if (updated !== original) {
			fs.writeFileSync(full, updated);
			touched += 1;
			console.log(`   ссылки обновлены: ${full}`);
		}
	}
	return touched;
}

function assertTooling(needsHeif, needsVideo) {
	if (needsHeif && !['heif-convert', 'magick', 'convert'].some(hasBinary)) {
		console.error('❌ Нет HEIC-декодера. Установите libheif-examples или imagemagick.');
		process.exit(1);
	}
	if (needsVideo && !(hasBinary('ffmpeg') && hasBinary('ffprobe'))) {
		console.error('❌ Нет ffmpeg/ffprobe. Установите ffmpeg для транскодинга видео.');
		process.exit(1);
	}
}

async function main() {
	const files = walk(MEDIA_DIR);
	const heic = files.filter((file) => HEIC.test(file));
	const video = files.filter((file) => VIDEO.test(file));

	if (heic.length === 0 && video.length === 0) {
		console.log('✅ [MEDIA] Нечего нормализовать: HEIC и .mov/.m4v не найдены.');
		return;
	}

	assertTooling(heic.length > 0, video.length > 0);
	if (heic.length) console.log(`🎞 [MEDIA] HEIC/HEIF: ${heic.length}`);
	if (video.length) console.log(`🎬 [MEDIA] Видео к транскодингу: ${video.length}`);

	for (const file of heic) {
		const result = await convertImage(file);
		renames.set(path.basename(file), result);
		const delta = Math.round((1 - result.after / result.before) * 100);
		const sign = delta >= 0 ? `−${delta}` : `+${Math.abs(delta)}`;
		console.log(`   ${path.basename(file)} → ${result.to} (${sign} %)`);
	}

	for (const file of video) {
		const result = await transcodeVideo(file);
		renames.set(path.basename(file), result);
		const delta = Math.round((1 - result.after / result.before) * 100);
		const sign = delta >= 0 ? `−${delta}` : `+${Math.abs(delta)}`;
		console.log(
			`   ${path.basename(file)} → ${result.to}${result.duration ? ` (${result.duration})` : ''}, постер ${result.poster} (${sign} %)`
		);
	}

	const touched = rewriteReferences();
	console.log(`✅ [MEDIA] Готово: файлов ${renames.size}, JSON обновлено ${touched}.`);
}

await main();
