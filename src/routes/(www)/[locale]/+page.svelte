<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import {
		Briefcase, ShoppingCart, PackageCheck, Boxes, Factory, Truck, ReceiptText, Users, CalendarDays, Clock,
		CalendarRange, UserPlus, UserCircle, Store, ShoppingBag, MessageCircle, CreditCard, Kanban, Building2,
		CalendarClock, Landmark, RefreshCw, BarChart3, Wrench, UserCheck, ShieldCheck, LayoutDashboard, Inbox,
		MonitorSmartphone, KeyRound, FileSpreadsheet, Languages, QrCode, Scale, Smartphone, Package, Check,
		ArrowRight, Play, Pause, Handshake, Layers, BookOpen, Table2, BadgeCheck, FileText, Percent, BookOpenCheck,
		Bot, Calculator, MapPin
	} from 'lucide-svelte';
	import { countUp } from '$lib/marketing/animate';
	import BrowserFrame from '$lib/components/www/BrowserFrame.svelte';
	import PhoneFrame from '$lib/components/www/PhoneFrame.svelte';
	import type { ShotKey } from '$lib/marketing/screenshots';
	import {
		SUITE_THEME, suiteModules, useCases, suiteApps, loopSteps, thaiPoints, realStats, kiosks,
		type SuiteKey
	} from '$lib/marketing/suite-data';
	import type { Bi } from '$lib/marketing/compare-data';
	import { features } from '$lib/marketing/features-data';
	import LogoWall from '$lib/components/www/LogoWall.svelte';
	import FeatureVisual from '$lib/components/www/FeatureVisual.svelte';
	import { assistants, builtInLive } from '$lib/marketing/ai-data';
	import AssistantMark from '$lib/components/www/AssistantMark.svelte';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	const t = $derived.by(() => (b: Bi) => (locale === 'th' ? b.th : b.en));

	const ICONS: Record<string, typeof Factory> = {
		Briefcase, ShoppingCart, PackageCheck, Boxes, Factory, Truck, ReceiptText, Users, CalendarDays, Clock,
		CalendarRange, UserPlus, UserCircle, Store, ShoppingBag, MessageCircle, CreditCard, Kanban, Building2,
		CalendarClock, Landmark, RefreshCw, BarChart3, Wrench, UserCheck, ShieldCheck, LayoutDashboard, Inbox,
		MonitorSmartphone, KeyRound, FileSpreadsheet, Languages, QrCode, Scale, Smartphone, Package, BookOpen, Table2,
		BadgeCheck, FileText, Percent, BookOpenCheck, Bot, MapPin
	};
	const MODULE_ICON: Record<SuiteKey, typeof Factory> = {
		operation: Factory, people: Users, commerce: Store, crm: Handshake, service: Wrench, docs: BookOpen,
		accounting: Calculator, platform: Layers
	};
	const MODULE_LABEL: Record<SuiteKey, Bi> = {
		operation: { en: 'Operation', th: 'Operation' },
		people: { en: 'People', th: 'People' },
		commerce: { en: 'Commerce', th: 'Commerce' },
		crm: { en: 'CRM', th: 'CRM' },
		service: { en: 'Service', th: 'Service' },
		docs: { en: 'Docs', th: 'Docs' },
		accounting: { en: 'Accounting', th: 'บัญชี' },
		platform: { en: 'Platform', th: 'แพลตฟอร์ม' }
	};

	// Motion is opt-out: reduced-motion visitors get static, fully-rendered sections.
	let reduced = $state(false);
	// Autoplay starts only after the page has settled: the timers and their
	// re-renders used to compete with first paint on slow phones (Lighthouse
	// mobile LCP 8.3 s, TBT 5 s on 2026-11-17).
	let settled = $state(false);
	$effect(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const id = setTimeout(() => (settled = true), 4000);
		return () => clearTimeout(id);
	});

	// ── Hero collage: real screens cross-fade until the visitor picks one.
	const HERO_SHOTS: ShotKey[] = ['dashboard', 'pos', 'crm', 'accounting'];
	const HERO_LABEL: Record<string, Bi> = {
		dashboard: { en: 'Home screen', th: 'หน้าแรก' },
		pos: { en: 'POS', th: 'หน้าร้าน POS' },
		crm: { en: 'CRM pipeline', th: 'ไปป์ไลน์ CRM' },
		accounting: { en: 'Accounting', th: 'บัญชี' }
	};
	let heroIdx = $state(0);
	let heroPinned = $state(false);
	$effect(() => {
		if (reduced || heroPinned || !settled) return;
		const id = setInterval(() => (heroIdx = (heroIdx + 1) % HERO_SHOTS.length), 4500);
		return () => clearInterval(id);
	});

	// ── Product tour: one real screen + three plain points per stop.
	type TourStop = { shot: ShotKey; module: Exclude<SuiteKey, 'platform'>; tab: Bi; title: Bi; points: Bi[]; href: string };
	const TOUR: TourStop[] = [
		{
			shot: 'pos', module: 'commerce', href: '/features/pos',
			tab: { en: 'POS', th: 'หน้าร้าน' },
			title: { en: 'Sell at the counter', th: 'ขายหน้าร้านได้ทันที' },
			points: [
				{ en: 'PromptPay QR, cash and card', th: 'รับพร้อมเพย์ เงินสด และบัตร' },
				{ en: 'Stock drops the moment you sell', th: 'ขายแล้วตัดสต็อกทันที' },
				{ en: 'Runs on a tablet, phone or Sunmi', th: 'ใช้บนแท็บเล็ต มือถือ หรือเครื่อง Sunmi' }
			]
		},
		{
			shot: 'orders', module: 'commerce', href: '/features/sales-channels',
			tab: { en: 'Orders', th: 'ออเดอร์' },
			title: { en: 'Every channel, one order list', th: 'ออเดอร์ทุกช่องทางในที่เดียว' },
			points: [
				{ en: 'Shop, LINE and marketplace orders together', th: 'หน้าร้าน LINE และมาร์เก็ตเพลสรวมกัน' },
				{ en: 'Pick, pack and ship from the same screen', th: 'หยิบ แพ็ก ส่ง จากหน้าจอเดียว' },
				{ en: 'One stock count for all channels', th: 'สต็อกชุดเดียวทุกช่องทาง' }
			]
		},
		{
			shot: 'stock', module: 'operation', href: '/features/inventory',
			tab: { en: 'Stock', th: 'สต็อก' },
			title: { en: 'Know what you have, everywhere', th: 'รู้สต็อกจริงทุกคลัง' },
			points: [
				{ en: 'On hand, reserved and available', th: 'คงเหลือ จอง และพร้อมขาย' },
				{ en: 'Lots and serials, first-expired first-out', th: 'ล็อตและซีเรียล หมดอายุก่อนออกก่อน' },
				{ en: 'Every movement traced to its document', th: 'ทุกความเคลื่อนไหวย้อนดูเอกสารต้นทางได้' }
			]
		},
		{
			shot: 'crm', module: 'crm', href: '/modules/crm',
			tab: { en: 'CRM', th: 'CRM' },
			title: { en: 'Close more deals', th: 'ปิดการขายได้มากขึ้น' },
			points: [
				{ en: 'Follow-ups found from customer history', th: 'ระบบหาเรื่องที่ควรตามจากประวัติลูกค้า' },
				{ en: 'Quotations linked to every deal', th: 'ใบเสนอราคาผูกกับทุกดีล' },
				{ en: 'Tonbab AI makes notes easy to read', th: 'Tonbab AI เรียบเรียงโน้ตให้อ่านง่าย' }
			]
		},
		{
			shot: 'vat', module: 'accounting', href: '/modules/accounting',
			tab: { en: 'Accounting', th: 'บัญชี' },
			title: { en: 'Books that keep themselves', th: 'บัญชีที่ลงให้เองจากงานจริง' },
			points: [
				{ en: 'Sales and purchases post automatically', th: 'ขายและซื้อลงบัญชีให้อัตโนมัติ' },
				{ en: 'VAT and withholding tax reports', th: 'รายงาน VAT และภาษีหัก ณ ที่จ่าย' },
				{ en: 'Included in every plan', th: 'มีในทุกแพ็กเกจ' }
			]
		},
		{
			shot: 'leave', module: 'people', href: '/modules/people',
			tab: { en: 'People', th: 'พนักงาน' },
			title: { en: 'HR without the paperwork', th: 'งาน HR ไม่ต้องใช้กระดาษ' },
			points: [
				{ en: 'Leave and OT requests from a phone', th: 'ขอลาและ OT จากมือถือ' },
				{ en: 'Thai leave rules built in', th: 'กฎการลาตามกฎหมายไทย' },
				{ en: 'Payroll with social security and tax', th: 'เงินเดือนพร้อมประกันสังคมและภาษี' }
			]
		},
		{
			shot: 'docs', module: 'docs', href: '/modules/docs',
			tab: { en: 'Docs', th: 'คลังความรู้' },
			title: { en: 'SOPs your team can find', th: 'SOP ที่ทีมหาเจอ' },
			points: [
				{ en: 'Company wiki in Thai and English', th: 'คลังความรู้บริษัท ไทยและอังกฤษ' },
				{ en: 'Templates for SOPs and product specs', th: 'เทมเพลต SOP และสเปกสินค้า' },
				{ en: 'Share a page by public link', th: 'แชร์หน้าเอกสารด้วยลิงก์สาธารณะ' }
			]
		}
	];
	let tour = $state(0);
	const activeStop = $derived(TOUR[tour]);

	// ── App directory: every app, grouped by module (8 groups instead of 40 cards)
	const GROUPS: SuiteKey[] = ['operation', 'people', 'commerce', 'crm', 'service', 'docs', 'accounting', 'platform'];
	const appGroups = GROUPS.map((key) => ({ key, apps: suiteApps.filter((a) => a.module === key) }));
	const appHref = (a: (typeof suiteApps)[number]) =>
		localePath(locale, a.href ?? (a.module === 'platform' ? '/modules' : `/modules/${a.module}`));

	// ── Connected loop stepper
	let step = $state(0);
	let playing = $state(true);
	$effect(() => {
		if (reduced || !playing || !settled) return;
		const id = setInterval(() => (step = (step + 1) % loopSteps.length), 3800);
		return () => clearInterval(id);
	});
	const loopStep = $derived(loopSteps[step]);

	// "New in Tonbab" band — the four areas that shipped in December 2026.
	// Every card links to a /features page whose status table says what is
	// live and what is still coming.
	const NEW_KEYS = ['crm-lead-campaigns', 'omnichannel-chat', 'members-loyalty', 'sales-channels'];
	const newFeatures = NEW_KEYS.flatMap((k) => features.filter((f) => f.key === k));

	const trust = [m.mkt_trust_bilingual, m.mkt_trust_pwa, m.mkt_trust_promptpay];
	const faqs = [
		{ q: m.mkt_faq_q1, a: m.mkt_faq_a1 },
		{ q: m.mkt_faq_q6, a: m.mkt_faq_a6 },
		{ q: m.mkt_faq_q2, a: m.mkt_faq_a2 },
		{ q: m.mkt_faq_q4, a: m.mkt_faq_a4 }
	];
</script>

<svelte:head>
	<!-- LCP: the first hero screen. Preloaded so it paints with the headline. -->
	<link rel="preload" as="image" type="image/avif" imagesrcset="/screens/dashboard-960.avif 960w, /screens/dashboard-1600.avif 1600w" imagesizes="(min-width: 1024px) 760px, 94vw" fetchpriority="high" />
</svelte:head>

<!-- ───────────────────────── Hero ─────────────────────────
     One line of promise, one line of proof, one amber button — and the real
     product on the right. The first screenshot is the LCP element: eager +
     fetchpriority=high, fixed aspect ratio so nothing shifts. -->
<section class="hero relative overflow-hidden bg-tnb-paper">
	<div aria-hidden="true" class="blueprint pointer-events-none absolute inset-0"></div>
	<div aria-hidden="true" class="hero-glow pointer-events-none absolute inset-0"></div>
	<div class="relative container mx-auto grid items-center gap-12 px-4 pt-12 pb-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10 lg:pb-24">
		<div class="text-center lg:text-left">
			<p class="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-tnb-ink-soft shadow-sm ring-1 ring-tnb-line">
				<span class="flex gap-0.5" aria-hidden="true">
					{#each suiteModules as sm (sm.key)}<span class="h-2 w-2 rounded-full {SUITE_THEME[sm.key].solid}"></span>{/each}
				</span>
				{t({ en: 'Thai-first cloud ERP for SMEs', th: 'ERP ภาษาไทยสำหรับ SME' })}
			</p>
			<h1 class="text-[2.6rem] leading-[1.08] font-extrabold tracking-tight text-balance text-tnb-ink sm:text-6xl xl:text-[4.25rem]">
				{t({ en: 'Your whole business.', th: 'ทั้งธุรกิจ' })}
				<span class="hero-gradient block">{t({ en: 'One app.', th: 'จบในแอปเดียว' })}</span>
			</h1>
			<p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-tnb-ink-soft sm:text-xl lg:mx-0">
				{t({
					en: 'Shop, stock, sales, people and accounts — in Thai, on every device.',
					th: 'หน้าร้าน สต็อก งานขาย พนักงาน และบัญชี — ภาษาไทย ใช้ได้ทุกอุปกรณ์'
				})}
			</p>
			<div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
				<a href="https://app.tonbab.com/signup" class="btn-amber px-7 py-3.5 text-base">{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
				<a href="#tour" class="btn-soft px-6 py-3.5 text-base"><Play class="h-4 w-4" aria-hidden="true" />{t({ en: 'See the real screens', th: 'ดูหน้าจอจริง' })}</a>
			</div>
			<ul class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-tnb-ink-soft lg:justify-start">
				{#each trust as tr (tr)}
					<li class="inline-flex items-center gap-1.5"><Check class="h-4 w-4 text-emerald-600" aria-hidden="true" />{tr()}</li>
				{/each}
			</ul>
		</div>

		<!-- Product collage: desktop browser + phone, both real screens. -->
		<div class="relative mx-auto w-full max-w-3xl pb-10 sm:pb-14 lg:pr-6">
			<div class="relative">
				{#each HERO_SHOTS as hs, i (hs)}
					<div class="{i === 0 ? 'relative' : 'absolute inset-0'} transition-opacity duration-700 {heroIdx === i ? 'opacity-100' : 'opacity-0'}" aria-hidden={heroIdx !== i}>
						<BrowserFrame shot={hs} {locale} eager={i === 0} sizes="(min-width: 1024px) 760px, 94vw" />
					</div>
				{/each}
			</div>
			<div class="float-a absolute -bottom-2 -left-2 w-[36%] max-w-[190px] sm:w-[30%] sm:-left-6 lg:-left-12">
				<PhoneFrame shot="m-pos" {locale} />
			</div>
			<!-- Live "chips" — small real facts about what the screen shows. -->
			<div class="float-b absolute top-[18%] -right-1 hidden rounded-xl bg-white px-3.5 py-2.5 text-sm shadow-[0_18px_40px_-16px_rgba(23,22,28,0.35)] ring-1 ring-tnb-line sm:block lg:-right-4">
				<p class="flex items-center gap-1.5 font-semibold text-tnb-ink"><span class="h-2 w-2 rounded-full bg-emerald-500"></span>{t({ en: 'Stock updated', th: 'ตัดสต็อกแล้ว' })}</p>
				<p class="text-xs text-tnb-ink-soft">{t({ en: 'POS → warehouse, same second', th: 'หน้าร้าน → คลัง ในวินาทีเดียว' })}</p>
			</div>
			<div class="float-a absolute right-[8%] -bottom-1 hidden rounded-xl bg-tnb-ink px-3.5 py-2.5 text-sm text-white shadow-xl sm:block">
				<p class="font-semibold">✦ Tonbab AI</p>
				<p class="text-xs text-white/70">{t({ en: 'Reads receipts, drafts replies', th: 'อ่านใบเสร็จ ร่างคำตอบแชท' })}</p>
			</div>
			<div class="mt-5 flex justify-center gap-1.5" role="tablist" aria-label={t({ en: 'Screens', th: 'หน้าจอ' })}>
				{#each HERO_SHOTS as hs, i (hs)}
					<button type="button" role="tab" aria-selected={heroIdx === i} aria-label={t(HERO_LABEL[hs])} onclick={() => { heroIdx = i; heroPinned = true; }} class="h-2 rounded-full transition-all {heroIdx === i ? 'w-6 bg-tnb-blue' : 'w-2 bg-tnb-line hover:bg-tnb-ink-soft/40'}"></button>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- ───────────────────── Module strip: what runs in one app ───────────────────── -->
<section class="border-y border-tnb-hair bg-white" aria-labelledby="strip-title">
	<div class="container mx-auto px-4 py-10">
		<h2 id="strip-title" class="text-center text-sm font-semibold text-tnb-ink-soft">{t({ en: 'Seven modules, one database — switch on what you need', th: '7 โมดูล ฐานข้อมูลเดียว — เปิดใช้เฉพาะที่ต้องการ' })}</h2>
		<ul class="no-scrollbar -mx-4 mt-6 flex snap-x gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0">
			{#each suiteModules as sm (sm.key)}
				{@const Icon = MODULE_ICON[sm.key]}
				{@const th = SUITE_THEME[sm.key]}
				<li class="w-[42%] shrink-0 snap-start sm:w-[28%] lg:w-auto">
					<a href={localePath(locale, `/modules/${sm.key}`)} class="group flex h-full flex-col items-center gap-2 rounded-2xl p-4 text-center ring-1 ring-tnb-hair transition hover:-translate-y-0.5 hover:bg-tnb-mist hover:shadow-md">
						<span class="flex h-12 w-12 items-center justify-center rounded-2xl {th.chip} transition group-hover:scale-110"><Icon class="h-6 w-6" aria-hidden="true" /></span>
						<span class="font-semibold text-tnb-ink">{t(sm.name)}</span>
						<span class="text-[13px] leading-snug text-tnb-ink-soft">{t(sm.short)}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ───────────────────── Product tour: real screens, three points each ───────────────────── -->
<section id="tour" class="scroll-mt-20 bg-tnb-mist" aria-labelledby="tour-title">
	<div class="container mx-auto px-4 py-20">
		<h2 id="tour-title" class="section-title">{t({ en: 'See it before you sign up', th: 'ดูหน้าจอจริง ก่อนสมัคร' })}</h2>
		<p class="section-lede">{t({ en: 'Real screens from a demo shop. Pick one.', th: 'หน้าจอจริงจากร้านตัวอย่าง เลือกดูได้เลย' })}</p>
		<div role="tablist" aria-label={t({ en: 'Product tour', th: 'ทัวร์หน้าจอ' })} class="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:justify-center">
			{#each TOUR as stop, i (stop.shot)}
				{@const th = SUITE_THEME[stop.module]}
				{@const Icon = MODULE_ICON[stop.module]}
				<button
					type="button"
					role="tab"
					id="tour-tab-{i}"
					aria-controls="tour-panel"
					aria-selected={tour === i}
					onclick={() => (tour = i)}
					class="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition {tour === i ? 'bg-white text-tnb-ink shadow-md ring-1 ring-tnb-line' : 'text-tnb-ink-soft hover:bg-white/70 hover:text-tnb-ink'}"
				>
					<span class="flex h-6 w-6 items-center justify-center rounded-full {th.chip}"><Icon class="h-3.5 w-3.5" aria-hidden="true" /></span>{t(stop.tab)}
				</button>
			{/each}
		</div>
		<div id="tour-panel" role="tabpanel" aria-labelledby="tour-tab-{tour}" class="mx-auto mt-8 grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
			<div class="relative min-w-0">
				{#each TOUR as stop, i (stop.shot)}
					<div class="{i === 0 ? 'relative' : 'absolute inset-0'} transition-opacity duration-500 {tour === i ? 'opacity-100' : 'pointer-events-none opacity-0'}" aria-hidden={tour !== i}>
						<BrowserFrame shot={stop.shot} {locale} />
					</div>
				{/each}
			</div>
			{#key tour}
				<div class="fade-in">
					<p class="text-xs font-semibold tracking-wider uppercase {SUITE_THEME[activeStop.module].text}">{t(MODULE_LABEL[activeStop.module])}</p>
					<h3 class="mt-2 text-2xl font-bold tracking-tight text-tnb-ink">{t(activeStop.title)}</h3>
					<ul class="mt-5 space-y-3">
						{#each activeStop.points as p (p.en)}
							<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check class="h-3.5 w-3.5" aria-hidden="true" /></span>{t(p)}</li>
						{/each}
					</ul>
					<a href={localePath(locale, activeStop.href)} class="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-tnb-blue hover:underline">{t({ en: 'Learn more', th: 'ดูรายละเอียด' })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
				</div>
			{/key}
		</div>
	</div>
</section>

<!-- ───────────────────── Customers ───────────────────── -->
<section class="border-t border-tnb-hair bg-tnb-mist" aria-labelledby="customers-title">
	<div class="container mx-auto max-w-6xl px-4 pt-14 pb-10">
		<h2 id="customers-title" class="text-center text-sm font-semibold tracking-wider text-tnb-ink-soft uppercase">{t({ en: 'Thai companies running on Tonbab every day', th: 'บริษัทไทยที่ทำงานบน Tonbab ทุกวัน' })}</h2>
		<div class="mt-6"><LogoWall {locale} /></div>
		<p class="mt-5 text-center"><a href={localePath(locale, '/customers')} class="text-sm font-medium text-tnb-blue hover:underline">{t({ en: 'Meet our customers', th: 'ดูลูกค้าของเรา' })} →</a></p>
	</div>
</section>

<!-- ───────────────────── Real numbers ───────────────────── -->
<section class="bg-tnb-mist">
	<div class="container mx-auto px-4 pt-4 pb-16">
		<div class="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
			{#each realStats as s (s.value)}
				<div>
					<!-- countUp only parses a single number; "5 + 3" stays static. -->
					{#if /^[\d,]+\+?$/.test(s.value)}
						<p class="text-4xl font-bold text-tnb-blue-deep tabular-nums" use:countUp>{s.value}</p>
					{:else}
						<p class="text-4xl font-bold text-tnb-blue-deep tabular-nums">{s.value}</p>
					{/if}
					<p class="mt-1.5 text-sm text-tnb-ink-soft">{t(s.label)}</p>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-center text-xs text-tnb-ink-soft">{t({ en: 'Real counts from live customer workspaces, October 2026.', th: 'ตัวเลขจริงจากระบบลูกค้าที่ใช้งานอยู่ ตุลาคม 2569' })}</p>
	</div>
</section>

<!-- ───────────────────── New in Tonbab (Dec 2026) ───────────────────── -->
<section class="border-t border-tnb-hair bg-white" aria-labelledby="new-title">
	<div class="container mx-auto max-w-6xl px-4 py-20">
		<p class="text-sm font-semibold tracking-wider text-tnb-blue uppercase">{t({ en: 'New in Tonbab · December 2026', th: 'ใหม่ใน Tonbab · ธันวาคม 2569' })}</p>
		<h2 id="new-title" class="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-balance text-tnb-ink sm:text-4xl">{t({ en: 'From the first chat to the repeat order', th: 'ตั้งแต่แชทแรก จนถึงออเดอร์ซ้ำ' })}</h2>
		<p class="mt-4 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{t({ en: 'Lead campaigns for your sales team, one inbox for every chat, a membership programme for your shop and direct connections to the marketplaces — all on the same customers and stock.', th: 'แคมเปญลีดสำหรับทีมขาย กล่องแชทรวมทุกช่องทาง ระบบสมาชิกสำหรับร้าน และการเชื่อมมาร์เก็ตเพลสโดยตรง — ใช้ลูกค้าและสต็อกชุดเดียวกันทั้งหมด' })}</p>
		<div class="mt-10 grid gap-5 md:grid-cols-2">
			{#each newFeatures as f (f.key)}
				{@const th = SUITE_THEME[f.module]}
				<a href={localePath(locale, `/features/${f.key}`)} class="group flex min-w-0 flex-col rounded-2xl bg-tnb-mist p-5 ring-1 ring-tnb-hair transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-14px_rgba(23,22,28,0.25)]">
					<FeatureVisual visual={f.visual} {locale} />
					<p class="mt-4 flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase {th.text}"><span class="h-2 w-2 rounded-full {th.solid}"></span>{t(f.eyebrow)}</p>
					<h3 class="mt-1.5 text-lg font-semibold text-tnb-ink group-hover:text-tnb-blue">{t(f.h1)}</h3>
					<p class="mt-1.5 text-[15px] leading-relaxed text-tnb-ink-soft">{t(f.lede)}</p>
					<span class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-tnb-blue">{t({ en: 'See what is live', th: 'ดูสิ่งที่ใช้ได้แล้ว' })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></span>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- ───────────────────── Tonbab × AI ─────────────────────
     Built-in "Tonbab AI" (monthly credits; never name the AI vendor) is the
     main story; your own assistant over MCP is the optional side card, with
     third-party marks via AssistantMark ("works with" only — not in the
     heading, which would read as a partnership). Copy + sources:
     $lib/marketing/ai-data.ts. Fully rendered at rest — no scroll reveal. -->
<section class="relative overflow-hidden bg-tnb-ink" aria-labelledby="ai-title">
	<div aria-hidden="true" class="blueprint-dark pointer-events-none absolute inset-0"></div>
	<div class="relative container mx-auto max-w-6xl px-4 py-20">
		<div class="max-w-3xl">
			<p class="inline-flex items-center gap-1.5 rounded-full border border-violet-300/40 bg-violet-400/10 px-3 py-1 text-sm font-semibold text-violet-200">✦ {t({ en: 'Tonbab AI · built in, every plan', th: 'Tonbab AI · อยู่ในระบบ ทุกแพ็กเกจ' })}</p>
			<h2 id="ai-title" class="mt-4 text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">Tonbab × AI <span class="inline-block">— {t({ en: 'working today', th: 'ใช้งานได้แล้ววันนี้' })}</span></h2>
			<p class="mt-4 text-lg leading-relaxed text-white/70">
				{t({
					en: 'Scan a receipt into an expense claim or a bill, count a pile of stock from one photo. Included in every plan as monthly AI credits — no extra AI subscription, logging off, and always a draft a person checks.',
					th: 'สแกนใบเสร็จเข้าเบิกค่าใช้จ่ายหรือบิลซื้อ นับของทั้งกองจากรูปเดียว รวมอยู่ในทุกแพ็กเกจเป็นเครดิต AI รายเดือน ไม่ต้องสมัคร AI เพิ่ม ปิดการเก็บ log และเป็นฉบับร่างให้คนตรวจเสมอ'
				})}
			</p>
		</div>

		<div class="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr_20rem]">
			{#each builtInLive as f (f.key)}
				<a href={localePath(locale, f.href ?? '/ai')} class="group flex min-w-0 flex-col rounded-2xl bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.5)]">
					<FeatureVisual visual={f.key === 'receipt' ? 'receipt' : 'aicount'} {locale} />
					<h3 class="mt-4 font-semibold text-tnb-ink group-hover:text-tnb-blue">{t(f.title)}<span class="ml-1.5 inline-flex items-center rounded-full border border-violet-300 bg-violet-50 px-1.5 py-px align-middle text-[10.5px] font-semibold text-violet-700">✦ AI · {t(f.credits)}</span></h3>
					<p class="mt-1 text-[14px] leading-snug text-tnb-ink-soft">{t(f.where)}</p>
				</a>
			{/each}

			<!-- Optional: your own assistant over MCP -->
			<div class="flex min-w-0 flex-col rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
				<p class="text-xs font-semibold tracking-wider text-tnb-amber uppercase">{t({ en: 'Optional · your own assistant', th: 'ทางเลือกเสริม · ผู้ช่วยของคุณเอง' })}</p>
				<h3 class="mt-2 font-semibold text-white">{t({ en: 'Ask Tonbab from the AI you already use', th: 'ถาม Tonbab จาก AI ที่คุณใช้อยู่' })}</h3>
				<p class="mt-3 text-[11.5px] text-white/60">{t({ en: 'Works with', th: 'ใช้ได้กับ' })}</p>
				<ul class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-white">
					{#each assistants as a (a.key)}<li><AssistantMark key={a.key} tone="dark" size="sm" /></li>{/each}
				</ul>
				<div class="mt-4 space-y-2 text-[13.5px]" aria-hidden="true">
					<p class="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-tnb-blue px-3 py-1.5 text-white">{t({ en: 'Which POs are still waiting for delivery?', th: 'PO ไหนค้างรับของบ้าง' })}</p>
					<div class="w-fit max-w-[95%] rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-white/85">
						<p>{t({ en: '2 POs are still open:', th: 'ยังค้างรับ 2 ใบ:' })}</p>
						<p class="mt-1 font-mono text-[12px] text-white/70">PO-0154 · 40/100 · {t({ en: 'due Fri', th: 'ครบกำหนดศุกร์' })}</p>
						<p class="font-mono text-[12px] text-white/70">PO-0161 · 0/12</p>
					</div>
				</div>
				<p class="mt-2 text-[11.5px] text-white/50">{t({ en: 'Example data', th: 'ข้อมูลตัวอย่าง' })}</p>
				<p class="mt-auto pt-4 text-[13.5px] leading-snug text-white/70">{t({ en: 'Connect via MCP with your own assistant account. Uses no Tonbab AI credits — it shares your plan’s API quota.', th: 'เชื่อมผ่าน MCP ด้วยบัญชีผู้ช่วยของคุณเอง ไม่ใช้เครดิต AI ของ Tonbab ใช้โควตา API ของแพ็กเกจ' })}</p>
				<p class="mt-2 text-[11px] leading-snug text-white/45">{t({ en: 'Trademarks of their respective owners. Not affiliated with or endorsed by them.', th: 'เครื่องหมายการค้าเป็นของเจ้าของแต่ละราย Tonbab ไม่ได้เกี่ยวข้องหรือได้รับการรับรองจากบริษัทเหล่านี้' })}</p>
			</div>
		</div>

		<div class="mt-10 flex flex-wrap items-center gap-3">
			<a href={localePath(locale, '/ai')} class="btn-primary px-6 py-3 text-base">{t({ en: 'Explore Tonbab AI', th: 'ดู AI ของ Tonbab ทั้งหมด' })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
			<a href={localePath(locale, '/ai') + '#credits'} class="inline-flex items-center rounded-lg px-5 py-3 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">{t({ en: 'AI credits per plan', th: 'เครดิต AI ตามแพ็กเกจ' })}</a>
		</div>
	</div>
</section>

<!-- ───────────────────── Use cases ───────────────────── -->
<section class="bg-white">
	<div class="container mx-auto px-4 py-20">
		<h2 class="section-title">{t({ en: 'How every team runs better on Tonbab', th: 'ทุกทีมทำงานได้ดีขึ้นด้วย Tonbab' })}</h2>
		<p class="section-lede">{t({ en: 'The same records flow from sales to the warehouse to the technician — nobody re-types an order.', th: 'ข้อมูลชุดเดียวไหลจากฝ่ายขาย ไปคลังสินค้า ไปจนถึงช่าง — ไม่มีใครต้องพิมพ์ออเดอร์ซ้ำ' })}</p>
		<div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each useCases as uc (uc.key)}
				{@const th = SUITE_THEME[uc.module]}
				<article class="flex flex-col overflow-hidden rounded-2xl border border-tnb-line bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_34px_-14px_rgba(23,22,28,0.25)]">
					<div class="relative h-36 overflow-hidden p-4 {th.wash}" aria-hidden="true">
						{#if uc.key === 'jobcost'}
							<div class="rounded-lg bg-white p-3 shadow-sm">
								<p class="text-[10px] text-tnb-ink-soft">JC-2026-014</p>
								<div class="mt-1.5 h-2 rounded-full bg-tnb-line"><div class="h-2 w-[68%] rounded-full {th.solid}"></div></div>
								<div class="mt-2 grid grid-cols-3 gap-1 text-[9.5px] text-tnb-ink-soft">
									<span>PO ฿412k</span><span>WO ฿138k</span><span>DN ฿21k</span>
								</div>
							</div>
							<span class="absolute right-4 bottom-3 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-emerald-700 shadow-sm">฿304k {t({ en: 'left', th: 'คงเหลือ' })}</span>
						{:else if uc.key === 'approve'}
							<div class="mx-auto w-36 rounded-2xl border-4 border-tnb-ink bg-white p-2 shadow-md">
								{#each [{ k: 'PR-0144', c: 'bg-blue-500' }, { k: '🌴 2d', c: 'bg-violet-500' }, { k: 'PO-0154', c: 'bg-blue-500' }] as a (a.k)}
									<div class="mb-1 flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1 text-[9px]">
										<span class="h-2 w-2 rounded-full {a.c}"></span>
										<span class="flex-1 text-tnb-ink">{a.k}</span>
										<span class="font-bold text-emerald-600">✓</span>
									</div>
								{/each}
							</div>
						{:else if uc.key === 'chat'}
							<div class="space-y-1.5 text-[10.5px]">
								<span class="block w-fit rounded-xl rounded-bl-sm bg-white px-2.5 py-1 shadow-sm"><b class="mr-1 text-[#06C755]">LINE</b>{t({ en: 'In stock?', th: 'มีของไหม' })}</span>
								<span class="ml-auto block w-fit rounded-xl rounded-br-sm px-2.5 py-1 text-white {th.solid}">{t({ en: 'Yes! Order opened ✓', th: 'มีครับ เปิดออเดอร์แล้ว ✓' })}</span>
								<span class="block w-fit rounded-lg bg-white px-2.5 py-1 font-semibold shadow-sm">PromptPay · ฿780</span>
							</div>
						{:else}
							<div class="flex h-full items-center justify-center gap-3">
								<div class="rounded-lg bg-white p-2 text-[10px] shadow-sm">
									<p class="font-semibold text-tnb-ink">📍 {t({ en: 'Checked in', th: 'เช็คอินแล้ว' })}</p>
									<p class="text-tnb-ink-soft">09:42 · GPS ±8 m</p>
								</div>
								<div class="rounded-lg bg-white p-2 text-[10px] shadow-sm">
									<p class="font-semibold text-tnb-ink">✍️ {t({ en: 'Signed', th: 'เซ็นรับแล้ว' })}</p>
									<p class="text-tnb-ink-soft">{t({ en: '3 photos', th: 'รูป 3 ใบ' })}</p>
								</div>
							</div>
						{/if}
					</div>
					<div class="flex flex-1 flex-col p-5">
						<p class="text-xs font-semibold uppercase tracking-wider {th.text}">{t(MODULE_LABEL[uc.module])}</p>
						<h3 class="mt-1.5 text-lg font-semibold leading-snug text-tnb-ink">{t(uc.title)}</h3>
						<p class="mt-2 text-[15px] leading-relaxed text-tnb-ink-soft">{t(uc.body)}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ───────────────────── One platform: every app ───────────────────── -->
<section id="apps" class="scroll-mt-20 bg-tnb-mist" aria-labelledby="apps-title">
	<div class="container mx-auto px-4 py-20">
		<h2 id="apps-title" class="section-title">{t({ en: 'One platform. Every app your business runs on.', th: 'แพลตฟอร์มเดียว ครบทุกแอปที่ธุรกิจต้องใช้' })}</h2>
		<p class="section-lede">{t({ en: 'Turn modules on as you grow. They share one customer list, one product catalogue and one stock ledger.', th: 'เปิดโมดูลเพิ่มได้ตามการเติบโต ทุกโมดูลใช้รายชื่อลูกค้า แคตตาล็อกสินค้า และบัญชีสต็อกชุดเดียวกัน' })}</p>

		<!-- One quiet card per module with a plain icon + name list: the whole suite scans
		     at a glance instead of 40 bordered cards. Every app still links to its page. -->
		<div class="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
			{#each appGroups as g (g.key)}
				{@const th = SUITE_THEME[g.key]}
				{@const ModIcon = MODULE_ICON[g.key]}
				<div class="rounded-2xl bg-white p-4 ring-1 ring-tnb-hair sm:p-5">
					<h3 class="flex items-center gap-2">
						<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg {th.chip}"><ModIcon class="h-4 w-4" aria-hidden="true" /></span>
						{#if g.key === 'platform'}
							<span class="min-w-0 font-semibold text-tnb-ink">{t(MODULE_LABEL[g.key])}</span>
						{:else}
							<a href={localePath(locale, `/modules/${g.key}`)} class="min-w-0 font-semibold text-tnb-ink hover:underline">{t(MODULE_LABEL[g.key])}</a>
						{/if}
						<span class="ml-auto text-xs text-tnb-ink-soft">{g.apps.length}<span class="sr-only"> {t({ en: 'apps', th: 'แอป' })}</span></span>
					</h3>
					<ul class="mt-3 space-y-0.5 border-t border-tnb-hair pt-3">
						{#each g.apps as app (app.name.en)}
							{@const Icon = ICONS[app.icon] ?? Layers}
							<li>
								<a href={appHref(app)} title={t(app.body)} class="group -mx-2 flex items-start gap-2 rounded-md px-2 py-1 text-[14px] leading-snug text-tnb-ink-soft transition hover:bg-tnb-mist hover:text-tnb-ink">
									<Icon class="mt-0.5 h-4 w-4 shrink-0 {th.text} opacity-80 group-hover:opacity-100" aria-hidden="true" />
									<span class="min-w-0">{t(app.name)}</span>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
		<p class="mt-8 text-center"><a href={localePath(locale, '/modules')} class="btn-soft">{t({ en: `Explore all ${suiteApps.length} apps`, th: `ดูทั้ง ${suiteApps.length} แอป` })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a></p>
	</div>
</section>

<!-- ───────────────────── Connected loop ───────────────────── -->
<section class="bg-white">
	<div class="container mx-auto px-4 py-20">
		<h2 class="section-title">{t({ en: 'Follow one order through the whole business', th: 'ตามออเดอร์หนึ่งใบผ่านทั้งธุรกิจ' })}</h2>
		<p class="section-lede">{t({ en: 'Because every module shares one database, each step picks up where the last one left off.', th: 'เพราะทุกโมดูลใช้ฐานข้อมูลเดียวกัน ทุกขั้นตอนจึงรับช่วงต่อจากขั้นก่อนหน้าได้ทันที' })}</p>

		<div class="mx-auto mt-12 max-w-5xl">
			<div class="relative">
				<div aria-hidden="true" class="absolute top-5 right-5 left-5 h-0.5 bg-tnb-line"></div>
				<div aria-hidden="true" class="absolute top-5 right-5 left-5 h-0.5 origin-left bg-tnb-ink/70 transition-transform duration-500" style="transform:scaleX({step / (loopSteps.length - 1)})"></div>
				<ol class="relative flex justify-between">
					{#each loopSteps as s, i (i)}
						{@const th = SUITE_THEME[s.module]}
						<!-- Edge labels hang inward so the w-24 caption never pokes past the page edge. -->
						<li class="flex w-10 flex-col {i === 0 ? 'items-start' : i === loopSteps.length - 1 ? 'items-end' : 'items-center'}">
							<button
								type="button"
								onclick={() => { step = i; playing = false; }}
								aria-current={step === i ? 'step' : undefined}
								aria-label={t(s.doc)}
								class="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ring-4 ring-white transition
									{i <= step ? `${th.solid} text-white` : 'bg-tnb-line text-tnb-ink-soft hover:bg-tnb-wash-deep'} {step === i ? 'scale-110 shadow-lg' : ''}"
							>{i + 1}</button>
							<span class="mt-2 hidden w-24 text-[11.5px] leading-tight font-medium md:block {i === 0 ? 'text-left' : i === loopSteps.length - 1 ? 'text-right' : 'text-center'} {step === i ? th.text : 'text-tnb-ink-soft'}">{t(s.doc)}</span>
						</li>
					{/each}
				</ol>
			</div>

			<div class="mt-8 grid items-stretch gap-4 md:grid-cols-[1fr_auto]">
				{#key step}
					<div class="fade-in rounded-2xl border-2 p-6 {SUITE_THEME[loopStep.module].ring} {SUITE_THEME[loopStep.module].wash}">
						<p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider {SUITE_THEME[loopStep.module].text}">
							<span class="h-2 w-2 rounded-full {SUITE_THEME[loopStep.module].solid}"></span>
							{t(MODULE_LABEL[loopStep.module])} · {t(loopStep.doc)}
						</p>
						<h3 class="mt-2 text-xl font-bold text-tnb-ink">{t(loopStep.title)}</h3>
						<p class="mt-2 max-w-2xl leading-relaxed text-tnb-ink-soft">{t(loopStep.body)}</p>
					</div>
				{/key}
				<div class="flex items-center gap-2 md:flex-col md:justify-center">
					<button type="button" onclick={() => (playing = !playing)} class="inline-flex items-center gap-1.5 rounded-lg border border-tnb-line px-3 py-2 text-sm font-medium text-tnb-ink hover:bg-tnb-wash" aria-pressed={playing}>
						{#if playing}<Pause class="h-4 w-4" aria-hidden="true" />{t({ en: 'Pause', th: 'หยุด' })}{:else}<Play class="h-4 w-4" aria-hidden="true" />{t({ en: 'Play', th: 'เล่น' })}{/if}
					</button>
					<button type="button" onclick={() => { step = (step + 1) % loopSteps.length; playing = false; }} class="inline-flex items-center gap-1.5 rounded-lg bg-tnb-ink px-3 py-2 text-sm font-medium text-white hover:bg-tnb-ink/90">
						{t({ en: 'Next', th: 'ถัดไป' })}<ArrowRight class="h-4 w-4" aria-hidden="true" />
					</button>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ───────────────────── Thai-first — ink band ───────────────────── -->
<section class="bg-tnb-ink">
	<div class="container mx-auto px-4 py-20">
		<p class="text-center text-sm font-semibold tracking-wider text-tnb-amber uppercase">{t({ en: 'Made in Thailand, for Thailand', th: 'สร้างในไทย เพื่อธุรกิจไทย' })}</p>
		<h2 class="mt-3 text-center text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">{t({ en: 'Built for how Thai businesses actually work', th: 'ออกแบบตามวิธีทำงานจริงของธุรกิจไทย' })}</h2>
		<div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each thaiPoints as p (p.icon)}
				{@const Icon = ICONS[p.icon] ?? Layers}
				<div class="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.09]">
					<span class="flex h-10 w-10 items-center justify-center rounded-xl bg-tnb-amber/15 text-tnb-amber"><Icon class="h-5 w-5" aria-hidden="true" /></span>
					<h3 class="mt-4 font-semibold text-white">{t(p.title)}</h3>
					<p class="mt-1.5 text-[15px] leading-relaxed text-white/65">{t(p.body)}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ───────────────────── Standout features ───────────────────── -->
<section class="bg-tnb-mist">
	<div class="container mx-auto px-4 py-20">
		<h2 class="section-title">{t({ en: 'What other systems leave out', th: 'สิ่งที่ระบบทั่วไปไม่มี' })}</h2>
		<p class="section-lede">{t({ en: 'Each one has its own page with the real status — live, in development or coming soon.', th: 'แต่ละเรื่องมีหน้าอธิบายพร้อมสถานะตามจริง — ใช้งานได้ กำลังพัฒนา หรือเร็ว ๆ นี้' })}</p>
		<ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each features as f (f.key)}
				{@const th = SUITE_THEME[f.module]}
				<li>
					<a href={localePath(locale, `/features/${f.key}`)} class="group flex h-full flex-col rounded-xl border border-tnb-line/60 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
						<span class="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase {th.text}"><span class="h-2 w-2 rounded-full {th.solid}"></span>{t(MODULE_LABEL[f.module])}</span>
						<span class="mt-2 font-semibold text-tnb-ink group-hover:text-tnb-blue">{t(f.keyword)}{#if f.ai}<span class="ml-1.5 inline-flex items-center gap-0.5 rounded-full border border-violet-300 bg-violet-50 px-1.5 py-px align-middle text-[10.5px] font-semibold text-violet-700" title="AI">✦ AI</span>{/if}</span>
						<span class="mt-1.5 text-[14px] leading-snug text-tnb-ink-soft">{t(f.lede)}</span>
					</a>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-center"><a href={localePath(locale, '/features')} class="btn-soft">{t({ en: 'All features', th: 'ดูฟีเจอร์ทั้งหมด' })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a></p>
	</div>
</section>

<!-- ───────────────────── Kiosks & mobile ───────────────────── -->
<section class="overflow-hidden bg-white">
	<div class="container mx-auto grid items-center gap-14 px-4 py-20 lg:grid-cols-2">
		<div>
			<p class="text-sm font-semibold tracking-wider text-tnb-blue uppercase">{t({ en: 'On the floor, not just the office', th: 'ใช้ได้ถึงหน้างาน ไม่ใช่แค่ในออฟฟิศ' })}</p>
			<h2 class="mt-3 text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{t({ en: 'Kiosk apps for every station', th: 'แอปคีออสก์สำหรับทุกสถานี' })}</h2>
			<p class="mt-4 leading-relaxed text-tnb-ink-soft">{t({ en: 'Put a tablet at the packing bench, the production line or the counter. Operators sign in with a PIN, and everything they do lands in the same records the office sees.', th: 'วางแท็บเล็ตไว้ที่โต๊ะแพ็ก ไลน์ผลิต หรือหน้าร้าน พนักงานเข้าใช้ด้วย PIN และทุกอย่างที่ทำจะลงในข้อมูลชุดเดียวกับที่ออฟฟิศเห็น' })}</p>
			<p class="mt-4"><a href={localePath(locale, '/features/kiosk')} class="font-medium text-tnb-blue hover:underline">{t({ en: 'How the kiosk apps work', th: 'ดูการทำงานของแอปคีออสก์' })} →</a></p>
			<div class="mt-8 space-y-3">
				{#each kiosks as k (k.icon)}
					{@const Icon = ICONS[k.icon] ?? Layers}
					<div class="flex gap-4 rounded-xl border border-tnb-line p-4">
						<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tnb-wash text-tnb-blue"><Icon class="h-5 w-5" aria-hidden="true" /></span>
						<div>
							<h3 class="font-semibold text-tnb-ink">{t(k.name)}</h3>
							<p class="mt-0.5 text-[15px] leading-relaxed text-tnb-ink-soft">{t(k.body)}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<!-- Tablet + phone illustration -->
		<div class="relative mx-auto mb-8 w-full max-w-sm" aria-hidden="true">
			<div class="rounded-[2rem] border-[10px] border-tnb-ink bg-white p-5 shadow-2xl">
				<p class="text-center text-sm font-semibold text-tnb-ink">{t({ en: 'Enter your PIN', th: 'กรอก PIN ของคุณ' })}</p>
				<div class="mt-3 flex justify-center gap-2">
					{#each [0, 1, 2, 3] as d (d)}<span class="h-3 w-3 rounded-full {d < 2 ? 'bg-tnb-blue' : 'bg-tnb-line'}"></span>{/each}
				</div>
				<div class="mx-auto mt-4 grid max-w-56 grid-cols-3 gap-2">
					{#each ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'] as k, i (i)}
						<span class="flex h-11 items-center justify-center rounded-xl text-lg font-semibold {k ? 'bg-tnb-wash text-tnb-ink' : ''}">{k}</span>
					{/each}
				</div>
			</div>
			<div class="absolute -right-2 -bottom-8 w-36 rounded-[1.6rem] border-[7px] border-tnb-ink bg-white p-2.5 shadow-xl sm:-right-12">
				<p class="text-[10px] font-semibold text-tnb-ink">{t({ en: 'Approvals', th: 'รออนุมัติ' })}</p>
				{#each [{ c: 'bg-blue-500', l: 'PR-0144' }, { c: 'bg-violet-500', l: '🌴 2d' }, { c: 'bg-blue-500', l: 'PO-0154' }] as r (r.l)}
					<div class="mt-1.5 flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1 text-[9px]">
						<span class="h-2 w-2 rounded-full {r.c}"></span><span class="flex-1 text-tnb-ink">{r.l}</span><span class="font-bold text-emerald-600">✓</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- ───────────────────── FAQ ───────────────────── -->
<section class="bg-white">
	<div class="container mx-auto max-w-3xl px-4 py-20">
		<h2 class="section-title">{m.mkt_faq_title()}</h2>
		<div class="mt-10 space-y-3">
			{#each faqs as f (f.q)}
				<details class="group rounded-xl border border-tnb-line bg-white p-5 open:border-tnb-blue/40 open:bg-tnb-wash/40">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-tnb-ink marker:content-none">
						{f.q()}<span class="text-xl leading-none text-tnb-blue transition group-open:rotate-45" aria-hidden="true">+</span>
					</summary>
					<p class="mt-3 leading-relaxed text-tnb-ink-soft">{f.a()}</p>
				</details>
			{/each}
		</div>
		<p class="mt-7 text-center">
			<a href={localePath(locale, '/faq')} class="font-medium text-tnb-blue hover:underline">{m.mkt_faq_more()}</a>
			<span class="mx-2 text-tnb-line">|</span>
			<a href={localePath(locale, '/compare')} class="font-medium text-tnb-blue hover:underline">{m.mkt_why_cta()}</a>
		</p>
	</div>
</section>

<!-- ───────────────────── Final CTA ───────────────────── -->
<section class="relative overflow-hidden bg-tnb-ink">
	<div aria-hidden="true" class="blueprint-dark pointer-events-none absolute inset-0"></div>
	<div class="relative container mx-auto px-4 py-20 text-center">
		<h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">{m.mkt_cta_title()}</h2>
		<p class="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">{m.mkt_cta_subtitle()}</p>
		<div class="mt-9 flex flex-wrap items-center justify-center gap-4">
			<a href="https://app.tonbab.com/signup" class="btn-amber px-7 py-3.5 text-base">{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
			<a href={localePath(locale, '/docs')} class="inline-flex items-center rounded-lg px-6 py-3 text-base font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">{m.mkt_cta_secondary()}</a>
		</div>
	</div>
</section>

<style>
	.hero-glow {
		background:
			radial-gradient(60% 50% at 85% 20%, rgba(91, 140, 255, 0.22), transparent 70%),
			radial-gradient(40% 40% at 10% 90%, rgba(245, 166, 35, 0.12), transparent 70%);
	}
	.hero-gradient {
		background: linear-gradient(90deg, #1d3fa8, #2e5ce6 45%, #5b8cff);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		padding-bottom: 0.08em;
	}
	.float-a {
		animation: float 7s ease-in-out infinite;
	}
	.float-b {
		animation: float 8s ease-in-out -3s infinite;
	}
	@keyframes float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-8px);
		}
	}
	.no-scrollbar {
		scrollbar-width: none;
	}
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}
	.blueprint {
		background-image:
			linear-gradient(rgba(46, 92, 230, 0.07) 1px, transparent 1px),
			linear-gradient(90deg, rgba(46, 92, 230, 0.07) 1px, transparent 1px);
		background-size: 32px 32px;
		mask-image: radial-gradient(ellipse at 50% 0%, #000 40%, transparent 80%);
	}
	.blueprint-dark {
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
		background-size: 32px 32px;
		mask-image: radial-gradient(ellipse at 50% 100%, #000 30%, transparent 75%);
	}
	.section-title {
		text-align: center;
		font-size: 2rem;
		line-height: 1.15;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: var(--color-tnb-ink);
		text-wrap: balance;
	}
	@media (min-width: 640px) {
		.section-title {
			font-size: 3rem;
		}
	}
	/* Thai marks stack above/below the line — no negative tracking, a bit more leading. */
	:global(html[lang='th']) .section-title {
		letter-spacing: normal;
		line-height: 1.3;
	}
	.section-lede {
		margin: 1rem auto 0;
		max-width: 42rem;
		text-align: center;
		line-height: 1.65;
		color: var(--color-tnb-ink-soft);
	}
	.fade-in {
		animation: fade-in 0.4s ease-out;
	}
	@keyframes fade-in {
		from { opacity: 0.2; transform: translateY(6px); }
		to { opacity: 1; transform: none; }
	}
	@media (prefers-reduced-motion: reduce) {
		.fade-in, .float-a, .float-b { animation: none; }
	}
</style>
