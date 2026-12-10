<script lang="ts">
	/**
	 * The full Tonbab logo: ต mark + "tonbab" wordmark (+ "ต้นแบบ" unless compact).
	 * Size it by height (the width follows). The wordmark is outlined paths, so it
	 * renders identically without the brand fonts.
	 * - `color`: glass tile mark, wordmark in currentColor (ink on light, white in .dark).
	 * - `white`: glass tile mark, white wordmark — on blue/dark surfaces.
	 * - `mono`: one colour (currentColor), flat mark including the head — stamps, thermal print.
	 */
	import * as P from './logo-paths.js';
	import { glassTile } from './glass-tile.js';

	let {
		variant = 'color',
		compact = false,
		height = 40,
		class: klass = ''
	}: {
		variant?: 'color' | 'white' | 'mono';
		compact?: boolean;
		height?: number | string;
		class?: string;
	} = $props();
	const uid = $props.id();
	/** The glass tile sits in the mark's bounds (x 9..41.5, y 8.25..40.75 on the 48 grid). */
	const TILE_T = `translate(${P.MARK_BOUNDS.x0} ${P.MARK_BOUNDS.y0}) scale(${(P.MARK_BOUNDS.y1 - P.MARK_BOUNDS.y0) / 48})`;

	const vb = $derived(compact ? P.COMPACT_VIEWBOX : P.FULL_VIEWBOX);
	const word = $derived(compact ? P.COMPACT_WORD : P.FULL_WORD);
	const markT = $derived(compact ? P.COMPACT_MARK_TRANSFORM : P.FULL_MARK_TRANSFORM);
	const ratio = $derived.by(() => {
		const [, , w, h] = vb.split(' ').map(Number);
		return w / h;
	});
	const h = $derived(Number(height));
	const stroke = $derived(variant === 'color' ? P.BRAND.blue : variant === 'white' ? '#FFFFFF' : 'currentColor');
	const head = $derived(variant === 'mono' ? 'currentColor' : P.BRAND.amber);
	const wordFill = $derived(variant === 'white' ? '#FFFFFF' : 'currentColor');
</script>

<svg
	viewBox={vb}
	height={h}
	width={Math.round(h * ratio * 100) / 100}
	class={klass}
	role="img"
	aria-label="Tonbab ต้นแบบ"
	xmlns="http://www.w3.org/2000/svg"
>
	<g transform={markT}>
		{#if variant === 'mono'}
			<path d={P.MARK_PATH} fill="none" stroke={stroke} stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
			<circle cx={P.MARK_HEAD.cx} cy={P.MARK_HEAD.cy} r={P.MARK_HEAD.r} fill={head} />
		{:else}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- static SVG built in this file from constants; no user input -->
			<g transform={TILE_T}>{@html glassTile(uid)}</g>
		{/if}
	</g>
	<path transform={word.transform} fill={wordFill} d={word.d} />
	{#if !compact}
		<path
			transform={P.FULL_THAI.transform}
			d={P.FULL_THAI.d}
			fill={variant === 'white' ? '#DFE9FB' : variant === 'mono' ? 'currentColor' : undefined}
			class={variant === 'color' ? 'fill-[#1D3FA8] dark:fill-[#9DB5F5]' : ''}
		/>
	{/if}
</svg>
