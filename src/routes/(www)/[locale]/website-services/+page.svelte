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
	import ShopMock from '$lib/components/www/ShopMock.svelte';
	import { baht, websiteServicesFaq, websiteSteps, websiteIncluded, SALES_EMAIL } from '$lib/marketing/website-services-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import { Check, Plus, Globe, ShoppingBag, MessageCircle, Boxes, Smartphone, ShieldCheck, ClipboardList, Search, Lock, CreditCard, ReceiptText, Warehouse, Sparkles, Rocket, LifeBuoy, MessagesSquare, PenTool, MessageSquareText } from 'lucide-svelte';

	let { data } = $props();
	const locale = $derived(toLocale(data.locale));
	const th = $derived(locale === 'th');
	const t = (b: Bi) => (locale === 'th' ? b.th : b.en);
	const offer = $derived(data.offer);

	let pkg = $state('store');
	const pick = (k: string) => {
		pkg = k;
		document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
	};

	const stepIcons: Record<string, typeof Check> = { chat: MessagesSquare, design: Sparkles, launch: Rocket, care: LifeBuoy };
	const incIcons: Record<string, typeof Check> = { mobile: Smartphone, shield: ShieldCheck, form: ClipboardList, line: MessageSquareText, search: Search, lock: Lock, globe: Globe, pay: CreditCard, slip: ReceiptText, stock: Warehouse };
	const cards = $derived([
		{ key: 'website' as const, icon: Globe, title: th ? 'เว็บไซต์' : 'Website', who: th ? 'สำหรับธุรกิจที่อยากมีหน้าตาน่าเชื่อถือและให้ลูกค้าติดต่อได้ง่าย' : 'For businesses that want a credible home on the web and easy enquiries.', cta: th ? 'เลือกเว็บไซต์' : 'Choose Website', popular: false },
		{ key: 'store' as const, icon: ShoppingBag, title: th ? 'ร้านค้าออนไลน์' : 'Online store', who: th ? 'สำหรับร้านที่อยากขายออนไลน์ รับชำระเงิน และซิงก์สต็อกกับ Tonbab' : 'For shops that want to sell online, take payments and sync stock with Tonbab.', cta: th ? 'เลือกร้านค้าออนไลน์' : 'Choose Online store', popular: true }
	]);
</script>

<!-- Hero -->
<section class="overflow-hidden bg-tnb-paper">
	<div class="container mx-auto grid max-w-6xl items-center gap-12 px-4 pt-8 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
		<div>
			<Breadcrumbs {locale} items={[{ name: th ? 'บริการทำเว็บไซต์' : 'Website services' }]} />
			<p class="mt-8 inline-flex items-center gap-1.5 rounded-full bg-tnb-wash px-3 py-1 text-sm font-semibold text-tnb-blue-deep"><Sparkles class="h-4 w-4" aria-hidden="true" />{th ? 'บริการโดย Codustry' : 'A Codustry service'}</p>
			<h1 class="mt-4 text-5xl leading-[1.1] font-bold tracking-tight text-balance text-tnb-ink sm:text-6xl">{th ? 'เว็บไซต์สวย พร้อมขาย' : 'A beautiful site, ready to sell'}</h1>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-tnb-ink-soft sm:text-xl">{th ? `เริ่มต้น ${baht(offer.packages.website.price)} ออกแบบด้วย AI ของเรา เสร็จไว ฟรีโดเมนและโฮสติ้งปีแรก` : `From ${baht(offer.packages.website.price)}, designed with our own AI, done fast. Free domain and hosting for the first year.`}</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<a href="#quote" class="btn-primary px-7 py-3.5 text-base">{offer.enabled ? (th ? 'ขอใบเสนอราคา' : 'Request a quote') : th ? 'ขอใบเสนอราคาทางอีเมล' : 'Get a quote by email'}</a>
				<a href="#packages" class="btn-soft px-7 py-3.5 text-base">{th ? 'ดูแพ็กเกจ' : 'See packages'}</a>
			</div>
			<p class="mt-6 max-w-xl text-sm text-tnb-ink-soft">{th ? 'ให้บริการโดย Codustry (บริษัท โคดัสทรี (ประเทศไทย) จำกัด) บริษัทผู้พัฒนา Tonbab ไม่ใช่ฟีเจอร์ในซอฟต์แวร์ Tonbab' : 'Provided by Codustry (Codustry (Thailand) Co., Ltd.), the company behind Tonbab. Not a feature of the Tonbab software.'}</p>
		</div>
		<ShopMock class="mx-auto w-full max-w-md lg:max-w-none" />
	</div>
</section>

<!-- Packages -->
<section id="packages" class="scroll-mt-20 bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-center text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{th ? 'เลือกแพ็กเกจที่ใช่' : 'Pick your package'}</h2>
		<div class="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
			{#each cards as c (c.key)}
				{@const Icon = c.icon}
				<div class="relative flex flex-col rounded-2xl bg-white p-6 sm:p-7 {c.popular ? 'ring-2 ring-tnb-blue shadow-lg' : 'ring-1 ring-tnb-line'}">
					{#if c.popular}<span class="absolute -top-3 left-6 rounded-full bg-tnb-blue px-3 py-1 text-xs font-bold text-white">{th ? 'ยอดนิยม' : 'Most popular'}</span>{/if}
					<div class="flex items-center gap-2"><span class="flex h-9 w-9 items-center justify-center rounded-lg bg-tnb-wash text-tnb-blue"><Icon class="h-5 w-5" aria-hidden="true" /></span><h3 class="text-xl font-bold text-tnb-ink">{c.title}</h3></div>
					<p class="mt-5 text-sm text-tnb-ink-soft">{th ? 'เริ่มต้น' : 'From'}</p>
					<p class="text-5xl font-bold tracking-tight text-tnb-ink tabular-nums">{baht(offer.packages[c.key].price)}</p>
					<p class="mt-3 min-h-[3rem] text-[15px] leading-relaxed text-tnb-ink-soft">{c.who}</p>
					<ul class="mt-5 flex-1 space-y-2.5 border-t border-tnb-hair pt-5">
						{#each offer.packages[c.key].included[locale] as item (item)}<li class="flex gap-2.5 text-tnb-ink"><Check class="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />{item}</li>{/each}
					</ul>
					<button type="button" onclick={() => pick(c.key)} class="mt-7 w-full justify-center {c.popular ? 'btn-primary' : 'btn-soft'} py-3">{c.cta}</button>
				</div>
			{/each}
		</div>
		<p class="mt-6 text-center text-sm text-tnb-ink-soft">{th ? `โฮสติ้งตั้งแต่ปีที่ 2: ${baht(offer.hostingPrice)} ต่อปี ทั้งสองแพ็กเกจ · ราคาเริ่มต้น ขอบเขตงานและภาษีมูลค่าเพิ่มระบุในใบเสนอราคา` : `Hosting from year 2: ${baht(offer.hostingPrice)} per year, both packages · Starting prices; scope and VAT are stated in your quotation.`}</p>

		<div class="mx-auto mt-10 max-w-4xl rounded-2xl bg-white/70 p-5 ring-1 ring-tnb-line sm:p-6">
			<h3 class="text-base font-semibold text-tnb-ink">{th ? 'ใช้ Tonbab อยู่แล้ว?' : 'Already on Tonbab?'}</h3>
			<div class="mt-3 grid gap-4 sm:grid-cols-2">
				<p class="flex gap-2.5 text-[15px] text-tnb-ink-soft"><MessageCircle class="mt-0.5 h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" /><span>{th ? 'เชื่อมแชทจากเว็บเข้ากล่องแชท Tonbab ประเมินราคาตามงาน สอบถามได้เลย' : 'Connect your website chat to your Tonbab inbox. Quoted per project: ask us.'}</span></p>
				<p class="flex gap-2.5 text-[15px] text-tnb-ink-soft"><Boxes class="mt-0.5 h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" /><span>{th ? 'กำลังเตรียมแพ็กเกจรวมกับแพลน Tonbab สอบถามได้เลย' : 'Bundles with Tonbab plans are being prepared. Ask us.'}</span></p>
			</div>
		</div>
	</div>
</section>

<!-- How it works -->
<section class="bg-tnb-paper">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-center text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{th ? 'ขั้นตอนง่าย ๆ' : 'How it works'}</h2>
		<ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each websiteSteps as s, i (s.title.en)}
				{@const Icon = stepIcons[s.icon] ?? PenTool}
				<li class="relative rounded-2xl bg-tnb-mist p-6">
					<span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-tnb-blue shadow-sm ring-1 ring-tnb-line"><Icon class="h-5 w-5" aria-hidden="true" /></span>
					<p class="mt-4 text-xs font-bold tracking-wide text-tnb-blue uppercase">{th ? 'ขั้นที่' : 'Step'} {i + 1}</p>
					<h3 class="mt-1 text-lg font-semibold text-tnb-ink">{t(s.title)}</h3>
					<p class="mt-2 text-[15px] leading-relaxed text-tnb-ink-soft">{t(s.body)}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- What's included -->
<section class="bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-16">
		<h2 class="text-center text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{th ? 'สิ่งที่ได้รับ' : "What's included"}</h2>
		<ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each websiteIncluded as it (it.title.en)}
				{@const Icon = incIcons[it.icon] ?? Check}
				<li class="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-tnb-line">
					<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tnb-wash text-tnb-blue"><Icon class="h-5 w-5" aria-hidden="true" /></span>
					<div>
						<h3 class="font-semibold text-tnb-ink">{t(it.title)}</h3>
						{#if it.store}<span class="mt-0.5 inline-block rounded-full bg-tnb-wash px-2 py-0.5 text-[11px] font-semibold text-tnb-blue-deep">{th ? 'ร้านค้าออนไลน์' : 'Online store'}</span>{/if}
						<p class="mt-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(it.body)}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Quote -->
<section id="quote" class="scroll-mt-20 bg-tnb-paper">
	<div class="container mx-auto max-w-2xl px-4 py-16">
		<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{th ? 'ขอใบเสนอราคา' : 'Request a quote'}</h2>
		<p class="mt-2 text-tnb-ink-soft">{offer.enabled ? (th ? 'กรอกไม่กี่ช่อง ทีมงาน Codustry จะติดต่อกลับภายใน 1 วันทำการ' : 'A few fields. The Codustry team will get back to you within 1 business day.') : th ? 'อีเมลบอกเราสั้น ๆ ว่าต้องการอะไร ทีมงาน Codustry จะติดต่อกลับ' : 'Email us a short note about what you need and the Codustry team will get back to you.'}</p>
		<div class="mt-8 rounded-2xl p-5 ring-1 ring-tnb-line sm:p-7"><WebsiteQuoteForm {locale} {offer} bind:pkg /></div>
	</div>
</section>

<!-- FAQ -->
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
