<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import { industries } from '$lib/marketing/industry-pages-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import BrochureButton from '$lib/components/www/BrochureButton.svelte';
	import CtaBand from '$lib/components/www/CtaBand.svelte';
	import { ArrowRight } from '@lucide/svelte';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	const t = $derived.by(() => (b: Bi) => (locale === 'th' ? b.th : b.en));
</script>

<section class="relative overflow-hidden bg-tnb-wash">
	<div class="container mx-auto max-w-6xl px-4 pt-14 pb-12 sm:pt-20">
		<p class="text-sm font-semibold tracking-wider text-tnb-blue uppercase">{m.mkt_nav_industries()}</p>
		<h1 class="mt-3 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-balance text-tnb-ink sm:text-5xl">{m.mkt_ind_index_title()}</h1>
		<p class="mt-4 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{m.mkt_ind_index_lead()}</p>
		<BrochureButton slug="main" {locale} class="mt-7" />
		<p class="mt-2 text-[13px] text-tnb-ink-soft">{m.mkt_ind_download_hint_main()}</p>
	</div>
</section>

<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-14">
		<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each industries as ind (ind.slug)}
				<li class="min-w-0">
					<a href={localePath(locale, `/industries/${ind.slug}`)} class="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-tnb-line transition hover:shadow-[0_14px_34px_-18px_rgba(23,22,28,0.3)]">
						<img src={ind.photos[0].src} alt={t(ind.photos[0].alt)} width="1600" height="900" class="aspect-[16/9] w-full object-cover" loading="lazy" decoding="async" />
						<div class="flex flex-1 flex-col p-5">
							<h2 class="text-xl font-bold tracking-tight text-tnb-ink">{t(ind.name)}</h2>
							<p class="mt-1 text-sm font-medium text-tnb-blue">{t(ind.line)}</p>
							<p class="mt-3 flex-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(ind.forWho)}</p>
							<span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-tnb-blue group-hover:underline">{m.mkt_ind_read_more()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></span>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<CtaBand {locale} />
