<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import { getModule } from '$lib/marketing/modules-data';
	import ModuleFlowDiagram from '$lib/components/www/ModuleFlowDiagram.svelte';
	import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown } from 'lucide-svelte';
	import LaptopFrame from '$lib/components/www/LaptopFrame.svelte';
	import BrowserFrame from '$lib/components/www/BrowserFrame.svelte';
	import PhoneFrame from '$lib/components/www/PhoneFrame.svelte';
	import { MODULE_SHOTS, SHOTS } from '$lib/marketing/screenshots';
	import ProductMock from '$lib/components/www/ProductMock.svelte';
	import FeatureVisual from '$lib/components/www/FeatureVisual.svelte';
	import { SUITE_THEME, type SuiteKey } from '$lib/marketing/suite-data';
	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	const t = $derived.by(() => (b: { en: string; th: string }) => (locale === 'th' ? b.th : b.en));
	const mod = $derived.by(() => getModule(data.moduleKey)!);
	/** Page key → the suite colour/mock key. Workshop keeps the suite's former "service" teal and mock. */
	const SUITE_KEY: Record<string, Exclude<SuiteKey, 'platform'>> = { workshop: 'service' };
	const mockKey = $derived(SUITE_KEY[mod.key] ?? (mod.key as Exclude<SuiteKey, 'platform'>));
	const MODULE_LABEL: Record<string, { en: string; th: string }> = {
		crm: { en: 'CRM', th: 'CRM' },
		accounting: { en: 'Accounting', th: 'บัญชี' },
		workshop: { en: 'Workshop', th: 'เวิร์กช็อป' },
		compliance: { en: 'Compliance & Audits', th: 'มาตรฐานและการตรวจประเมิน' }
	};
	/** Compliance is its own module outside the suite grid: emerald, like the app and /pricing. */
	const COMPLIANCE_THEME = { solid: 'bg-emerald-600', text: 'text-emerald-700' };
	const moduleLabel = $derived(MODULE_LABEL[mod.key] ? t(MODULE_LABEL[mod.key]) : mod.key[0].toUpperCase() + mod.key.slice(1));
	const theme = $derived(mod.key === 'compliance' ? COMPLIANCE_THEME : SUITE_THEME[mockKey]);
	const shots = $derived(MODULE_SHOTS[mod.key]);
	const relatedMods = $derived.by(() =>
		mod.related.flatMap((k) => {
			const r = getModule(k);
			return r ? [r] : [];
		})
	);
</script>

<!-- Hero: one line of promise + the real screen -->
<section class="relative overflow-hidden bg-tnb-wash">
	<div aria-hidden="true" class="mod-glow pointer-events-none absolute inset-0"></div>
	<div class="relative container mx-auto max-w-6xl px-4 pt-10 pb-16 sm:pt-14">
		<a href={localePath(locale, '/modules')} class="inline-flex items-center gap-1.5 text-sm font-medium text-tnb-blue hover:underline">
			<ArrowLeft class="h-4 w-4" aria-hidden="true" />{m.mod_back()}
		</a>
		<div class="mt-6 grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
			<div>
				<p class="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold {theme.text} ring-1 ring-tnb-line"><span class="h-2 w-2 rounded-full {theme.solid}"></span>{moduleLabel}</p>
				<h1 class="max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-balance text-tnb-ink sm:text-5xl">{t(mod.name)}</h1>
				<p class="mt-4 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft sm:text-xl">{t(mod.tagline)}</p>
				<div class="mt-7 flex flex-wrap gap-3">
					{#if mod.key === 'compliance'}
						<!-- Invite-only early access: ask for access instead of the self-serve trial. -->
						<a href={localePath(locale, '/features/compliance-audits')} class="btn-amber px-6 py-3">{locale === 'th' ? 'ขอสิทธิ์ใช้งาน' : 'Request access'}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
					{:else}
						<a href="https://app.tonbab.com/signup" class="btn-amber px-6 py-3">{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
					{/if}
					<a href={localePath(locale, '/pricing')} class="btn-soft px-5 py-3">{m.mod_cta_pricing()}</a>
				</div>
			</div>
			{#if shots}
				<div class="relative pb-[14%] sm:pb-[9%]">
					<div class="w-[94%] sm:w-[90%]">
						<LaptopFrame shot={shots.main} {locale} eager sizes="(min-width: 1024px) 560px, 80vw" />
					</div>
					<div class="absolute right-0 bottom-0 w-[31%] max-w-[200px] sm:w-[26%]">
						<PhoneFrame shot={shots.phone} {locale} sizes="(min-width: 1024px) 190px, 32vw" />
					</div>
				</div>
			{:else if mod.key === 'compliance'}
				<div class="min-w-0"><FeatureVisual visual="compliance" {locale} /></div>
			{:else}
				<div class="min-w-0"><ProductMock module={mockKey} {locale} compact /></div>
			{/if}
		</div>
	</div>
</section>

<!-- Document-flow diagram -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink">{m.mod_diagram_title()}</h2>
		<div class="mt-8 overflow-x-auto rounded-xl border border-tnb-line bg-tnb-wash p-6">
			<div class="mx-auto max-w-4xl">
				<ModuleFlowDiagram nodes={mod.diagram} {locale} />
			</div>
		</div>
	</div>
</section>

<!-- How it works: numbered step flow -->
<section class="bg-tnb-wash">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.mod_how_title()}</h2>
		<p class="mt-3 max-w-3xl leading-relaxed text-tnb-ink-soft">{t(mod.intro)}</p>
		<ol class="steps no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
			{#each mod.workflow as step, i (i)}
				<li class="relative w-[80%] shrink-0 snap-start rounded-2xl bg-white p-5 ring-1 ring-tnb-line sm:w-auto">
					<span class="inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white {theme.solid}">{i + 1}</span>
					<h3 class="mt-3 font-semibold leading-snug text-tnb-ink">{t(step.title)}</h3>
					<p class="mt-1.5 text-[14px] leading-relaxed text-tnb-ink-soft">{t(step.body)}</p>
				</li>
			{/each}
		</ol>
		{#if shots?.more}
			<figure class="mx-auto mt-12 max-w-5xl">
				<BrowserFrame shot={shots.more} {locale} />
				<figcaption class="mt-3 text-center text-sm text-tnb-ink-soft">{t(SHOTS[shots.more].alt)}</figcaption>
			</figure>
		{/if}
	</div>
</section>

<!-- Feature groups: scan the titles, open a row for the detail -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.mod_features_title()}</h2>
		<p class="mt-2 text-tnb-ink-soft">{locale === 'th' ? 'แตะหัวข้อเพื่อดูรายละเอียด' : 'Tap a row for the detail.'}</p>
		<div class="mt-8 grid gap-6 lg:grid-cols-2">
			{#each mod.featureGroups as group (group.title.en)}
				<div class="rounded-2xl bg-tnb-mist p-5 sm:p-6">
					<h3 class="flex items-center gap-2 text-lg font-bold text-tnb-ink"><span class="h-2.5 w-2.5 rounded-full {theme.solid}" aria-hidden="true"></span>{t(group.title)}</h3>
					<ul class="mt-4 space-y-2">
						{#each group.features as f (f.title.en)}
							<li>
								<details class="feat group rounded-xl bg-white ring-1 ring-tnb-hair open:ring-tnb-line">
									<summary class="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 font-medium text-tnb-ink marker:content-none">
										<Check class="h-4 w-4 shrink-0 {theme.text}" aria-hidden="true" />
										<span class="min-w-0 flex-1">{t(f.title)}{#if f.ai}<span class="ml-1.5 inline-flex items-center gap-0.5 rounded-full border border-violet-300 bg-violet-50 px-1.5 py-px align-middle text-[10.5px] font-semibold text-violet-700" title="AI">✦ AI</span>{/if}</span>
										<ChevronDown class="h-4 w-4 shrink-0 text-tnb-ink-soft transition group-open:rotate-180" aria-hidden="true" />
									</summary>
									<div class="px-4 pb-4 pl-11 text-[15px] leading-relaxed text-tnb-ink-soft">
										<p>{t(f.body)}</p>
										{#if f.href}<a href={localePath(locale, f.href)} class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-tnb-blue hover:underline">{locale === 'th' ? 'ดูรายละเอียด' : 'Learn more'} →</a>{/if}
									</div>
								</details>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Who it's for -->
<section class="bg-tnb-wash">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-blue-deep">{m.mod_whofor_title()}</h2>
		<ul class="mt-8 grid gap-3 sm:grid-cols-2">
			{#each mod.whoFor as who, i (i)}
				<li class="flex items-start gap-3 rounded-xl bg-tnb-paper px-4 py-3.5 ring-1 ring-tnb-line">
					<span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tnb-amber/15 text-tnb-amber-deep"><Check class="h-3.5 w-3.5" aria-hidden="true" /></span>
					<p class="leading-relaxed text-tnb-ink">{t(who)}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- FAQ -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink">{m.mod_faq_title()}</h2>
		<div class="mt-8 max-w-3xl space-y-3">
			{#each mod.faq as entry (entry.q.en)}
				<details class="group rounded-xl border border-tnb-line bg-white p-5 open:border-tnb-blue/40 open:bg-tnb-wash/40">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-tnb-ink marker:content-none">
						<h3>{t(entry.q)}</h3><span class="text-xl leading-none text-tnb-blue transition group-open:rotate-45" aria-hidden="true">+</span>
					</summary>
					<p class="mt-3 text-[15px] leading-relaxed text-tnb-ink-soft">{t(entry.a)}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- Related modules + docs -->
<section class="bg-tnb-wash">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-blue-deep">{m.mod_related_title()}</h2>
		<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each relatedMods as rel (rel.key)}
				<a
					href={localePath(locale, `/modules/${rel.key}`)}
					class="group rounded-xl border border-tnb-line bg-tnb-paper p-6 shadow-[0_1px_3px_rgba(23,22,28,0.06)] transition hover:-translate-y-1 hover:border-tnb-blue hover:shadow-[0_10px_28px_rgba(46,92,230,0.14)]"
				>
					<h3 class="font-bold text-tnb-ink group-hover:text-tnb-blue">{t(rel.name)}</h3>
					<p class="mt-2 text-[15px] leading-relaxed text-tnb-ink-soft">{t(rel.tagline)}</p>
				</a>
			{/each}
			<a
				href={localePath(locale, '/docs')}
				class="group rounded-xl border border-dashed border-tnb-line bg-tnb-paper p-6 transition hover:border-tnb-blue"
			>
				<span class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-tnb-wash">
					<BookOpen class="h-5 w-5 text-tnb-blue" aria-hidden="true" />
				</span>
				<h3 class="mt-3 font-bold text-tnb-ink group-hover:text-tnb-blue">{m.mod_docs_title()}</h3>
				<p class="mt-2 text-[15px] leading-relaxed text-tnb-ink-soft">{m.mod_docs_body()}</p>
				<span class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-tnb-blue">
					{m.mod_docs_cta()}<ArrowRight class="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
				</span>
			</a>
		</div>
	</div>
</section>

<!-- CTA -->
<section class="bg-tnb-ink">
	<div class="container mx-auto max-w-6xl px-4 py-16 text-center">
		<h2 class="text-3xl font-bold tracking-tight text-white">{m.mod_cta_title()}</h2>
		<p class="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">{m.mod_cta_body()}</p>
		<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
			<a href="https://app.tonbab.com/signup" class="btn-amber px-7 py-3.5 text-base">{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
			<a href={localePath(locale, '/pricing')} class="inline-flex items-center rounded-lg px-6 py-3 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">{m.mod_cta_pricing()}</a>
		</div>
	</div>
</section>

<style>
	.no-scrollbar {
		scrollbar-width: none;
	}
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
	.mod-glow {
		background: radial-gradient(55% 60% at 85% 30%, rgba(91, 140, 255, 0.25), transparent 70%);
	}
</style>
