<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import { ENTITY } from '$lib/seo/site';
	import { industryBySlug } from '$lib/marketing/industry-pages-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import BrochureButton from '$lib/components/www/BrochureButton.svelte';
	import BrowserFrame from '$lib/components/www/BrowserFrame.svelte';
	import BrandIcon, { BRAND_NAMES } from '$lib/components/www/BrandIcon.svelte';
	import { ArrowLeft, ArrowRight, Check, Mail } from 'lucide-svelte';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	const t = $derived.by(() => (b: Bi) => (locale === 'th' ? b.th : b.en));
	const ind = $derived.by(() => industryBySlug(data.slug)!);
	const hl = $derived((h: { th: { pre: string; hl: string }; en: { pre: string; hl: string } }) => h[locale]);
</script>

<!-- Hero -->
<section class="relative overflow-hidden bg-tnb-wash">
	<div class="relative container mx-auto max-w-6xl px-4 pt-10 pb-12 sm:pt-14">
		<a href={localePath(locale, '/industries')} class="inline-flex items-center gap-1.5 text-sm font-medium text-tnb-blue hover:underline"><ArrowLeft class="h-4 w-4" aria-hidden="true" />{m.mkt_ind_back()}</a>
		<div class="mt-6 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
			<div class="min-w-0">
				<p class="text-sm font-semibold tracking-wider text-tnb-blue uppercase">{t(ind.eyebrow)}</p>
				<h1 class="mt-3 text-4xl leading-[1.2] font-extrabold tracking-tight text-balance text-tnb-ink sm:text-5xl">{hl(ind.h1).pre} <span class="text-tnb-blue">{hl(ind.h1).hl}</span></h1>
				<p class="mt-5 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{t(ind.lead)}</p>
				<p class="mt-3 text-sm font-medium text-tnb-ink">{t(ind.forWho)}</p>
				<div class="mt-7 flex flex-wrap items-start gap-3">
					<a href={ENTITY.signupUrl} class="btn-amber px-6 py-3">{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
					<BrochureButton slug={ind.slug} {locale} />
				</div>
			</div>
			<figure class="min-w-0">
				<img src={ind.photos[0].src} alt={t(ind.photos[0].alt)} width="1600" height="900" class="aspect-[16/10] w-full rounded-2xl object-cover shadow-[0_20px_44px_-24px_rgba(23,22,28,0.45)] ring-1 ring-tnb-line" fetchpriority="high" decoding="async" />
			</figure>
		</div>
		<ul class="mt-10 grid gap-3 sm:grid-cols-3">
			{#each ind.facts as f, i (i)}
				<li class="min-w-0 rounded-xl bg-white p-4 ring-1 ring-tnb-line">
					<p class="text-xl font-bold text-tnb-ink">{t(f.num)}</p>
					<p class="mt-1 text-sm leading-relaxed text-tnb-ink-soft">{t(f.lbl)}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Problems → answers -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance text-tnb-ink sm:text-4xl">{hl(ind.h2).pre} <span class="text-tnb-blue">{hl(ind.h2).hl}</span></h2>
		<ol class="mt-10 grid gap-4">
			{#each ind.pains as p, i (i)}
				<li class="grid min-w-0 gap-4 rounded-2xl bg-white p-5 ring-1 ring-tnb-line sm:p-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-6">
					<span class="text-sm font-bold text-tnb-blue" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
					<div class="min-w-0">
						<p class="text-xs font-semibold tracking-wider text-tnb-ink-soft uppercase lg:hidden">{m.mkt_ind_col_problem()}</p>
						<p class="font-semibold leading-snug text-tnb-ink">{t(p.q)}</p>
					</div>
					<div class="min-w-0">
						<p class="text-xs font-semibold tracking-wider text-tnb-ink-soft uppercase">{m.mkt_ind_col_answer()}</p>
						<p class="mt-0.5 font-semibold text-tnb-blue">{t(p.title)}</p>
						<p class="mt-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(p.body)}</p>
					</div>
					<div class="min-w-0 rounded-xl bg-emerald-50 p-3.5 text-[15px] leading-snug text-emerald-900 ring-1 ring-emerald-200">
						<p class="flex items-start gap-2"><Check class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><span class="sr-only">{m.mkt_ind_col_result()}: </span>{t(p.result)}</span></p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- Chain + second photo + real screens -->
<section class="bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<div class="grid items-center gap-10 lg:grid-cols-2">
			<img src={ind.photos[1].src} alt={t(ind.photos[1].alt)} width="1600" height="900" class="aspect-[16/10] w-full rounded-2xl object-cover ring-1 ring-tnb-line" loading="lazy" decoding="async" />
			<div class="min-w-0">
				<h2 class="text-2xl font-bold tracking-tight text-balance text-tnb-ink sm:text-3xl">{m.mkt_ind_chain_title()}</h2>
				{#if ind.flow.length}
					<ol class="mt-6 flex flex-wrap items-center gap-2">
						{#each ind.flow as n, i (i)}
							<li class="flex items-center gap-2"><span class="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-tnb-ink ring-1 ring-tnb-line">{t(n)}</span>{#if i < ind.flow.length - 1}<ArrowRight class="h-4 w-4 text-tnb-ink-soft" aria-hidden="true" />{/if}</li>
						{/each}
					</ol>
				{/if}
				{#if ind.channels.length}
					<h3 class="mt-7 text-lg font-semibold text-tnb-ink">{m.mkt_ind_chat_title()}</h3>
					<ul class="mt-3 flex flex-wrap gap-x-5 gap-y-3">
						{#each ind.channels as b (b)}<li class="text-sm font-medium text-tnb-ink"><BrandIcon brand={b} size={32} label /></li>{/each}
					</ul>
				{/if}
			</div>
		</div>
		<h3 class="mt-14 text-xl font-semibold text-tnb-ink">{m.mkt_ind_screens_title()}</h3>
		<div class="mt-5 grid gap-6 lg:grid-cols-2">
			{#each ind.shots as s (s)}<BrowserFrame shot={s} {locale} sizes="(min-width: 1024px) 560px, 94vw" />{/each}
		</div>
		<p class="mt-3 text-sm text-tnb-ink-soft">{m.mkt_ind_screens_note()}</p>
	</div>
</section>

<!-- Tonbab AI -->
<section class="bg-white">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<p class="text-sm font-semibold tracking-wider text-violet-700 uppercase">✦ {t(ind.ai.eyebrow)}</p>
		<h2 class="mt-3 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance text-tnb-ink sm:text-4xl">{hl(ind.ai.h1).pre} <span class="text-violet-700">{hl(ind.ai.h1).hl}</span></h2>
		<p class="mt-4 max-w-2xl leading-relaxed text-tnb-ink-soft">{t(ind.ai.lead)}</p>
		<ol class="mt-8 grid gap-3 sm:grid-cols-3">
			{#each ind.ai.scenario as s, i (i)}
				<li class="min-w-0 rounded-xl p-4 ring-1 {i === 1 ? 'bg-violet-50 ring-violet-300' : 'bg-tnb-mist ring-tnb-line'}">
					<span class="text-xs font-bold text-tnb-ink-soft">{String(i + 1).padStart(2, '0')}</span>
					<p class="mt-1 font-semibold text-tnb-ink">{t(s.title)}</p>
					<p class="mt-1 text-sm leading-relaxed text-tnb-ink-soft">{t(s.body)}</p>
				</li>
			{/each}
		</ol>
		<ul class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each ind.ai.uses as u, i (i)}
				<li class="min-w-0 rounded-xl bg-white p-4 ring-1 ring-tnb-line">
					<p class="flex items-center justify-between gap-2"><span class="font-semibold text-tnb-ink">{t(u.title)}</span><span class="shrink-0 rounded-full border border-violet-300 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">✦ AI</span></p>
					<p class="mt-1.5 text-sm leading-relaxed text-tnb-ink-soft">{t(u.body)}</p>
					<p class="mt-2 text-xs font-medium text-tnb-ink-soft">{t(u.where)}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-5 text-sm text-tnb-ink-soft">{m.mkt_ind_ai_note()}</p>
	</div>
</section>

<!-- Also in the same system -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.mkt_ind_modules_title()}</h2>
		<ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each ind.modules as g, i (i)}
				<li class="min-w-0 rounded-xl bg-white p-4 ring-1 ring-tnb-line">
					<p class="font-semibold text-tnb-ink">{t(g.title)}</p>
					<ul class="mt-2 space-y-1.5 text-sm leading-relaxed text-tnb-ink-soft">
						{#each g.items as it, j (j)}<li>{t(it)}</li>{/each}
					</ul>
				</li>
			{/each}
		</ul>

		<h2 class="mt-16 text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.mkt_ind_related_title()}</h2>
		<ul class="mt-8 grid gap-4 sm:grid-cols-3">
			{#each ind.related as r, i (i)}
				<li class="min-w-0 rounded-xl bg-tnb-mist p-5">
					<p class="font-semibold text-tnb-ink">{t(r.title)}</p>
					<p class="mt-1.5 text-[15px] leading-relaxed text-tnb-ink-soft">{t(r.body)}</p>
				</li>
			{/each}
		</ul>

		<h2 class="mt-16 text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.mkt_ind_steps_title()}</h2>
		<ol class="mt-8 grid gap-4 sm:grid-cols-3">
			{#each ind.steps as s, i (i)}
				<li class="flex min-w-0 gap-4 rounded-xl bg-white p-5 ring-1 ring-tnb-line">
					<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tnb-ink text-sm font-bold text-white">{i + 1}</span>
					<div class="min-w-0"><p class="font-semibold text-tnb-ink">{t(s.title)}</p><p class="mt-1 text-sm leading-relaxed text-tnb-ink-soft">{t(s.body)}</p></div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- Closing CTA -->
<section class="bg-tnb-ink">
	<div class="container mx-auto max-w-6xl px-4 py-16 text-center">
		<h2 class="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">{m.mkt_ind_cta_title()}</h2>
		<p class="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">{m.mkt_ind_cta_lead()}</p>
		<div class="mt-8 flex flex-wrap items-start justify-center gap-4">
			<a href={ENTITY.signupUrl} class="btn-amber px-7 py-3.5 text-base">{m.mkt_start_free()}</a>
			<a href={`mailto:${ENTITY.email}`} class="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold text-white ring-1 ring-white/25 hover:bg-white/10"><Mail class="h-4 w-4" aria-hidden="true" />{m.mkt_ind_book_demo()}</a>
			<BrochureButton slug={ind.slug} {locale} tone="dark" />
		</div>
		<p class="mt-5 text-sm text-white/70">{m.mkt_ind_download_hint_ind()}</p>
	</div>
</section>
