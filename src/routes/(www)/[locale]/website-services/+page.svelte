<script lang="ts">
	/**
	 * Website services by Codustry (#2340, stage 1): promote the offer and collect a quote request;
	 * sales gets back to the customer, no payment. Prices, copy and the on/off switch come from the
	 * Tonbab app's public JSON (edited by a super admin there), so nothing is hard-coded here; the
	 * defaults in website-services-data.ts are only the build-time fallback.
	 */
	import { localePath, toLocale } from '$lib/i18n';
	import Breadcrumbs from '$lib/components/www/Breadcrumbs.svelte';
	import WebsiteQuoteForm from '$lib/components/www/WebsiteQuoteForm.svelte';
	import { baht, websiteServicesFaq, SALES_EMAIL } from '$lib/marketing/website-services-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import { Check, Plus, Globe, ShoppingBag, MessageCircle, Boxes } from 'lucide-svelte';

	let { data } = $props();
	const locale = $derived(toLocale(data.locale));
	const th = $derived(locale === 'th');
	const t = (b: Bi) => (locale === 'th' ? b.th : b.en);
	const offer = $derived(data.offer);
	const pkgs = $derived([
		{ key: 'website' as const, icon: Globe, title: th ? 'เว็บไซต์' : 'Website', blurb: th ? 'เว็บไซต์สำหรับธุรกิจของคุณ โดยส่วนร้านค้าปิดไว้' : 'A website for your business, with the shop switched off.' },
		{ key: 'store' as const, icon: ShoppingBag, title: th ? 'ร้านค้าออนไลน์' : 'Online store', blurb: th ? 'เว็บไซต์เดียวกัน เปิดส่วนร้านค้า ตะกร้า และการชำระเงิน' : 'The same website with the shop on: cart, orders and payments.' }
	]);
</script>

<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 pt-8 pb-14">
		<Breadcrumbs {locale} items={[{ name: th ? 'บริการทำเว็บไซต์' : 'Website services' }]} />
		<p class="mt-8 text-sm font-semibold tracking-wide text-tnb-blue uppercase">{th ? 'บริการโดย Codustry' : 'A Codustry service'}</p>
		<h1 class="mt-2 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance text-tnb-ink sm:text-5xl">{offer.name[locale]}</h1>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{th ? 'ยังไม่มีเว็บไซต์? Codustry ทำให้ได้ ทั้งเว็บไซต์ทั่วไปและร้านค้าออนไลน์ ฟรีโดเมนและโฮสติ้งปีแรก ขอใบเสนอราคาได้ฟรี' : 'No website yet? Codustry builds it for you: a website or an online store, with a free domain and hosting for the first year. Ask for a quote, it is free.'}</p>
		<p class="mt-3 max-w-2xl text-sm text-tnb-ink-soft">{th ? 'บริการนี้ให้บริการโดย Codustry (บริษัท โคดัสทรี (ประเทศไทย) จำกัด) บริษัทผู้พัฒนา Tonbab ไม่ใช่ฟีเจอร์ในซอฟต์แวร์ Tonbab' : 'This service is provided by Codustry (Codustry (Thailand) Co., Ltd.), the company behind Tonbab. It is not a feature of the Tonbab software.'}</p>
		<p class="mt-6"><a href="#quote" class="btn-primary">{th ? 'ขอใบเสนอราคา' : 'Request a quote'}</a></p>
	</div>
</section>

<section class="bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<div class="grid gap-6 md:grid-cols-2">
			{#each pkgs as p (p.key)}
				{@const Icon = p.icon}
				<div class="rounded-2xl bg-white p-6 ring-1 ring-tnb-line">
					<div class="flex items-center gap-2"><Icon class="h-5 w-5 text-tnb-blue" aria-hidden="true" /><h2 class="text-xl font-bold text-tnb-ink">{p.title}</h2></div>
					<p class="mt-3 text-3xl font-bold tracking-tight text-tnb-ink">{th ? 'เริ่มต้น' : 'From'} <span class="tabular-nums">{baht(offer.packages[p.key].price)}</span></p>
					<p class="mt-1 text-sm text-tnb-ink-soft">{p.blurb}</p>
					<ul class="mt-5 space-y-2.5">
						{#each offer.packages[p.key].included[locale] as item (item)}<li class="flex gap-2.5 text-tnb-ink"><Check class="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />{item}</li>{/each}
					</ul>
				</div>
			{/each}
		</div>
		<div class="mt-6 grid gap-4 md:grid-cols-3">
			<div class="rounded-xl bg-white p-5 ring-1 ring-tnb-line">
				<h3 class="font-semibold text-tnb-ink">{th ? 'โฮสติ้ง ตั้งแต่ปีที่ 2' : 'Hosting from year 2'}</h3>
				<p class="mt-1 text-tnb-ink"><span class="font-bold tabular-nums">{baht(offer.hostingPrice)}</span> {th ? 'ต่อปี ทั้งสองแพ็กเกจ' : 'per year, both packages'}</p>
			</div>
			<div class="rounded-xl bg-white p-5 ring-1 ring-tnb-line">
				<div class="flex items-center gap-2"><MessageCircle class="h-4 w-4 text-tnb-blue" aria-hidden="true" /><h3 class="font-semibold text-tnb-ink">{th ? 'เชื่อมแชทเว็บเข้า Tonbab' : 'Website chat into Tonbab'}</h3></div>
				<p class="mt-1 text-tnb-ink-soft">{th ? 'สำหรับบริษัทที่ใช้ Tonbab: แชทจากเว็บเข้ากล่องแชท Tonbab ประเมินราคาตามงาน สอบถามได้เลย' : 'For companies on Tonbab: your website chat lands in your Tonbab inbox. Quoted per project, ask us.'}</p>
			</div>
			<div class="rounded-xl bg-white p-5 ring-1 ring-tnb-line">
				<div class="flex items-center gap-2"><Boxes class="h-4 w-4 text-tnb-blue" aria-hidden="true" /><h3 class="font-semibold text-tnb-ink">{th ? 'แพ็กเกจรวมกับ Tonbab' : 'Bundles with Tonbab'}</h3></div>
				<p class="mt-1 text-tnb-ink-soft">{th ? 'กำลังเตรียมแพ็กเกจรวมกับแพลน Tonbab สอบถามได้เลย' : 'Bundles with Tonbab plans are being prepared. Ask us.'}</p>
			</div>
		</div>
		<p class="mt-5 text-sm text-tnb-ink-soft">{th ? 'ราคาเริ่มต้น ขอบเขตงานและภาษีมูลค่าเพิ่มระบุในใบเสนอราคา' : 'Starting prices. Scope and VAT are stated in your quotation.'}</p>
	</div>
</section>

<section id="quote" class="bg-tnb-paper scroll-mt-20">
	<div class="container mx-auto max-w-3xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{th ? 'ขอใบเสนอราคา' : 'Request a quote'}</h2>
		<p class="mt-2 text-tnb-ink-soft">{th ? 'บอกความต้องการสั้น ๆ ทีมงาน Codustry จะติดต่อกลับภายใน 1 วันทำการ' : 'Tell us what you need. The Codustry team will get back to you within 1 business day.'}</p>
		<div class="mt-8"><WebsiteQuoteForm {locale} {offer} /></div>
	</div>
</section>

<section class="bg-tnb-mist">
	<div class="container mx-auto max-w-3xl px-4 py-16">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{th ? 'คำถามที่พบบ่อย' : 'FAQ'}</h2>
		<div class="mt-8 space-y-3">
			{#each websiteServicesFaq as q (q.q.en)}
				<details class="group rounded-xl bg-white p-5 ring-1 ring-tnb-line">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-tnb-ink [&::-webkit-details-marker]:hidden">{t(q.q)}<Plus class="h-4 w-4 shrink-0 text-tnb-ink-soft transition group-open:rotate-45" aria-hidden="true" /></summary>
					<p class="mt-3 leading-relaxed text-tnb-ink-soft">{t(q.a)}</p>
				</details>
			{/each}
		</div>
		<p class="mt-8 text-sm text-tnb-ink-soft">{th ? 'ติดต่อโดยตรง' : 'Contact us directly'}: <a class="font-medium text-tnb-blue hover:underline" href="mailto:{SALES_EMAIL}">{SALES_EMAIL}</a> · <a class="font-medium text-tnb-blue hover:underline" href={localePath(locale, '/pricing')}>{th ? 'ราคา Tonbab' : 'Tonbab pricing'}</a></p>
	</div>
</section>
