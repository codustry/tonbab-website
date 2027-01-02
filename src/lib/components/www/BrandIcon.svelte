<script lang="ts" module>
	/**
	 * One app-icon form for every social / marketplace / sign-in brand on the
	 * site: rounded-square tile, identical size and radius. Glyphs are Simple
	 * Icons (CC0) on each brand's own colour; files in static/brands. Lazada
	 * has no Simple Icons glyph, so its tile is an "L" monogram in its colours.
	 */
	export type BrandKey = 'line' | 'facebook' | 'messenger' | 'instagram' | 'whatsapp' | 'shopee' | 'lazada' | 'tiktok' | 'shopify' | 'google' | 'microsoft';
	export const BRAND_NAMES: Record<BrandKey, string> = {
		line: 'LINE', facebook: 'Facebook', messenger: 'Messenger', instagram: 'Instagram', whatsapp: 'WhatsApp',
		shopee: 'Shopee', lazada: 'Lazada', tiktok: 'TikTok', shopify: 'Shopify', google: 'Google', microsoft: 'Microsoft'
	};
	/** Map free-text channel labels to a key (e.g. "TikTok Shop" → tiktok). */
	export function brandKeyFor(label: string): BrandKey | null {
		const l = label.toLowerCase();
		if (l === 'ig') return 'instagram';
		if (l === 'fb') return 'facebook';
		return (Object.keys(BRAND_NAMES) as BrandKey[]).find((k) => l.startsWith(k)) ?? null;
	}
</script>

<script lang="ts">
	let { brand, size = 24, label = false }: { brand: BrandKey; size?: number; label?: boolean } = $props();
</script>

<span class="inline-flex min-w-0 items-center gap-1.5">
	<img src={`/brands/${brand}.svg`} alt={label ? '' : BRAND_NAMES[brand]} width={size} height={size} class="shrink-0 rounded-[22%]" style="width:{size}px;height:{size}px" loading="lazy" decoding="async" />
	{#if label}<span>{BRAND_NAMES[brand]}</span>{/if}
</span>
