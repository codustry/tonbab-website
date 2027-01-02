<script lang="ts">
	/**
	 * What's new / อัปเดตล่าสุด — product changelog. Content lives in
	 * $lib/marketing/whats-new-data.ts (newest first); layout after the
	 * Linear / Vercel changelogs: a sticky date column, cards per change.
	 */
	import { localePath, toLocale } from '$lib/i18n';
	import { releases, MODULE_LABEL, type ReleaseItem } from '$lib/marketing/whats-new-data';
	import { SUITE_THEME } from '$lib/marketing/suite-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import Breadcrumbs from '$lib/components/www/Breadcrumbs.svelte';
	import CtaBand from '$lib/components/www/CtaBand.svelte';
	import { ArrowRight } from 'lucide-svelte';

	let { data } = $props();
	const locale = $derived(toLocale(data.locale));
	const th = $derived(locale === 'th');
	const t = (b: Bi) => (locale === 'th' ? b.th : b.en);

	const TH_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
	const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	/** Thai dates in the Buddhist Era, English in the Gregorian year. */
	function fmtDate(iso: string) {
		const [y, m, d] = iso.split('-').map(Number);
		return th ? `${d} ${TH_MONTHS[m - 1]} ${y + 543}` : `${d} ${EN_MONTHS[m - 1]} ${y}`;
	}

	function chip(mod: ReleaseItem['module']) {
		if (mod === 'compliance') return { dot: 'bg-emerald-600', text: 'text-emerald-700' };
		const s = SUITE_THEME[mod];
		return { dot: s.solid, text: s.text };
	}
</script>

<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 pt-8 pb-10">
		<Breadcrumbs {locale} items={[{ name: th ? 'อัปเดตล่าสุด' : "What's new" }]} />
		<h1 class="mt-8 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance text-tnb-ink sm:text-5xl">{th ? 'มีอะไรใหม่ใน Tonbab' : "What's new in Tonbab"}</h1>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{th ? 'ฟีเจอร์ใหม่และการปรับปรุงที่เปิดใช้งานแล้ว เราเขียนเฉพาะสิ่งที่ใช้ได้จริงวันนี้ ไม่ใช่แผนในอนาคต' : 'New features and improvements that are live. We only list what you can use today, not plans.'}</p>
	</div>
</section>

{#each releases as r, i (r.date + r.title.en)}
	<section class="border-t border-tnb-hair bg-tnb-paper" aria-labelledby="rel-{r.date}-{i}">
		<div class="container mx-auto grid max-w-6xl gap-6 px-4 py-12 lg:grid-cols-[14rem_1fr] lg:gap-12">
			<div class="lg:sticky lg:top-24 lg:self-start">
				<p class="text-sm font-semibold text-tnb-blue"><time datetime={r.date}>{fmtDate(r.date)}</time></p>
				<h2 id="rel-{r.date}-{i}" class="mt-1 text-2xl font-bold tracking-tight text-balance text-tnb-ink">{t(r.title)}</h2>
			</div>
			<div class="min-w-0">
				<p class="max-w-3xl text-[17px] leading-relaxed text-tnb-ink">{t(r.summary)}</p>
				{#if r.images}
					<div class="mt-8 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4">
						{#each r.images.filter((im) => im.kind === 'phone') as im (im.src)}
							<img src={im.src} alt={t(im.alt)} width={im.width} height={im.height} loading="lazy" decoding="async" class="h-auto w-full rounded-2xl border border-tnb-hair" />
						{/each}
					</div>
					<div class="mt-4 grid gap-4 sm:grid-cols-2">
						{#each r.images.filter((im) => im.kind === 'menu') as im (im.src)}
							<figure>
								<img src={im.src} alt={t(im.alt)} width={im.width} height={im.height} loading="lazy" decoding="async" class="h-auto w-full rounded-2xl border border-tnb-hair" />
								{#if im.caption}<figcaption class="mt-2 text-sm font-semibold text-tnb-ink-soft">{t(im.caption)}</figcaption>{/if}
							</figure>
						{/each}
					</div>
				{/if}
				<ul class="mt-8 grid gap-4 md:grid-cols-2">
					{#each r.items as it (it.title.en)}
						<li class="flex flex-col rounded-2xl bg-tnb-mist p-5 sm:p-6 {it.earlyAccess ? 'ring-1 ring-emerald-200 md:col-span-2' : ''}">
							<p class="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase {chip(it.module).text}">
								<span class="h-2 w-2 rounded-full {chip(it.module).dot}" aria-hidden="true"></span>{t(MODULE_LABEL[it.module])}
								{#if it.earlyAccess}<span class="rounded-full bg-amber-100 px-2 py-px text-[11px] tracking-normal text-amber-900 normal-case">Early access</span>{/if}
							</p>
							<h3 class="mt-2 text-lg font-bold text-tnb-ink">{t(it.title)}</h3>
							<p class="mt-2 flex-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(it.body)}</p>
							{#if it.href}
								<a href={localePath(locale, it.href)} class="mt-4 inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-tnb-blue hover:underline">
									{it.earlyAccess ? (th ? 'ดูรายละเอียดและขอสิทธิ์ใช้งาน' : 'Details and request access') : th ? 'อ่านต่อ' : 'Read more'}<ArrowRight class="h-4 w-4" aria-hidden="true" />
								</a>
							{/if}
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>
{/each}

<CtaBand {locale} />
