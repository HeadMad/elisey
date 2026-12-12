/**
 * Стор медиа: лента новостей с фильтром по тегу и галерея с лайками.
 */
import { createSafeStorage } from '$lib/js/safeStorage/index.js';
import { NEWS_FEED, GALLERY_ITEMS } from '$lib/js/mediaSeed/index.js';

const GALLERY_KEY = 'media.gallery';

export default function createMediaState() {
	const storage = createSafeStorage({ namespace: 'elisey', version: 1 });

	let gallery = $state(storage.read(GALLERY_KEY, GALLERY_ITEMS));
	let liked = $state(storage.read('media.liked', []));
	let activeTag = $state('Все');

	const news = $derived(
		activeTag === 'Все' ? NEWS_FEED : NEWS_FEED.filter((item) => item.tag === activeTag)
	);

	const tags = $derived(['Все', ...new Set(NEWS_FEED.map((item) => item.tag))]);

	const totalLikes = $derived(gallery.reduce((sum, item) => sum + item.likes, 0));

	return {
		get news() {
			return news;
		},
		get gallery() {
			return gallery;
		},
		get tags() {
			return tags;
		},
		get activeTag() {
			return activeTag;
		},
		get totalLikes() {
			return totalLikes;
		},
		get likedIds() {
			return liked;
		},
		setTag(tag) {
			activeTag = tags.includes(tag) ? tag : 'Все';
		},
		/** Ставит и снимает лайк кадру, синхронизируя счётчик. */
		toggleLike(id) {
			const isLiked = liked.includes(id);
			liked = isLiked ? liked.filter((item) => item !== id) : [...liked, id];
			gallery = gallery.map((item) =>
				item.id === id ? { ...item, likes: item.likes + (isLiked ? -1 : 1) } : item
			);
			storage.write(GALLERY_KEY, gallery);
			storage.write('media.liked', liked);
		}
	};
}
