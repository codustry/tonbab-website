<script lang="ts">
	/**
	 * A real app screenshot (static/screens/<file>.{avif,webp}) at two widths.
	 * width/height come from the registry so the box is reserved before the
	 * image arrives — no layout shift. Below-the-fold shots lazy-load.
	 */
	import { SHOTS, type ShotKey } from '$lib/marketing/screenshots';
	import type { Bi } from '$lib/marketing/compare-data';

	let {
		shot,
		locale,
		eager = false,
		sizes = '(min-width: 1024px) 960px, 100vw',
		fill = false,
		class: cls = ''
	}: {
		shot: ShotKey;
		locale: 'th' | 'en';
		eager?: boolean;
		sizes?: string;
		/** Fill a positioned parent edge to edge (object-cover, anchored top). */
		fill?: boolean;
		class?: string;
	} = $props();

	const s = $derived(SHOTS[shot]);
	const t = (b: Bi) => (locale === 'th' ? b.th : b.en);
	const src = (w: number, ext: string) => `/screens/${s.file}-${w}.${ext}`;
	const set = (ext: string) => s.widths.map((w) => `${src(w, ext)} ${w}w`).join(', ');
</script>

<picture>
	<source type="image/avif" srcset={set('avif')} {sizes} />
	<source type="image/webp" srcset={set('webp')} {sizes} />
	<img
		src={src(s.widths[s.widths.length - 1], 'webp')}
		alt={t(s.alt)}
		width={s.width}
		height={s.height}
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : 'auto'}
		decoding={eager ? 'sync' : 'async'}
		class="{fill ? 'absolute inset-0 h-full w-full object-cover object-top' : 'block h-auto w-full'} {cls}"
	/>
</picture>
