<script lang="ts">
	/**
	 * Pricing (2026-11-16, owner-approved plans, repriced 2026-12-19). Numbers mirror the
	 * product's single source, codustry/workflow src/lib/shared/plans.ts —
	 * change them there first, then here. Layout after notion.com/pricing: two
	 * plan panels (annual billing only — no monthly plan, no Free plan), "everything in X, and:" lists,
	 * then a comparison
	 * table grouped by module, each module in its own colour (the same colours
	 * the app uses), add-ons, FAQ.
	 *
	 * AI credits (plans.ts `ai_credits`, 2026-11-19): a monthly allowance per plan,
	 * shown as a core row, a bullet on each plan card and FAQ 9. Size, not a
	 * feature gate — every AI feature is on every plan.
	 *
	 * Every plan button goes to self-serve signup (app.tonbab.com/signup — a new
	 * company starts on the 90-day Business trial, then the account is read-only
	 * until a plan is chosen); Enterprise emails us.
	 */
	import * as m from '$lib/paraglide/messages';
	import { baht } from '$lib/marketing/website-services-data';
	import { localePath, toLocale } from '$lib/i18n';
	import LIcon from '$lib/components/www/LIcon.svelte';
	import { PRICING_SPRITE } from '$lib/components/www/home-sprite.generated';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
		type Cell = boolean | string;
	/** One value per plan, cheapest first: Starter, Standard, Business, Enterprise. */
	type Row = { label: () => string; v: [Cell, Cell, Cell, Cell] };
	type Tone = 'slate' | 'blue' | 'orange' | 'fuchsia' | 'violet' | 'teal' | 'sky' | 'indigo' | 'cyan' | 'emerald';
	type Group = { key: string; title: () => string; tone: Tone; icon: string; rows: Row[]; note?: () => string; link?: { href: string; label: () => string } };

	const thb = (n: number) => '฿' + n.toLocaleString('en-US');
	const mailto = (subject: string) => `mailto:sales@codustry.com?subject=${encodeURIComponent(subject)}`;
	const U = () => m.pr_unlimited();
	/** Included from plan number `i` upward (0 = Starter … 3 = Enterprise). */
	const from = (i: number): Row['v'] => [0 >= i, 1 >= i, 2 >= i, 3 >= i];

	// One colour per module — the app's own module colours. Full class names so Tailwind keeps them.
	const TONE: Record<Tone, { band: string; chip: string; bar: string; tick: string; dot: string }> = {
		slate: { band: 'bg-slate-200 text-slate-800', chip: 'bg-slate-100 text-slate-700 hover:bg-slate-200', bar: 'border-l-slate-400', tick: 'text-slate-600', dot: 'bg-slate-500' },
		blue: { band: 'bg-blue-100 text-blue-800', chip: 'bg-blue-50 text-blue-700 hover:bg-blue-100', bar: 'border-l-blue-500', tick: 'text-blue-600', dot: 'bg-blue-500' },
		orange: { band: 'bg-orange-100 text-orange-800', chip: 'bg-orange-50 text-orange-700 hover:bg-orange-100', bar: 'border-l-orange-500', tick: 'text-orange-600', dot: 'bg-orange-500' },
		fuchsia: { band: 'bg-fuchsia-100 text-fuchsia-800', chip: 'bg-fuchsia-50 text-fuchsia-700 hover:bg-fuchsia-100', bar: 'border-l-fuchsia-500', tick: 'text-fuchsia-600', dot: 'bg-fuchsia-500' },
		violet: { band: 'bg-violet-100 text-violet-800', chip: 'bg-violet-50 text-violet-700 hover:bg-violet-100', bar: 'border-l-violet-500', tick: 'text-violet-600', dot: 'bg-violet-500' },
		teal: { band: 'bg-teal-100 text-teal-800', chip: 'bg-teal-50 text-teal-700 hover:bg-teal-100', bar: 'border-l-teal-500', tick: 'text-teal-600', dot: 'bg-teal-500' },
		sky: { band: 'bg-sky-100 text-sky-800', chip: 'bg-sky-50 text-sky-700 hover:bg-sky-100', bar: 'border-l-sky-500', tick: 'text-sky-600', dot: 'bg-sky-500' },
		indigo: { band: 'bg-indigo-100 text-indigo-800', chip: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100', bar: 'border-l-indigo-500', tick: 'text-indigo-600', dot: 'bg-indigo-500' },
		cyan: { band: 'bg-cyan-100 text-cyan-800', chip: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100', bar: 'border-l-cyan-500', tick: 'text-cyan-600', dot: 'bg-cyan-500' },
		emerald: { band: 'bg-emerald-100 text-emerald-800', chip: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100', bar: 'border-l-emerald-500', tick: 'text-emerald-600', dot: 'bg-emerald-500' }
	};

	const groups: Group[] = [
		{
			key: 'core', title: m.pr_g_core, tone: 'slate', icon: 'LayoutGrid',
			rows: [
				{ label: m.pr_r_members, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_storage, v: ['15 GB', '50 GB', '100 GB', '500 GB'] },
				{ label: m.pr_r_backup, v: [m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon()] },
				{ label: m.pr_r_file, v: ['200 MB', '1 GB', '5 GB', '10 GB'] },
				{ label: m.pr_r_ai_credits, v: ['300', '1,000', '3,000', '10,000'] },
				{ label: m.pr_r_multi_company, v: from(3) },
				{ label: m.pr_r_branches, v: [m.pr_br_cmp_starter(), m.pr_br_cmp_standard(), m.pr_br_cmp_business(), m.pr_br_cmp_enterprise()] }
			],
			note: m.pr_ai_note,
			link: { href: '/features/ai-count', label: m.pr_ai_link }
		},
		{
			key: 'operation', title: m.pr_g_operation, tone: 'blue', icon: 'Boxes',
			rows: [
				{ label: m.pr_r_products, v: ['1,000', '5,000', U(), U()] },
				{ label: m.pr_r_warehouses, v: ['10', '25', '100', U()] },
				{ label: m.pr_r_outside_stock, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_pos_month, v: ['100', '300', U(), U()] },
				{ label: m.pr_r_lots, v: from(0) },
				{ label: m.pr_r_rfq, v: from(0) },
				{ label: m.pr_r_manufacturing, v: from(0) },
				{ label: m.pr_r_accounting, v: from(0) }
			]
		},
		{
			key: 'commerce', title: m.pr_g_commerce, tone: 'orange', icon: 'ShoppingBag',
			rows: [
				{ label: m.pr_r_brands, v: ['1', '2', '5', U()] },
				{ label: m.pr_r_shops, v: ['2', '5', '15', U()] },
				{ label: m.pr_r_pos_devices, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_orders, v: ['1,000', '3,000', U(), U()] },
				{ label: m.pr_r_beam, v: from(0) },
				{ label: m.pr_r_promptpay, v: from(0) },
				{ label: m.pr_r_kitchen, v: from(0) },
				{ label: m.pr_r_channels, v: from(0) },
				{ label: m.pr_r_domain, v: from(0) }
			]
		},
		{
			key: 'crm', title: m.pr_g_crm, tone: 'fuchsia', icon: 'Handshake',
			rows: [
				{ label: m.pr_r_customers, v: ['1,000', '5,000', U(), U()] },
				{ label: m.pr_r_deals, v: ['200', '1,000', U(), U()] },
				{ label: m.pr_r_egp, v: from(0) },
				{ label: m.pr_r_visits, v: from(0) }
			]
		},
		{
			key: 'people', title: m.pr_g_people, tone: 'violet', icon: 'Users',
			rows: [
				{ label: m.pr_r_employees, v: ['10', '50', '200', U()] },
				{ label: m.pr_r_payroll, v: from(0) },
				{ label: m.pr_r_recruit, v: from(0) },
				{ label: m.pr_r_hik, v: [m.pr_addon(), m.pr_addon(), m.pr_addon(), m.pr_included()] }
			]
		},
		{
			key: 'service', title: m.pr_g_service, tone: 'teal', icon: 'Wrench',
			rows: [
				{ label: m.pr_r_jobs, v: ['50', '200', U(), U()] },
				{ label: m.pr_r_quotes, v: from(0) }
			]
		},
		{
			key: 'docs', title: m.pr_g_docs, tone: 'sky', icon: 'FileText',
			rows: [
				{ label: m.pr_r_pages, v: ['500', '2,000', U(), U()] },
				{ label: m.pr_r_share, v: from(0) },
				{ label: m.pr_r_dbs, v: from(0) }
			]
		},
		{
			// Compliance & Audits (plans.ts, owner 2026-12-26): the one module NOT on every plan.
			// Business buys standards as add-ons (prices still proposed, so not shown); Enterprise
			// includes them (ENTERPRISE_INCLUDES); PDPA pack from Business. Invite-only early access.
			// Inline strings, not messages/*.json, to stay clear of the Khao Pad engine sync PR.
			key: 'compliance', title: () => (locale === 'th' ? 'มาตรฐานและการตรวจประเมิน (early access)' : 'Compliance & Audits (early access)'), tone: 'emerald', icon: 'BadgeCheck',
			rows: [
				{ label: () => (locale === 'th' ? 'มาตรฐาน ISO 9001' : 'ISO 9001 standard'), v: [false, false, locale === 'th' ? 'ส่วนเสริมต่อมาตรฐาน' : 'Add-on per standard', locale === 'th' ? 'รวมแล้ว' : 'Included'] },
				{ label: () => (locale === 'th' ? 'ชุด PDPA' : 'PDPA pack'), v: from(2) }
			],
			note: () => (locale === 'th' ? 'เปิดแบบเชิญทีละบริษัท ราคาส่วนเสริมต่อมาตรฐานจะแจ้งก่อนเปิดใช้งานทั่วไป' : 'Invite-only, one company at a time. Add-on pricing per standard will be announced before general release.'),
			link: { href: '/features/compliance-audits', label: () => (locale === 'th' ? 'ขอสิทธิ์ใช้งาน' : 'Request access') }
		},
		{
			// plans.ts F('accounting', 'free') — owner, 2026-11-18: every feature on every plan.
			key: 'accounting', title: m.pr_g_accounting, tone: 'indigo', icon: 'Calculator',
			rows: [
				{ label: m.pr_r_acc_sales, v: from(0) },
				{ label: m.pr_r_acc_bills, v: from(0) },
				{ label: m.pr_r_acc_tax, v: from(0) },
				// No tax / compliance paywall (owner 2026-12-27, app plans.ts TAX_COMPLIANCE_FEATURES): every plan.
				// Inline strings, like the Compliance group, to stay clear of the Khao Pad engine sync PR.
				{ label: () => (locale === 'th' ? 'กระทบยอดเงินฝากธนาคาร' : 'Bank reconciliation'), v: from(0) },
				{ label: () => (locale === 'th' ? 'ชุดไฟล์ยื่นภาษีรายเดือนให้กรมสรรพากร (CSV และ Excel)' : 'Monthly Revenue Department filing pack (CSV and Excel)'), v: from(0) },
				{ label: m.pr_r_acc_books, v: from(0) },
				// FREE_ACCOUNTANT_SEATS = 2 in the app (owner 2026-12-27).
				{ label: () => (locale === 'th' ? 'ที่นั่งฟรีสำหรับนักบัญชีภายนอก' : 'Free seats for your outside accountant'), v: ['2', '2', '2', '2'] }
			],
			note: () =>
				locale === 'th'
					? 'บัญชีและภาษีอยู่ในทุกแพ็กเกจ ไม่ต้องอัปเกรดเพื่อทำให้ถูกกฎหมาย: รายงาน VAT และภาษีหัก ณ ที่จ่าย 50 ทวิ กระทบยอดธนาคาร และไฟล์ยื่นกรมสรรพากร เชิญสำนักงานบัญชีของคุณเข้าใช้ฟรีได้ 2 คน เห็นเฉพาะงานบัญชีและภาษี ไม่เห็นเงินเดือน แพ็กเกจต่างกันแค่ขนาด'
					: "Accounting and tax are in every plan. Staying legal is never an upgrade: VAT and WHT reports, 50 Tawi certificates, bank reconciliation and RD filing files. Invite up to 2 outside accountants free; they see accounting and tax only, never payroll. Plans differ only by size.",
			link: { href: '/modules/accounting', label: m.pr_accounting_cta }
		},
		{
			// Mirrors plans.ts API_LIMITS. Every plan can read and create drafts.
			key: 'api', title: m.pr_g_api, tone: 'cyan', icon: 'Plug',
			rows: [
				{ label: m.pr_r_api_access, v: from(0) },
				{ label: m.pr_r_api_drafts, v: from(0) },
				{ label: m.pr_r_api_keys, v: ['2', '3', '5', U()] },
				{ label: m.pr_r_api_webhooks, v: ['1', '2', '3', '20'] },
				{ label: m.pr_r_api_rpm, v: ['30', '60', '60', '600'] },
				{ label: m.pr_r_api_daily, v: ['3,000', '10,000', '20,000', '500,000'] }
			],
			note: m.pr_api_note,
			link: { href: '/developers', label: m.pr_api_link }
		},
		{
			key: 'security', title: m.pr_g_security, tone: 'emerald', icon: 'ShieldCheck',
			rows: [
				{ label: m.pr_r_roles, v: from(0) },
				{ label: m.pr_r_sso, v: from(0) },
				{ label: m.pr_r_audit, v: [false, false, m.pr_r_audit_1y(), m.pr_r_audit_3y()] },
				{ label: m.pr_r_support, v: from(0) },
				{ label: m.pr_r_scim, v: from(3) }
			]
		}
	];

	const addOns: { name: () => string; detail?: () => string; price: number; priceText?: () => string; unitText?: () => string; once?: boolean; everyPlan?: boolean; enterprise?: boolean; inEnterprise?: boolean; supportTag?: boolean }[] = [
		{ name: m.pr_ao_storage, detail: m.pr_ao_storage_d, price: 1000, everyPlan: true },
		{ name: m.pr_ao_storage_tb, detail: m.pr_ao_storage_tb_d, price: 8000, everyPlan: true },
		{ name: m.pr_ao_shop, price: 2000, everyPlan: true },
		{ name: m.pr_ao_brand, detail: m.pr_ao_brand_d, price: 5000, everyPlan: true },
		{ name: m.pr_ao_hik, detail: m.pr_ao_hik_d, price: 2000, everyPlan: true, inEnterprise: true },
		{ name: m.pr_ao_onboarding, detail: m.pr_ao_onboarding_d, price: 30000, priceText: m.pr_ao_onboarding_price, unitText: m.pr_ao_onboarding_unit, once: true },
		{ name: m.pr_ao_support, detail: m.pr_ao_support_d, price: 60000, supportTag: true }
	];

	/** Included support vs the Priority support add-on: [label, included, priority]. */
	const supportRows: { label: () => string; v: [Cell, Cell] }[] = [
		{ label: m.pr_sp_r_for, v: [m.pr_sp_for_free(), m.pr_sp_for_sup()] },
		{ label: m.pr_sp_r_channels, v: [m.pr_sp_channels_free(), m.pr_sp_channels_sup()] },
		{ label: m.pr_sp_r_hours, v: [m.pr_sp_hours_free(), m.pr_sp_hours_sup()] },
		{ label: m.pr_sp_r_setup, v: [false, m.pr_sp_setup_sup()] },
		{ label: m.pr_sp_r_review, v: [false, m.pr_sp_review_sup()] },
		{ label: m.pr_sp_r_training, v: [false, m.pr_sp_training_sup()] },
		{ label: m.pr_sp_r_uptime, v: [false, m.pr_sp_uptime_sup()] }
	];

	const faqs: [() => string, () => string][] = [
		[m.pr_q1, m.pr_a1],
		[m.pr_q2, m.pr_a2],
		[m.pr_q3, m.pr_a3],
		[m.pr_q4, m.pr_a4],
		[m.pr_q5, m.pr_a5],
		[m.pr_q6, m.pr_a6],
		[m.pr_q7, m.pr_a7],
		[m.pr_q8, m.pr_a8],
		[m.pr_q9, m.pr_a9],
		[m.pr_q10, m.pr_a10],
		[m.pr_q11, m.pr_a11]
	];

	/** Branch (สาขา) pricing, owner-approved 2026-12-20 — not built in the app yet, so the section is badged "coming soon". */
	const branchRows: { plan: () => string; branches: () => string; price: () => string }[] = [
		{ plan: m.pr_plan_starter, branches: m.pr_br_row_starter, price: m.pr_br_row_starter_p },
		{ plan: m.pr_plan_standard, branches: m.pr_br_row_standard, price: m.pr_br_row_standard_p },
		{ plan: m.pr_plan_business, branches: m.pr_br_row_business, price: m.pr_br_row_business_p },
		{ plan: m.pr_plan_enterprise, branches: m.pr_br_row_enterprise, price: m.pr_br_row_enterprise_p }
	];
	const branchIncludes = [m.pr_br_inc_1, m.pr_br_inc_2, m.pr_br_inc_3, m.pr_br_inc_4, m.pr_br_inc_5, m.pr_br_inc_6, m.pr_br_inc_7, m.pr_br_inc_8, m.pr_br_inc_9];
	const branchExtras: { name: () => string; price: number }[] = [
		{ name: m.pr_br_ext_shop, price: 2000 }
	];

	/** Plan-card bullet for the monthly AI credits (plans.ts `ai_credits`). */
	const ai = (n: string) => () => m.pr_b_ai({ n });
	/** `monthly` is the "≈ per month" hint only (yearly ÷ 12, rounded); every plan is billed yearly. */
	type Plan = { key: string; name: () => string; yearly: number; monthly: number; desc: () => string; lead: () => string; bullets: (() => string)[]; best?: boolean; quoted?: boolean };
	const plans: Plan[] = [
		{ key: 'starter', name: m.pr_plan_starter, yearly: 9900, monthly: 825, desc: m.pr_starter_desc, lead: m.pr_includes, bullets: [m.pr_b_sta_1, ai('300'), m.pr_b_base_all, m.pr_b_sta_2, m.pr_b_sta_3, m.pr_b_brands_1, m.pr_b_base_pay, m.pr_b_base_app, m.pr_b_base_support, m.pr_b_sta_5] },
		{ key: 'standard', name: m.pr_plan_standard, yearly: 19900, monthly: 1658, desc: m.pr_standard_desc, lead: m.pr_everything_starter, bullets: [m.pr_b_std_1, ai('1,000'), m.pr_b_std_2, m.pr_b_std_3, m.pr_b_brands_2, m.pr_b_std_5] },
		{ key: 'business', name: m.pr_plan_business, yearly: 49900, monthly: 4158, desc: m.pr_business_desc, lead: m.pr_everything_standard, bullets: [m.pr_b_bus_1, m.pr_b_bus_2, ai('3,000'), m.pr_b_bus_3, m.pr_b_bus_5, m.pr_b_brands_5, m.pr_b_bus_6, m.pr_b_bus_7], best: true },
		{ key: 'enterprise', name: m.pr_plan_enterprise, yearly: 120000, monthly: 10000, desc: m.pr_enterprise_desc, lead: m.pr_everything_business, bullets: [m.pr_b_ent_1, m.pr_b_ent_2, ai('10,000'), m.pr_b_ent_3, m.pr_b_brands_u, m.pr_b_ent_4, m.pr_b_ent_5, m.pr_b_ent_7], quoted: true }
	];
</script>

<!-- Build-time generated SVG icon sprite (static constant, no user input). -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
{@html PRICING_SPRITE}

{#snippet cell(v: Cell, tick: string)}
	{#if v === true}
		<LIcon name="Check" class="h-4 w-4 {tick}" aria-label="✓" />
	{:else if v === false}
		<LIcon name="Minus" class="h-4 w-4 text-tnb-line" aria-label="—" />
	{:else}
		<span class="text-sm text-tnb-ink">{v}</span>
	{/if}
{/snippet}

{#snippet planCol(p: Plan)}
	<div class="flex flex-col">
		<h2 class="flex flex-wrap items-center gap-2 text-lg font-semibold text-tnb-ink">
			{#if p.key === 'enterprise'}<LIcon name="Building2" class="h-4 w-4" aria-hidden="true" />{/if}
			{p.name()}
			{#if p.best}<span class="rounded-full bg-tnb-blue/10 px-2 py-0.5 text-xs font-medium text-tnb-blue">{m.pr_recommended()}</span>{/if}
		</h2>
		<p class="mt-1 flex flex-wrap items-baseline gap-x-1.5">
			{#if p.quoted}<span class="text-sm text-tnb-ink-soft">{m.pr_from()}</span>{/if}
			<span class="text-3xl font-bold tracking-tight tabular-nums text-tnb-ink">{thb(p.yearly)}</span>
			<span class="text-sm text-tnb-ink-soft">{m.pr_per_year()}</span>
		</p>
		<p class="text-xs leading-snug text-tnb-ink-soft md:min-h-12">
			{m.pr_monthly_hint({ price: thb(p.monthly) })}{#if p.quoted}<br />{m.pr_enterprise_price_note()}{/if}
		</p>
		<p class="mt-2 text-[15px] leading-snug text-tnb-ink-soft md:min-h-24">{p.desc()}</p>
		{#if p.key === 'enterprise'}
			<a href={mailto(m.pr_mail_subject_enterprise())} class="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-tnb-paper px-4 py-2.5 font-semibold text-tnb-blue-deep transition hover:bg-white/70">{m.pr_cta_enterprise()}</a>
		{:else}
			<a href="https://app.tonbab.com/signup" class="{p.best ? 'btn-primary' : 'btn-soft'} mt-5 w-full">{m.pr_cta_trial()}</a>
		{/if}
		<p class="mt-7 text-sm font-semibold text-tnb-ink">{p.lead()}</p>
		<ul class="mt-3 space-y-2.5">
			{#each p.bullets as b (b())}
				<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name="Check" class="mt-0.5 h-4 w-4 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{b()}</li>
			{/each}
		</ul>
	</div>
{/snippet}

<!-- Hero -->
<section class="container mx-auto max-w-7xl px-4 pb-10 pt-16 sm:pt-24">
	<h1 class="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-tnb-ink sm:text-6xl">{m.pr_hero_title()}</h1>
	<p class="mt-5 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">{m.pr_hero_sub()}</p>
	<p class="mt-3 text-sm text-tnb-ink-soft">{m.pr_vat_note()}</p>
</section>

<!-- Plans, after notion.com/pricing: the two entry plans on a plain panel, the three growth plans together on a tinted one -->
<section class="container mx-auto max-w-7xl px-4">
	<p class="mb-4 inline-flex items-center gap-2 rounded-full bg-tnb-wash px-4 py-1.5 text-sm font-semibold text-tnb-blue-deep"><LIcon name="Users" class="h-4 w-4" aria-hidden="true" />{m.pr_unlimited_users()}</p>
	<div class="grid gap-4 xl:grid-cols-2">
		<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-6 sm:p-8">
			<p class="text-xl font-semibold leading-snug text-tnb-ink">{m.pr_panel_start()}</p>
			<div class="mt-8 grid gap-10 md:grid-cols-2 md:gap-8">
				{#each plans.slice(0, 2) as p (p.key)}{@render planCol(p)}{/each}
			</div>
		</div>
		<div class="rounded-2xl bg-tnb-wash p-6 sm:p-8">
			<p class="flex items-center gap-2 text-xl font-semibold leading-snug text-tnb-ink"><LIcon name="Sparkles" class="h-5 w-5 text-tnb-amber" aria-hidden="true" />{m.pr_panel_grow()}</p>
			<div class="mt-8 grid gap-10 md:grid-cols-2 md:gap-8">
				{#each plans.slice(2) as p (p.key)}{@render planCol(p)}{/each}
			</div>
		</div>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{m.pr_trial_note()}</p>
</section>

<!-- Branches (coming soon): one company, more places of business -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<h2 class="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">
		{m.pr_br_title()}
		<span class="rounded-full bg-tnb-blue/10 px-3 py-1 text-sm font-medium tracking-normal text-tnb-blue">{m.pr_br_soon()}</span>
	</h2>
	<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_br_sub()}</p>
	<div class="mt-8 overflow-x-auto">
		<table class="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-left">
			<colgroup><col class="w-[150px] sm:w-[22%]" /><col class="sm:w-[30%]" /><col /></colgroup>
			<thead>
				<tr>
					<th class="border-b border-tnb-hair py-3 pr-4 text-sm font-semibold text-tnb-ink">{m.pr_br_col_plan()}</th>
					<th class="border-b border-tnb-hair px-2 py-3 text-sm font-semibold text-tnb-ink">{m.pr_br_col_branches()}</th>
					<th class="border-b border-tnb-hair px-2 py-3 text-sm font-semibold text-tnb-ink">{m.pr_br_col_price()}</th>
				</tr>
			</thead>
			<tbody>
				{#each branchRows as r (r.plan())}
					<tr>
						<th scope="row" class="border-b border-tnb-hair py-3 pr-4 text-sm font-medium text-tnb-ink sm:text-[15px]">{r.plan()}</th>
						<td class="border-b border-tnb-hair px-2 py-3 text-sm text-tnb-ink">{r.branches()}</td>
						<td class="border-b border-tnb-hair px-2 py-3 text-sm tabular-nums text-tnb-ink">{r.price()}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{m.pr_br_example()}</p>

	<div class="mt-10 grid gap-3 lg:grid-cols-2">
		<div class="rounded-2xl bg-tnb-mist p-5 sm:p-6">
			<p class="font-semibold text-tnb-ink">{m.pr_br_inc_title()}</p>
			<ul class="mt-4 space-y-2.5">
				{#each branchIncludes as b (b())}
					<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name="Check" class="mt-0.5 h-4 w-4 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{b()}</li>
				{/each}
			</ul>
		</div>
		<div class="flex flex-col gap-3">
			<div class="rounded-2xl bg-tnb-mist p-5 sm:p-6">
				<p class="font-semibold text-tnb-ink">{m.pr_br_ext_title()}</p>
				<p class="mt-1 text-sm text-tnb-ink-soft">{m.pr_br_ext_sub()}</p>
				<ul class="mt-4 divide-y divide-tnb-hair">
					{#each branchExtras as x (x.name())}
						<li class="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
							<span class="text-[15px] text-tnb-ink">{x.name()}</span>
							<span class="shrink-0 text-right"><span class="font-semibold tabular-nums text-tnb-ink">{thb(x.price)}</span> <span class="block text-xs text-tnb-ink-soft">{m.pr_br_ext_unit()}</span></span>
						</li>
					{/each}
				</ul>
			</div>
			<p class="rounded-2xl bg-tnb-mist p-5 text-[15px] leading-snug text-tnb-ink sm:p-6">{m.pr_br_onsite()}</p>
		</div>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{m.pr_br_vat()}</p>
</section>

<!-- Comparison: one colour per module -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_compare_title()}</h2>
	<nav class="mt-6 flex flex-wrap items-center gap-2" aria-label={m.pr_jump()}>
		<span class="text-sm text-tnb-ink-soft">{m.pr_jump()}</span>
		{#each groups as g (g.key)}
			<a href="#cmp-{g.key}" class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition {TONE[g.tone].chip}"><LIcon name={g.icon} class="h-3.5 w-3.5" aria-hidden="true" />{g.title()}</a>
		{/each}
	</nav>
	<div class="mt-6 overflow-x-auto lg:overflow-visible">
		<table class="w-full min-w-[640px] table-fixed sm:min-w-[760px] border-separate border-spacing-0 text-left">
			<colgroup><col class="w-[150px] sm:w-[27%]" /><col /><col /><col /><col /></colgroup>
			<thead>
				<tr>
					<th class="sticky left-0 z-10 border-b border-tnb-hair bg-tnb-paper py-3 lg:top-16"><span class="sr-only">{m.pr_compare_title()}</span></th>
					{#each plans as p (p.key)}
						<th class="z-10 border-b border-tnb-hair bg-tnb-paper px-2 py-3 align-bottom lg:sticky lg:top-16">
							<div class="text-sm font-semibold {p.best ? 'text-tnb-blue' : 'text-tnb-ink'}">{p.name()}</div>
							<div class="text-xs font-normal tabular-nums text-tnb-ink-soft">{#if p.quoted}{m.pr_from()} {/if}{thb(p.yearly)} {m.pr_per_year()}</div>
						</th>
					{/each}
				</tr>
			</thead>
			{#each groups as g (g.key)}
				{@const t = TONE[g.tone]}
				<tbody id="cmp-{g.key}" class="scroll-mt-36">
					<tr><td colspan="5" class="h-6"></td></tr>
					<tr>
						<th colspan="5" class="rounded-lg px-3 py-2.5 {t.band}">
							<span class="sticky left-3 inline-flex items-center gap-2 text-sm font-semibold"><LIcon name={g.icon} class="h-4 w-4" aria-hidden="true" />{g.title()}</span>
						</th>
					</tr>
					{#each g.rows as r (r.label())}
						<tr>
							<th scope="row" class="sticky left-0 z-[5] border-b border-l-4 border-b-tnb-hair bg-tnb-paper py-3 pl-3 pr-4 text-sm font-medium text-tnb-ink sm:text-[15px] lg:static {t.bar}">{r.label()}</th>
							{#each r.v as v, i (i)}
								<td class="border-b border-tnb-hair px-2 py-3 {i === 2 ? 'bg-tnb-wash/50' : ''}">{@render cell(v, t.tick)}</td>
							{/each}
						</tr>
					{/each}
					{#if g.note || g.link}
						<tr>
							<td colspan="5" class="pt-3 text-sm leading-relaxed text-tnb-ink-soft">
								{#if g.note}{g.note()}{/if}
								{#if g.link}<a href={localePath(locale, g.link.href)} class="ml-1 inline-flex items-center gap-0.5 font-medium text-tnb-blue hover:underline">{g.link.label()}<LIcon name="ArrowRight" class="h-3.5 w-3.5" aria-hidden="true" /></a>{/if}
							</td>
						</tr>
					{/if}
				</tbody>
			{/each}
		</table>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{m.pr_vat_note()}</p>
</section>

<!-- Add-ons -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_addons_title()}</h2>
	<p class="mt-3 max-w-2xl text-tnb-ink-soft">{m.pr_addons_sub()}</p>
	<ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
		{#each addOns as a (a.name())}
			<li class="flex flex-col rounded-2xl bg-tnb-mist p-5">
				<div class="flex items-start justify-between gap-3">
					<p class="font-semibold text-tnb-ink">{a.name()}</p>
					<p class="shrink-0 text-right">
						<span class="font-semibold tabular-nums text-tnb-ink">{a.priceText ? a.priceText() : thb(a.price)}</span>
						<span class="block text-xs text-tnb-ink-soft">{a.unitText ? a.unitText() : a.once ? m.pr_one_time() : m.pr_per_year()}</span>
					</p>
				</div>
				{#if a.detail}<p class="mt-1 text-sm text-tnb-ink-soft">{a.detail()}</p>{/if}
				<div class="mt-auto flex flex-wrap gap-1.5 pt-4">
					{#if a.everyPlan}<span class="rounded-full bg-tnb-paper px-2 py-0.5 text-xs text-tnb-ink-soft">{m.pr_addon_every()}</span>{/if}
					{#if a.supportTag}<span class="rounded-full bg-tnb-paper px-2 py-0.5 text-xs text-tnb-ink-soft">{m.pr_addon_support()}</span>{/if}
					{#if a.enterprise}<span class="rounded-full bg-tnb-paper px-2 py-0.5 text-xs text-tnb-ink-soft">{m.pr_addon_enterprise()}</span>{/if}
					{#if a.inEnterprise}<span class="rounded-full bg-tnb-wash px-2 py-0.5 text-xs text-tnb-blue-deep">{m.pr_addon_in_enterprise()}</span>{/if}
				</div>
			</li>
		{/each}
	</ul>
</section>

<!-- Support: included vs Priority support add-on -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_sp_title()}</h2>
	<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_sp_sub()}</p>
	<div class="mt-8 overflow-x-auto">
		<table class="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-left">
			<colgroup><col class="w-[150px] sm:w-[30%]" /><col /><col /></colgroup>
			<thead>
				<tr>
					<th class="border-b border-tnb-hair py-3"><span class="sr-only">{m.pr_sp_title()}</span></th>
					<th class="border-b border-tnb-hair px-2 py-3 align-bottom">
						<div class="text-sm font-semibold text-tnb-ink">{m.pr_sp_col_free()}</div>
						<div class="text-xs font-normal text-tnb-ink-soft">{m.pr_sp_price_free()}</div>
					</th>
					<th class="border-b border-tnb-hair bg-tnb-wash/50 px-2 py-3 align-bottom">
						<div class="text-sm font-semibold text-tnb-blue">{m.pr_sp_col_sup()}</div>
						<div class="text-xs font-normal tabular-nums text-tnb-ink-soft">{m.pr_sp_price_sup()}</div>
						<div class="text-xs font-normal text-tnb-ink-soft">{m.pr_sp_price_sup_m()}</div>
					</th>
				</tr>
			</thead>
			<tbody>
				{#each supportRows as r (r.label())}
					<tr>
						<th scope="row" class="border-b border-tnb-hair py-3 pr-4 text-sm font-medium text-tnb-ink sm:text-[15px]">{r.label()}</th>
						{#each r.v as v, i (i)}
							<td class="border-b border-tnb-hair px-2 py-3 text-sm {i === 1 ? 'bg-tnb-wash/50' : ''}">{@render cell(v, 'text-tnb-blue')}</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<!-- Website services by Codustry (#2340): prices come from the app's public JSON, never typed here -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<div class="grid items-center gap-6 rounded-2xl bg-tnb-mist px-6 py-10 sm:px-12 lg:grid-cols-[2fr_1fr]">
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{data.websiteOffer.name[locale]}</h2>
			<p class="mt-3 max-w-2xl text-tnb-ink-soft">
				{locale === 'th'
					? `Codustry ผู้พัฒนา Tonbab รับทำเว็บไซต์เริ่มต้น ${baht(data.websiteOffer.packages.website.price)} และร้านค้าออนไลน์เริ่มต้น ${baht(data.websiteOffer.packages.store.price)} ฟรีโดเมนและโฮสติ้งปีแรก (ปีถัดไป ${baht(data.websiteOffer.hostingPrice)} ต่อปี) แยกจากค่าบริการ Tonbab`
					: `Codustry, the company behind Tonbab, builds websites from ${baht(data.websiteOffer.packages.website.price)} and online stores from ${baht(data.websiteOffer.packages.store.price)}, with a free domain and hosting for the first year (then ${baht(data.websiteOffer.hostingPrice)} per year). Separate from your Tonbab plan.`}
			</p>
		</div>
		<div class="lg:text-right"><a href={localePath(locale, '/website-services')} class="btn-primary">{locale === 'th' ? 'ดูรายละเอียดและขอใบเสนอราคา' : 'See details and request a quote'}<LIcon name="ArrowRight" class="h-4 w-4" aria-hidden="true" /></a></div>
	</div>
</section>

<!-- FAQ -->
<section class="container mx-auto max-w-7xl px-4 pt-24">
	<div class="grid gap-10 lg:grid-cols-[1fr_2fr]">
		<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_faq_title()}</h2>
		<div class="divide-y divide-tnb-hair border-y border-tnb-hair">
			{#each faqs as [q, a] (q())}
				<details class="group py-4">
					<summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-tnb-ink [&::-webkit-details-marker]:hidden">
						{q()}
						<LIcon name="Plus" class="h-4 w-4 shrink-0 text-tnb-ink-soft transition group-open:rotate-45" aria-hidden="true" />
					</summary>
					<p class="mt-3 max-w-2xl text-[15px] leading-relaxed text-tnb-ink-soft">{a()}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- Contact -->
<section class="container mx-auto max-w-7xl px-4 py-24">
	<div class="rounded-2xl bg-tnb-mist px-6 py-12 text-center sm:px-12">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.pr_contact_title()}</h2>
		<p class="mx-auto mt-3 max-w-xl text-tnb-ink-soft">{m.pr_contact_sub()}</p>
		<a href="mailto:sales@codustry.com" class="btn-primary mt-7"><LIcon name="Mail" class="h-4 w-4" aria-hidden="true" />{m.pr_contact_cta()}</a>
	</div>
</section>
