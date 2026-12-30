<script lang="ts">
	/**
	 * "Download brochure (PDF)" — serves the visitor's language and links the
	 * other one underneath. `main` is the full 8-page brochure; an industry
	 * slug gives that industry's brochure.
	 */
	import * as m from '$lib/paraglide/messages';
	import { brochureHref } from '$lib/marketing/brochure';
	import type { IndustrySlug } from '$lib/marketing/industry-pages-data';
	import { FileDown } from 'lucide-svelte';

	let {
		slug = 'main',
		locale,
		tone = 'light',
		variant = 'button',
		class: cls = ''
	}: {
		slug?: IndustrySlug | 'main';
		locale: 'th' | 'en';
		tone?: 'light' | 'dark';
		/** `link`: one quiet text link (home hero), no other-language line. */
		variant?: 'button' | 'link';
		class?: string;
	} = $props();
	const other = $derived(locale === 'th' ? 'en' : 'th');
</script>

{#if variant === 'link'}
	<a
		href={brochureHref(slug, locale)}
		download
		class="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-2 hover:underline {tone === 'dark' ? 'text-white/80 hover:text-white' : 'text-tnb-ink-soft hover:text-tnb-ink'} {cls}"
	>
		<FileDown class="h-4 w-4" aria-hidden="true" />{m.mkt_nav_brochure()}
	</a>
{:else}
<div class="flex flex-col items-start gap-1.5 {cls}">
	<a
		href={brochureHref(slug, locale)}
		download
		class="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold ring-1 transition {tone === 'dark' ? 'text-white ring-white/30 hover:bg-white/10' : 'bg-white text-tnb-ink ring-tnb-line hover:bg-tnb-mist'}"
	>
		<FileDown class="h-4 w-4" aria-hidden="true" />{m.mkt_nav_brochure()}
	</a>
	<a
		href={brochureHref(slug, other)}
		download
		hreflang={other}
		class="text-[13px] underline-offset-2 hover:underline {tone === 'dark' ? 'text-white/75' : 'text-tnb-ink-soft'}"
	>{other === 'th' ? m.mkt_ind_download_other_th() : m.mkt_ind_download_other_en()}</a>
</div>
{/if}
