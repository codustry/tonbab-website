<script lang="ts">
	/**
	 * Pricing (2026-11-16, owner-approved plans, repriced 2026-12-19, tiered by
	 * control 2026-12-29, re-shaped 2027-01-01 in codustry/tonbab #2550). Numbers
	 * mirror the product's single source, codustry/tonbab src/lib/shared/plans.ts,
	 * and $lib/seo/site.ts (PLAN_FACTS, EVERY_PLAN_INCLUDES, ADDON_FACTS,
	 * ONBOARDING) — change them there first, then here.
	 *
	 * Positioning: every plan has every core module, unlimited users, full Thai
	 * tax and support by phone, chat and LINE; Business and up add control and a
	 * sales rep. Plans are described by business and needs, never by headcount.
	 * Enterprise publishes no numbers for branches, storage, AI, API, history or
	 * service levels: those cells read "As agreed".
	 *
	 * Order: hero, plan cards, who each plan is for, "Included in every plan"
	 * band, comparison, add-ons, branches (Enterprise, coming soon), support,
	 * onboarding, FAQ, "which plan fits" form.
	 *
	 * Buttons (D-C): Starter and Standard are self-service (signup), Business
	 * can buy or talk to sales, Enterprise talks to sales (the form below).
	 */
	import * as m from '$lib/paraglide/messages';
	import { baht } from '$lib/marketing/website-services-data';
	import { localePath, toLocale } from '$lib/i18n';
	import { ADDON_FACTS, BUSINESS_PREPAY_2Y, BUSINESS_YEAR1_GOLIVE, CUSTOM_WORK, ENTITY, EVERY_PLAN_INCLUDES, ONBOARDING, PLAN_FACTS, starterPromoActive } from '$lib/seo/site';
	import RoiCalculator from '$lib/components/www/RoiCalculator.svelte';
	import { planPaybackMonths } from '$lib/marketing/roi';
	import LIcon from '$lib/components/www/LIcon.svelte';
	import SalesContactForm from '$lib/components/www/SalesContactForm.svelte';
	import type { PlanInterest } from '$lib/marketing/sales-routing';
	import { PRICING_SPRITE } from '$lib/components/www/home-sprite.generated';
	import { MODULE_ICON_NAME, PLAN_ICON_NAME } from '$lib/marketing/module-icons';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	type Cell = boolean | string;
	/** One value per plan, cheapest first: Starter, Standard, Business, Enterprise. */
	type Row = { label: () => string; v: [Cell, Cell, Cell, Cell] };
	type Tone = 'slate' | 'blue' | 'emerald' | 'violet';
	type Group = { key: string; title: () => string; tone: Tone; icon: string; rows: Row[]; notes?: { text: () => string; link?: { href: string; label: () => string } }[] };

	const thb = (n: number) => '฿' + n.toLocaleString('en-US');
	const U = () => m.pr_unlimited();
	const A = () => m.pr_agreed();
	/** Included from plan number `i` upward (0 = Starter … 3 = Enterprise). */
	const from = (i: number): Row['v'] => [0 >= i, 1 >= i, 2 >= i, 3 >= i];
	/** A Business feature that Standard can buy as an add-on. */
	const stdAddon = (price: number): Row['v'] => [false, m.pr_addon_cell({ price: thb(price) }), true, true];
	const signup = (plan: string) => `${ENTITY.signupUrl}?plan=${plan}`;

	/** Plan interest handed to the "which plan fits" form by the Business / Enterprise sales buttons. */
	let interest = $state<PlanInterest | ''>('');
	/** Set by "Tell us what you need" in the customization section: ticks custom work in the form. */
	let custom = $state(false);
	const talkToSales = (plan: PlanInterest) => () => {
		interest = plan;
	};

	// Full class names so Tailwind keeps them.
	const TONE: Record<Tone, { band: string; chip: string; bar: string; tick: string }> = {
		slate: { band: 'bg-slate-200 text-slate-800', chip: 'bg-slate-100 text-slate-700 hover:bg-slate-200', bar: 'border-l-slate-400', tick: 'text-slate-600' },
		blue: { band: 'bg-blue-100 text-blue-800', chip: 'bg-blue-50 text-blue-700 hover:bg-blue-100', bar: 'border-l-blue-500', tick: 'text-blue-600' },
		emerald: { band: 'bg-emerald-100 text-emerald-800', chip: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100', bar: 'border-l-emerald-500', tick: 'text-emerald-600' },
		violet: { band: 'bg-violet-100 text-violet-800', chip: 'bg-violet-50 text-violet-700 hover:bg-violet-100', bar: 'border-l-violet-500', tick: 'text-violet-600' }
	};

	const groups: Group[] = [
		{
			// The Business story: who approves what, who helps you buy, roles, history, sign-in policy. Branches are Enterprise only (#2552).
			key: 'control', title: m.pr_g_control, tone: 'blue', icon: 'ShieldCheck',
			rows: [
				{ label: m.pr_r_approvals, v: stdAddon(ADDON_FACTS.approvalRules) },
				{ label: m.pr_r_branches, v: [m.pr_br_cmp_starter(), m.pr_br_cmp_starter(), m.pr_br_cmp_starter(), A()] },
				{ label: m.pr_r_roles, v: [m.pr_roles_preset(), '3', U(), U()] },
				{ label: m.pr_r_audit, v: [m.pr_r_audit_90d(), m.pr_r_audit_90d(), m.pr_r_audit_1y(), A()] },
				{ label: m.pr_r_sso, v: from(2) },
				// Every company can require 2FA (app tenants.mfa_required): a security floor, not a plan feature.
				{ label: m.pr_r_2fa, v: from(0) },
				{ label: m.pr_r_ip, v: from(3) }
			]
		},
		{
			key: 'growth', title: m.pr_g_growth, tone: 'emerald', icon: 'TrendingUp',
			rows: [
				{ label: m.pr_r_sales_team, v: stdAddon(ADDON_FACTS.salesTeamPack) },
				// e-GP government tenders (owner 2026-12-30): Business+, add-on for Standard, not Starter.
				{ label: m.pr_r_egp, v: stdAddon(ADDON_FACTS.egpTenders) },
				{ label: m.pr_r_cost_centres, v: stdAddon(ADDON_FACTS.costCentres) },
				// Manufacturing split (#2550): BOM + assembly on every plan (in the band), work orders from Standard, MRP + scheduling from Business.
				{ label: m.pr_r_mfg_wo, v: from(1) },
				{ label: m.pr_r_mfg_mrp, v: from(2) },
				{ label: m.pr_r_quality, v: from(2) },
				// Members depth (#2550): points + card on every plan (in the band), tiers from Standard, journeys and broadcasts from Business.
				{ label: m.pr_r_members_mid, v: from(1) },
				{ label: m.pr_r_members_adv, v: from(2) },
				// Custom domain (#2468): store and public pages from Business.
				{ label: m.pr_r_domain, v: from(2) },
				// Export E1–E8, E11 (app plans.ts `export`): Business+, no Standard add-on. Import and the export tax side stay on every plan.
				{ label: m.pr_r_export, v: from(2) },
				// Outside auditor link (app plans.ts `audit_extras`, #2485): Business+; the CPA side needs only Accounting.
				{ label: m.pr_r_auditor_link, v: from(2) },
				// Compliance & Audits: Business buys standards (from ฿24,000/yr), Enterprise as agreed. Basic PDPA on every plan, full pack Business+.
				{ label: m.pr_r_iso, v: [false, false, m.pr_iso_addon({ price: thb(ADDON_FACTS.complianceStandard) }), A()] },
				{ label: m.pr_r_pdpa_basic, v: from(0) },
				{ label: m.pr_r_pdpa, v: from(2) },
				{ label: m.pr_r_boi, v: from(2) },
				{ label: m.pr_r_boi_stock, v: [false, false, m.pr_addon_cell({ price: thb(ADDON_FACTS.boiStock) }), A()] }
			],
			notes: [
				{ text: m.pr_export_note, link: { href: '/docs/trade/import-overview', label: m.pr_export_link } },
				{ text: m.pr_growth_note, link: { href: '/modules/compliance', label: m.pr_growth_link } }
			]
		},
		{
			key: 'group', title: m.pr_g_group, tone: 'violet', icon: 'Network',
			rows: [
				{ label: m.pr_r_multi_company, v: from(3) },
				{ label: m.pr_r_scim, v: from(3) },
				{ label: m.pr_r_hik, v: [m.pr_addon(), m.pr_addon(), m.pr_addon(), A()] }
			]
		},
		{
			// Support is on every plan (owner 2027-01-01); a sales rep and human onboarding are Business and Enterprise.
			key: 'service', title: m.pr_g_service_help, tone: 'blue', icon: 'LifeBuoy',
			rows: [
				{ label: m.pr_r_support, v: from(0) },
				{ label: m.pr_r_videos, v: from(0) },
				{ label: m.pr_r_sales_rep, v: from(2) },
				{ label: m.pr_r_onboarding_human, v: [false, false, m.pr_ob_cell_business(), m.pr_ob_ent_cell()] }
			]
		},
		{
			key: 'size', title: m.pr_g_size, tone: 'slate', icon: 'Gauge',
			rows: [
				{ label: m.pr_r_members, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_employees, v: ['10', '30', '200', U()] },
				{ label: m.pr_r_products, v: ['500', '5,000', U(), U()] },
				{ label: m.pr_r_warehouses, v: ['2', '5', '25', U()] },
				{ label: m.pr_r_shops, v: ['1', '3', '10', U()] },
				{ label: m.pr_r_pos_devices, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_outside_stock, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_brands, v: ['1', '2', '5', U()] },
				{ label: m.pr_r_orders, v: ['1,000', '3,000', U(), U()] },
				{ label: m.pr_r_pos_month, v: ['50', '300', U(), U()] },
				{ label: m.pr_r_customers, v: ['1,000', '5,000', U(), U()] },
				{ label: m.pr_r_deals, v: ['200', '1,000', U(), U()] },
				{ label: m.pr_r_loyalty, v: ['500', '5,000', '50,000', A()] },
				{ label: m.pr_r_etax, v: ['100', '500', '2,000', A()] },
				{ label: m.pr_r_jobs, v: ['50', '200', U(), U()] },
				{ label: m.pr_r_pages, v: ['500', '2,000', U(), U()] },
				{ label: m.pr_r_ai_credits, v: ['200', '500', '2,000', m.pr_r_ai_credits_ent()] },
				{ label: m.pr_r_storage, v: ['10 GB', '50 GB', '100 GB', A()] },
				{ label: m.pr_r_file, v: ['200 MB', '1 GB', '5 GB', A()] },
				{ label: m.pr_r_backup, v: [m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon()] },
				// Mirrors plans.ts API_LIMITS. Starter reads only (#2550); drafts from Standard.
				{ label: m.pr_r_api_drafts, v: from(1) },
				{ label: m.pr_r_api_keys, v: ['1', '3', '5', A()] },
				{ label: m.pr_r_api_webhooks, v: ['0', '2', '3', A()] },
				{ label: m.pr_r_api_rpm, v: ['30', '60', '60', A()] },
				{ label: m.pr_r_api_daily, v: ['1,000', '10,000', '20,000', A()] }
			],
			notes: [
				{ text: m.pr_hq_note, link: { href: '/pricing#branches', label: m.pr_hq_link } },
				{ text: m.pr_ai_note, link: { href: '/features/ai-count', label: m.pr_ai_link } },
				{ text: m.pr_api_note, link: { href: '/developers', label: m.pr_api_link } }
			]
		}
	];

	/** The "Included in every plan" detail, by module: every row here is on every plan (app plans.ts). */
	const everyPlanDetail: { title: () => string; items: (() => string)[] }[] = [
		{ title: m.pr_g_operation, items: [m.pr_r_lots, m.pr_r_rfq, m.pr_r_manufacturing, m.pr_r_import, m.pr_r_accounting] },
		{ title: m.pr_g_commerce, items: [m.pr_r_beam, m.pr_r_promptpay, m.pr_r_kitchen, m.pr_r_channels] },
		{ title: m.pr_g_crm, items: [m.pr_r_visits, m.pr_r_members_pts] },
		{ title: m.pr_g_people, items: [m.pr_r_payroll, m.pr_r_recruit] },
		{ title: m.pr_g_service, items: [m.pr_r_quotes] },
		{ title: m.pr_g_docs, items: [m.pr_r_share, m.pr_r_dbs] },
		{ title: m.pr_g_accounting, items: [m.pr_r_acc_sales, m.pr_r_acc_bills, m.pr_r_acc_tax, m.pr_r_export_tax, m.pr_r_acc_bank, m.pr_r_acc_efiling, m.pr_r_acc_books, m.pr_r_acc_seats] },
		{ title: m.pr_g_api, items: [m.pr_r_api_access] }
	];

	/** Module icon for each "Included in every plan" column (same icon as the header and /modules). */
	const detailIcon = new Map<() => string, string>([
		[m.pr_g_operation, MODULE_ICON_NAME.operation],
		[m.pr_g_commerce, MODULE_ICON_NAME.commerce],
		[m.pr_g_crm, MODULE_ICON_NAME.crm],
		[m.pr_g_people, MODULE_ICON_NAME.people],
		[m.pr_g_service, MODULE_ICON_NAME.service],
		[m.pr_g_docs, MODULE_ICON_NAME.docs],
		[m.pr_g_accounting, MODULE_ICON_NAME.accounting],
		[m.pr_g_api, MODULE_ICON_NAME.api]
	]);

	type AddOn = { name: () => string; detail?: () => string; price: number; priceText?: () => string; unitText?: () => string; once?: boolean; tags: (() => string)[]; included?: (() => string)[]; soon?: boolean };
	const addOns: AddOn[] = [
		{ name: m.pr_ao_approvals, detail: m.pr_ao_approvals_d, price: ADDON_FACTS.approvalRules, tags: [m.pr_addon_standard], included: [m.pr_addon_in_business] },
		{ name: m.pr_ao_sales, detail: m.pr_ao_sales_d, price: ADDON_FACTS.salesTeamPack, tags: [m.pr_addon_standard], included: [m.pr_addon_in_business] },
		{ name: m.pr_ao_cost, detail: m.pr_ao_cost_d, price: ADDON_FACTS.costCentres, tags: [m.pr_addon_standard], included: [m.pr_addon_in_business] },
		{ name: m.pr_ao_egp, detail: m.pr_ao_egp_d, price: ADDON_FACTS.egpTenders, tags: [m.pr_addon_standard], included: [m.pr_addon_in_business] },
		{ name: m.pr_ao_shop, detail: m.pr_ao_shop_d, price: ADDON_FACTS.extraPosShop, tags: [m.pr_addon_std_bus] },
		{ name: m.pr_ao_wh, detail: m.pr_ao_wh_d, price: ADDON_FACTS.extraWarehouses, tags: [m.pr_addon_std_bus] },
		{ name: m.pr_ao_ai, detail: m.pr_ao_ai_d, price: ADDON_FACTS.aiCreditPack, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_members, detail: m.pr_ao_members_d, price: ADDON_FACTS.extraMembers, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_brand, detail: m.pr_ao_brand_d, price: ADDON_FACTS.extraBrand, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_storage, detail: m.pr_ao_storage_d, price: ADDON_FACTS.storage100Gb, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_storage_tb, detail: m.pr_ao_storage_tb_d, price: ADDON_FACTS.storage1Tb, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_compliance, detail: m.pr_ao_compliance_d, price: ADDON_FACTS.complianceStandard, priceText: () => m.pr_from_price({ price: thb(ADDON_FACTS.complianceStandard) }), tags: [m.pr_addon_business], included: [m.pr_addon_ent_agreed] },
		{ name: m.pr_ao_boi, detail: m.pr_ao_boi_d, price: ADDON_FACTS.boiStock, tags: [m.pr_addon_business], included: [m.pr_addon_ent_agreed], soon: true },
		{ name: m.pr_ao_hik, detail: m.pr_ao_hik_d, price: ADDON_FACTS.attendanceConnector, tags: [m.pr_addon_every], included: [m.pr_addon_ent_agreed] },
		{ name: m.pr_ao_support, detail: m.pr_ao_support_d, price: 60000, tags: [m.pr_addon_support] }
	];

	/** Add-on card icons; an add-on not listed here shows the generic Puzzle. */
	const addOnIcon = new Map<() => string, string>([
		[m.pr_ao_approvals, 'Stamp'],
		[m.pr_ao_sales, MODULE_ICON_NAME.crm],
		[m.pr_ao_cost, 'PieChart'],
		[m.pr_ao_egp, 'Landmark'],
		[m.pr_ao_shop, 'Store'],
		[m.pr_ao_wh, 'Warehouse'],
		[m.pr_ao_ai, 'Sparkles'],
		[m.pr_ao_members, 'Gift'],
		[m.pr_ao_compliance, MODULE_ICON_NAME.compliance],
		[m.pr_ao_boi, 'PackageCheck'],
		[m.pr_ao_storage, 'HardDrive'],
		[m.pr_ao_storage_tb, 'HardDrive'],
		[m.pr_ao_brand, 'Tags'],
		[m.pr_ao_hik, 'Fingerprint'],
		[m.pr_ao_support, 'LifeBuoy']
	]);

	/** Comparison cells that are add-ons (shown as an amber "add-on" mark, not plain text). */
	const addonTexts = new Set<string>([
		m.pr_addon(),
		m.pr_iso_addon({ price: thb(ADDON_FACTS.complianceStandard) }),
		m.pr_ob_cell_business(),
		...Object.values(ADDON_FACTS)
			.filter((v): v is number => typeof v === 'number')
			.map((price) => m.pr_addon_cell({ price: thb(price) }))
	]);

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

	/** Onboarding (owner 2027-01-01, #2550 comment 8282507903 / #2556): videos and guides on every plan; optional fixed-price packages on Business; Enterprise included. */
	/** Week-by-week package plans (owner 2027-01-01): WK rows and a "good for" line per package. */
	type ObPlan = { name: () => string; price: number; weeks: (() => string)[]; fit: () => string; best?: boolean };
	const obPlans: ObPlan[] = [
		{ name: m.pr_ob_qs, price: ONBOARDING.packages.quickStart, weeks: [m.pr_ob_qs_w1, m.pr_ob_qs_w2], fit: m.pr_ob_qs_fit },
		{ name: m.pr_ob_gl, price: ONBOARDING.packages.goLive, weeks: [m.pr_ob_gl_w1, m.pr_ob_gl_w2, m.pr_ob_gl_w3, m.pr_ob_gl_w4], fit: m.pr_ob_gl_fit, best: true },
		{ name: m.pr_ob_glo, price: ONBOARDING.packages.goLiveOnSite, weeks: [m.pr_ob_glo_w1, m.pr_ob_glo_w2, m.pr_ob_glo_w3, m.pr_ob_glo_w4, m.pr_ob_glo_w5], fit: m.pr_ob_glo_fit }
	];
	/** Extras for Business, bought when needed. */
	const obExtras: { name: () => string; detail: () => string; price: number; unit: () => string }[] = [
		{ name: m.pr_ob_extra_day, detail: m.pr_ob_extra_day_d, price: ONBOARDING.onSiteDay, unit: m.pr_ob_manday },
		{ name: m.pr_ob_extra_call, detail: m.pr_ob_extra_call_d, price: ONBOARDING.videoSession, unit: m.pr_cu_per_item }
	];
	const obSteps = [
		[m.pr_ob_step1, m.pr_ob_step1_d],
		[m.pr_ob_step2, m.pr_ob_step2_d],
		[m.pr_ob_step3, m.pr_ob_step3_d],
		[m.pr_ob_step4, m.pr_ob_step4_d],
		[m.pr_ob_step5, m.pr_ob_step5_d]
	] as const;

	/** Customization price list (owner 2027-01-01): fixed items, scoped work from ฿15,000 per man-day. */
	const W = CUSTOM_WORK;
	const customPrices: { name: () => string; detail: () => string; plans: () => string; price: number; unit: () => string }[] = [
		{ name: m.pr_cu_p_form, detail: m.pr_cu_p_form_d, plans: m.pr_cu_all, price: W.printForm.price, unit: m.pr_cu_per_form },
		{ name: m.pr_cu_p_paper, detail: m.pr_cu_p_paper_d, plans: m.pr_cu_all, price: W.paperFit.price, unit: m.pr_cu_per_form },
		{ name: m.pr_cu_p_rsmall, detail: m.pr_cu_p_rsmall_d, plans: m.pr_cu_all, price: W.reportSmall.price, unit: m.pr_cu_per_item },
		{ name: m.pr_cu_p_rmed, detail: m.pr_cu_p_rmed_d, plans: m.pr_cu_bplus, price: W.reportMedium.price, unit: m.pr_cu_per_item },
		{ name: m.pr_cu_p_mig, detail: m.pr_cu_p_mig_d, plans: m.pr_cu_bplus, price: W.migration.price, unit: m.pr_cu_per_source },
		{ name: m.pr_cu_p_conn, detail: m.pr_cu_p_conn_d, plans: m.pr_cu_bplus, price: W.connector.price, unit: m.pr_cu_per_item }
	];

	/** Scoped custom work: what we build, quoted per scope. */
	const customItems: { name: () => string; detail: () => string; icon: string }[] = [
		{ name: m.pr_cu_1, detail: m.pr_cu_1_d, icon: 'Printer' },
		{ name: m.pr_cu_2, detail: m.pr_cu_2_d, icon: 'Workflow' },
		{ name: m.pr_cu_3, detail: m.pr_cu_3_d, icon: 'Plug' },
		{ name: m.pr_cu_4, detail: m.pr_cu_4_d, icon: 'DatabaseZap' },
		{ name: m.pr_cu_5, detail: m.pr_cu_5_d, icon: MODULE_ICON_NAME.api },
		{ name: m.pr_cu_6, detail: m.pr_cu_6_d, icon: 'Factory' }
	];

	const faqs: [() => string, () => string][] = [
		[m.pr_q12, m.pr_a12],
		[m.pr_q13, m.pr_a13],
		[m.pr_q14, m.pr_a14],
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

	/** Branches (สาขา): Enterprise only, as agreed (#2552). Not built in the app yet, so the section is badged "coming soon". */
	const branchRows: { plan: () => string; branches: () => string }[] = [
		{ plan: m.pr_plan_starter, branches: m.pr_br_row_starter },
		{ plan: m.pr_plan_standard, branches: m.pr_br_row_starter },
		{ plan: m.pr_plan_business, branches: m.pr_br_row_starter },
		{ plan: m.pr_plan_enterprise, branches: m.pr_br_row_enterprise }
	];
	const branchIncludes = [m.pr_br_inc_1, m.pr_br_inc_2, m.pr_br_inc_3, m.pr_br_inc_4, m.pr_br_inc_5, m.pr_br_inc_6, m.pr_br_inc_7, m.pr_br_inc_8];
	const hqItems = [m.pr_hq_1, m.pr_hq_2, m.pr_hq_3, m.pr_hq_4];

	/** Leading icon per plan-card bullet: what the line is about; a bullet not listed here gets a check. */
	const bulletIcon: ReadonlyMap<() => string, string> = new Map<() => string, string>([
		[m.pr_b_base_all, 'LayoutGrid'],
		[m.pr_b_tax, 'ReceiptText'],
		[m.pr_b_accountant, 'UserCheck'],
		[m.pr_b_brands_1, 'Tags'],
		[m.pr_b_brands_2, 'Tags'],
		[m.pr_b_brands_5, 'Tags'],
		[m.pr_b_base_pay, 'QrCode'],
		[m.pr_b_sta_5, MODULE_ICON_NAME.api],
		[m.pr_b_std_api, MODULE_ICON_NAME.api],
		[m.pr_b_base_support, 'LifeBuoy'],
		[m.pr_b_videos, 'BookOpen'],
		[m.pr_b_sta_places, 'Store'],
		[m.pr_b_std_roles, 'UserCog'],
		[m.pr_b_std_addons, 'Puzzle'],
		[m.pr_b_std_3, 'Store'],
		[m.pr_b_std_mfg, 'Factory'],
		[m.pr_b_bus_rep, 'Handshake'],
		[m.pr_b_bus_approvals, 'Stamp'],
		[m.pr_b_bus_places, 'Store'],
		[m.pr_b_bus_sales, MODULE_ICON_NAME.crm],
		[m.pr_b_bus_cost, 'PieChart'],
		[m.pr_b_bus_sso, 'KeyRound'],
		[m.pr_b_bus_quality, MODULE_ICON_NAME.compliance],
		[m.pr_b_bus_export, 'Landmark'],
		[m.pr_b_bus_onboarding, 'Video'],
		[m.pr_b_bus_7, 'History'],
		[m.pr_b_ent_multi, 'Network'],
		[m.pr_b_ent_it, 'ShieldCheck'],
		[m.pr_b_ent_history, 'History'],
		[m.pr_b_ent_7, MODULE_ICON_NAME.compliance],
		[m.pr_b_ent_branches, 'MapPin'],
		[m.pr_b_ent_ai, 'Sparkles'],
		[m.pr_b_ent_custom, 'Wrench'],
		[m.pr_b_ent_onboarding, 'Video'],
		[m.pr_b_sta_size, 'Gauge'],
		[m.pr_b_std_size, 'Gauge'],
		[m.pr_b_bus_size, 'Gauge'],
		[m.pr_b_ent_size, 'Gauge']
	]);
	/** AI-credit bullets, built per plan below; they get the Sparkles icon. */
	const aiBullets: (() => string)[] = [];
	/** Plan-card bullet for the monthly AI credits (plans.ts `ai_credits`). */
	const ai = (n: string) => {
		const b = () => m.pr_b_ai({ n });
		aiBullets.push(b);
		return b;
	};
	const iconFor = (b: () => string) => (aiBullets.includes(b) ? 'Sparkles' : (bulletIcon.get(b) ?? 'Check'));
	/** Plan icon tile: amber for the recommended plan, white on the tinted "grow" panel, wash on the plain one. */
	const planTile = (p: Plan) =>
		p.best ? 'bg-tnb-amber/20 text-tnb-amber-deep ring-1 ring-tnb-amber/40' : plans.indexOf(p) >= 2 ? 'bg-white text-tnb-blue' : 'bg-tnb-wash text-tnb-blue';
	const planIcon = (p: Plan) => PLAN_ICON_NAME[p.key as keyof typeof PLAN_ICON_NAME];
	/** Starter launch promotion (sign up in 2027, 12 months free); switched off by STARTER_PROMO in site.ts. */
	const promo = starterPromoActive();
	const isPromo = (p: { key: string }) => promo && p.key === 'starter';
	/** One-liner and "who it's for" come from site.ts PLAN_FACTS (also used by JSON-LD and llms.txt). */
	const fact = (code: string) => PLAN_FACTS.find((p) => p.code === code)!;
	/** `monthly` is the "≈ per month" hint only (yearly ÷ 12, rounded); every plan is billed yearly. Features first, one size line last. */
	type Plan = { key: string; name: () => string; yearly: number; monthly: number; lead: () => string; bullets: (() => string)[]; best?: boolean; quoted?: boolean };
	const plans: Plan[] = [
		{ key: 'starter', name: m.pr_plan_starter, yearly: fact('starter').yearly, monthly: fact('starter').monthly, lead: m.pr_includes, bullets: [m.pr_b_base_all, m.pr_b_tax, m.pr_b_accountant, m.pr_b_brands_1, m.pr_b_sta_places, m.pr_b_base_pay, m.pr_b_sta_5, ai('200'), m.pr_b_base_support, m.pr_b_videos, m.pr_b_sta_size] },
		{ key: 'standard', name: m.pr_plan_standard, yearly: fact('standard').yearly, monthly: fact('standard').monthly, lead: m.pr_everything_starter, bullets: [m.pr_b_std_mfg, m.pr_b_std_api, m.pr_b_std_roles, m.pr_b_std_addons, m.pr_b_brands_2, m.pr_b_std_3, ai('500'), m.pr_b_base_support, m.pr_b_videos, m.pr_b_std_size] },
		{ key: 'business', name: m.pr_plan_business, yearly: fact('business').yearly, monthly: fact('business').monthly, lead: m.pr_everything_standard, bullets: [m.pr_b_bus_rep, m.pr_b_bus_approvals, m.pr_b_bus_sales, m.pr_b_bus_cost, m.pr_b_bus_sso, m.pr_b_bus_quality, m.pr_b_bus_export, m.pr_b_bus_7, ai('2,000'), m.pr_b_brands_5, m.pr_b_bus_places, m.pr_b_base_support, m.pr_b_videos, m.pr_b_bus_onboarding, m.pr_b_bus_size], best: true },
		{ key: 'enterprise', name: m.pr_plan_enterprise, yearly: fact('enterprise').yearly, monthly: fact('enterprise').monthly, lead: m.pr_everything_business, bullets: [m.pr_b_ent_branches, m.pr_b_ent_multi, m.pr_b_ent_it, m.pr_b_ent_history, m.pr_b_ent_7, m.pr_b_ent_ai, m.pr_b_ent_onboarding, m.pr_b_ent_custom, m.pr_b_base_support, m.pr_b_videos, m.pr_b_ent_size], quoted: true }
	];
</script>

<!-- Build-time generated SVG icon sprite (static constant, no user input). -->
<!-- eslint-disable-next-line svelte/no-at-html-tags -->
{@html PRICING_SPRITE}

{#snippet cell(v: Cell, tick: string)}
	{#if v === true}
		<!-- relative: an absolutely positioned sr-only span must stay inside the table's scroller, or it widens the page on phones. -->
		<span class="relative inline-flex"><LIcon name="Check" class="h-4 w-4 {tick}" stroke-width="2.5" aria-hidden="true" /><span class="sr-only">{m.pr_included()}</span></span>
	{:else if v === false}
		<span class="relative inline-flex"><LIcon name="Minus" class="h-4 w-4 text-slate-300" aria-hidden="true" /><span class="sr-only">{m.pr_not_included()}</span></span>
	{:else if addonTexts.has(v)}
		<span class="inline-flex items-start gap-1 rounded-md bg-tnb-amber/15 px-1.5 py-0.5 text-xs font-medium leading-snug text-tnb-ink"><LIcon name="Puzzle" class="mt-px h-3.5 w-3.5 shrink-0 text-tnb-amber-deep" aria-hidden="true" />{v}</span>
	{:else if v === m.pr_included()}
		<span class="inline-flex items-center gap-1 text-sm text-tnb-ink"><LIcon name="Check" class="h-4 w-4 shrink-0 {tick}" stroke-width="2.5" aria-hidden="true" />{v}</span>
	{:else}
		<span class="text-sm text-tnb-ink">{v}</span>
	{/if}
{/snippet}

{#snippet planCol(p: Plan)}
	<div class="flex flex-col">
		<div class="flex items-center gap-3">
			<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl {planTile(p)}"><LIcon name={planIcon(p)} class="h-5 w-5" aria-hidden="true" /></span>
			<h2 class="flex flex-wrap items-center gap-2 text-lg font-semibold text-tnb-ink">
				{p.name()}
				{#if p.best}<span class="rounded-full bg-tnb-blue/10 px-2 py-0.5 text-xs font-medium text-tnb-blue">{m.pr_recommended()}</span>{/if}
			</h2>
		</div>
		<!-- Price slot: one fixed height on every card so the buttons line up; the promo's small print sits under the buttons. -->
		<div data-price-slot class="md:min-h-[6.5rem]">
		{#if isPromo(p)}
			<p class="mt-3 flex flex-wrap items-baseline gap-x-2">
				<span class="sr-only">{m.pr_promo_sr({ price: thb(p.yearly) })}</span>
				<span aria-hidden="true" class="text-lg font-semibold tabular-nums text-tnb-ink-soft line-through decoration-2">{thb(p.yearly)}</span>
				<span aria-hidden="true" class="whitespace-nowrap text-[1.7rem] font-bold leading-9 tracking-tight text-tnb-ink">{m.pr_promo_free()}</span>
			</p>
			<p class="mt-2 inline-flex w-fit rounded-full bg-tnb-amber/15 px-2.5 py-1 text-xs font-semibold leading-snug text-tnb-ink">{m.pr_promo_badge()}</p>
		{:else}
			<p class="mt-3 flex flex-wrap items-baseline gap-x-1.5">
				{#if p.quoted}<span class="text-sm text-tnb-ink-soft">{m.pr_from()}</span>{/if}
				<span class="text-3xl font-bold tracking-tight tabular-nums text-tnb-ink">{thb(p.yearly)}</span>
				<span class="text-sm text-tnb-ink-soft">{m.pr_per_year()}</span>
			</p>
		{/if}
		{#if !isPromo(p)}
			<p class="text-xs leading-snug text-tnb-ink-soft">
				{m.pr_monthly_hint({ price: thb(p.monthly) })}{#if p.quoted}<br />{m.pr_enterprise_price_note()}{/if}
			</p>
		{/if}
		</div>
		<p class="mt-2 text-[15px] leading-snug text-tnb-ink-soft md:min-h-24">{fact(p.key).summary[locale]}</p>
		<div class="mt-5 flex flex-col gap-2">
			{#if p.key === 'enterprise'}
				<a href="#contact-sales" onclick={talkToSales('enterprise')} class="inline-flex w-full items-center justify-center rounded-lg bg-tnb-paper px-4 py-2.5 font-semibold text-tnb-blue-deep transition hover:bg-white/70">{m.pr_cta_enterprise()}</a>
			{:else if p.key === 'business'}
				<a href={signup('business')} class="btn-primary w-full">{m.pr_cta_buy()}</a>
				<a href="#contact-sales" onclick={talkToSales('business')} class="btn-ghost w-full justify-center">{m.pr_cta_sales()}</a>
			{:else if p.key === 'standard'}
				<a href={signup('standard')} class="btn-soft w-full">{m.pr_cta_buy()}</a>
				<a href={signup('standard')} class="btn-ghost w-full justify-center">{m.pr_cta_try()}</a>
			{:else}
				<a href={signup('starter')} class="btn-soft w-full">{isPromo(p) ? m.pr_cta_starter_promo() : m.pr_cta_buy()}</a>
			{/if}
		</div>
		<div class="mt-4 space-y-1 text-sm leading-snug">
			{#if p.key === 'business'}
				<p class="font-medium text-tnb-ink">{m.pr_year1_business({ price: thb(BUSINESS_YEAR1_GOLIVE) })}</p>
				<p class="text-tnb-ink-soft">{m.pr_prepay_2y({ price: thb(BUSINESS_PREPAY_2Y) })}</p>
			{:else if p.key !== 'enterprise'}
				<p class="font-medium text-tnb-ink">{isPromo(p) ? m.pr_year1_promo() : m.pr_year1_self({ price: thb(p.yearly) })}</p>
				{#if isPromo(p)}<p class="text-xs text-tnb-ink-soft">{m.pr_promo_small()}</p>{/if}
			{/if}
			<a href="#roi" class="inline-flex items-center gap-1 font-medium text-tnb-blue hover:underline"
				><LIcon name="TrendingUp" class="h-4 w-4 shrink-0" aria-hidden="true" />{p.key === 'enterprise' ? m.pr_roi_ent() : m.pr_roi_line({ months: String(planPaybackMonths(p.key as 'starter' | 'standard' | 'business')) })}</a
			>
		</div>
		<p class="mt-7 text-sm font-semibold text-tnb-ink">{p.lead()}</p>
		<ul class="mt-3 space-y-2.5">
			{#each p.bullets as b (b())}
				<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name={iconFor(b)} class="mt-0.5 h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" />{b()}</li>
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
	<p class="mt-2 text-xs text-tnb-ink-soft">{m.pr_roi_foot()}</p>
</section>

<!-- ROI calculator (#2556): client-side maths from $lib/marketing/roi, conservative defaults, every assumption listed -->
<section id="roi" class="container mx-auto max-w-7xl scroll-mt-24 px-4 pt-20">
	<h2 class="max-w-3xl text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_roi_title()}</h2>
	<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_roi_sub()}</p>
	<div class="mt-8"><RoiCalculator {locale} /></div>
</section>

<!-- Who each plan is for: by business and needs, never by headcount -->
<section class="container mx-auto max-w-7xl px-4 pt-20">
	<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_for_title()}</h2>
	<div class="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
		{#each plans as p (p.key)}
			<div class="rounded-2xl p-5 sm:p-6 {p.best ? 'bg-tnb-wash' : 'bg-tnb-mist'}">
				<p class="flex items-center gap-2 font-semibold {p.best ? 'text-tnb-blue' : 'text-tnb-ink'}"><LIcon name={planIcon(p)} class="h-4 w-4 shrink-0 {p.best ? 'text-tnb-amber-deep' : 'text-tnb-blue'}" aria-hidden="true" />{p.name()}</p>
				<p class="mt-2 text-[15px] leading-relaxed text-tnb-ink">{fact(p.key).forWho[locale]}</p>
			</div>
		{/each}
	</div>
</section>

<!-- Included in every plan: shown once here, not as ticks in every row -->
<section id="every-plan" class="container mx-auto max-w-7xl px-4 pt-20">
	<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-6 sm:p-10">
		<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_every_title()}</h2>
		<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_every_sub()}</p>
		<ul class="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each EVERY_PLAN_INCLUDES as item (item.en)}
				<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name="Check" class="mt-0.5 h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" />{item[locale]}</li>
			{/each}
		</ul>
		<details class="group mt-8 border-t border-tnb-hair pt-5">
			<summary class="flex cursor-pointer list-none items-center gap-2 text-[15px] font-medium text-tnb-ink [&::-webkit-details-marker]:hidden">
				<LIcon name="Plus" class="h-4 w-4 shrink-0 text-tnb-ink-soft transition group-open:rotate-45" aria-hidden="true" />{m.pr_every_details()}
			</summary>
			<div class="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each everyPlanDetail as d (d.title())}
					<div>
						<p class="flex items-center gap-2 text-sm font-semibold text-tnb-ink">{#if detailIcon.get(d.title)}<LIcon name={detailIcon.get(d.title) ?? ''} class="h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" />{/if}{d.title()}</p>
						<ul class="mt-2 space-y-1.5">
							{#each d.items as it (it())}
								<li class="flex gap-2 text-sm leading-snug text-tnb-ink-soft"><LIcon name="Check" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{it()}</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</details>
		<a href={localePath(locale, '/modules')} class="mt-8 inline-flex items-center gap-1 text-sm font-medium text-tnb-blue hover:underline">{m.pr_every_link()}<LIcon name="ArrowRight" class="h-3.5 w-3.5" aria-hidden="true" /></a>
	</div>
</section>

<!-- Comparison: Control & governance, Growth tools, Group & IT, Size limits -->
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
							<div class="flex items-center gap-1.5 text-sm font-semibold {p.best ? 'text-tnb-blue' : 'text-tnb-ink'}"><LIcon name={planIcon(p)} class="h-4 w-4 shrink-0 {p.best ? 'text-tnb-amber-deep' : 'text-tnb-blue'}" aria-hidden="true" />{p.name()}</div>
							<div class="text-xs font-normal tabular-nums text-tnb-ink-soft">{#if isPromo(p)}<span class="sr-only">{m.pr_promo_sr({ price: thb(p.yearly) })}</span><span aria-hidden="true"><s>{thb(p.yearly)}</s> {m.pr_promo_free()}</span>{:else}{#if p.quoted}{m.pr_from()} {/if}{thb(p.yearly)} {m.pr_per_year()}{/if}</div>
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
					{#each g.notes ?? [] as n (n.text())}
						<tr>
							<td colspan="5" class="pt-3 text-sm leading-relaxed text-tnb-ink-soft">
								{n.text()}
								{#if n.link}<a href={localePath(locale, n.link.href)} class="ml-1 inline-flex items-center gap-0.5 font-medium text-tnb-blue hover:underline">{n.link.label()}<LIcon name="ArrowRight" class="h-3.5 w-3.5" aria-hidden="true" /></a>{/if}
							</td>
						</tr>
					{/each}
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
	<p class="mt-4 max-w-3xl rounded-xl bg-tnb-wash px-4 py-3 text-[15px] leading-snug text-tnb-blue-deep">{m.pr_addons_note()}</p>
	<ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
		{#each addOns as a (a.name())}
			<li class="flex flex-col rounded-2xl bg-tnb-mist p-5">
				<div class="flex items-start gap-3">
					<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tnb-paper text-tnb-blue"><LIcon name={addOnIcon.get(a.name) ?? 'Puzzle'} class="h-[18px] w-[18px]" aria-hidden="true" /></span>
					<p class="min-w-0 flex-1 pt-1.5 font-semibold text-tnb-ink">{a.name()}{#if a.soon}<span class="ml-2 whitespace-nowrap rounded-full bg-tnb-blue/10 px-2 py-0.5 align-middle text-xs font-medium text-tnb-blue">{m.pr_br_soon()}</span>{/if}</p>
					<p class="shrink-0 text-right">
						<span class="font-semibold tabular-nums text-tnb-ink">{a.priceText ? a.priceText() : thb(a.price)}</span>
						<span class="block text-xs text-tnb-ink-soft">{a.unitText ? a.unitText() : a.once ? m.pr_one_time() : m.pr_per_year()}</span>
					</p>
				</div>
				{#if a.detail}<p class="mt-2 text-sm text-tnb-ink-soft">{a.detail()}</p>{/if}
				<div class="mt-auto flex flex-wrap gap-1.5 pt-4">
					{#each a.tags as t (t())}<span class="rounded-full bg-tnb-paper px-2 py-0.5 text-xs text-tnb-ink-soft">{t()}</span>{/each}
					{#each a.included ?? [] as t (t())}<span class="rounded-full bg-tnb-wash px-2 py-0.5 text-xs text-tnb-blue-deep">{t()}</span>{/each}
				</div>
			</li>
		{/each}
	</ul>
</section>

<!-- Branches (Enterprise only, coming soon): a separately registered place of business -->
<section id="branches" class="container mx-auto max-w-7xl scroll-mt-24 px-4 pt-24">
	<h2 class="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">
		{m.pr_br_title()}
		<span class="rounded-full bg-tnb-blue/10 px-3 py-1 text-sm font-medium tracking-normal text-tnb-blue">{m.pr_br_soon()}</span>
	</h2>
	<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_br_sub()}</p>
	<div class="mt-8 overflow-x-auto">
		<table class="w-full min-w-[320px] table-fixed border-separate border-spacing-0 text-left">
			<colgroup><col class="w-[40%] sm:w-[30%]" /><col /></colgroup>
			<thead>
				<tr>
					<th class="border-b border-tnb-hair py-3 pr-4 text-sm font-semibold text-tnb-ink">{m.pr_br_col_plan()}</th>
					<th class="border-b border-tnb-hair px-2 py-3 text-sm font-semibold text-tnb-ink">{m.pr_br_col_branches()}</th>
				</tr>
			</thead>
			<tbody>
				{#each branchRows as r (r.plan())}
					<tr>
						<th scope="row" class="border-b border-tnb-hair py-3 pr-4 text-sm font-medium text-tnb-ink sm:text-[15px]">{r.plan()}</th>
						<td class="border-b border-tnb-hair px-2 py-3 text-sm text-tnb-ink">{r.branches()}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="mt-10 grid gap-3 lg:grid-cols-2">
		<div class="rounded-2xl bg-tnb-mist p-5 sm:p-6">
			<p class="font-semibold text-tnb-ink">{m.pr_hq_title()}</p>
			<p class="mt-1 text-sm text-tnb-ink-soft">{m.pr_hq_sub()}</p>
			<ul class="mt-4 space-y-2.5">
				{#each hqItems as b (b())}
					<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name="Store" class="mt-0.5 h-4 w-4 shrink-0 text-tnb-blue" aria-hidden="true" />{b()}</li>
				{/each}
			</ul>
		</div>
		<div class="rounded-2xl bg-tnb-mist p-5 sm:p-6">
			<p class="font-semibold text-tnb-ink">{m.pr_br_inc_title()}</p>
			<ul class="mt-4 space-y-2.5">
				{#each branchIncludes as b (b())}
					<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><LIcon name="Check" class="mt-0.5 h-4 w-4 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{b()}</li>
				{/each}
			</ul>
		</div>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{m.pr_br_vat()}</p>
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

<!-- Onboarding: videos and guides on every plan; optional Business packages; Enterprise included -->
<section id="onboarding" class="container mx-auto max-w-7xl scroll-mt-24 px-4 pt-24">
	<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_ob_title()}</h2>
	<p class="mt-3 max-w-3xl text-tnb-ink-soft">{m.pr_ob_sub()}</p>
	<ol class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label={m.pr_ob_steps_title()}>
		{#each obSteps as [name, detail], i (name())}
			<li class="rounded-2xl bg-tnb-mist p-4">
				<p class="flex items-center gap-2 font-semibold text-tnb-ink"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tnb-blue text-sm text-white">{i + 1}</span>{name()}</p>
				<p class="mt-2 text-sm leading-snug text-tnb-ink-soft">{detail()}</p>
			</li>
		{/each}
	</ol>
	<p class="mt-10 text-sm font-semibold text-tnb-ink-soft">{m.pr_ob_bus_title()}</p>
	<ul class="mt-3 grid gap-4 lg:grid-cols-3">
		{#each obPlans as o (o.name())}
			<li class="flex flex-col rounded-2xl p-5 sm:p-6 {o.best ? 'bg-tnb-wash ring-2 ring-tnb-blue' : 'border border-tnb-hair bg-tnb-paper'}">
				<div class="flex flex-wrap items-center gap-2">
					<p class="text-lg font-semibold text-tnb-ink">{o.name()}</p>
					{#if o.best}<span class="rounded-full bg-tnb-amber/20 px-2 py-0.5 text-xs font-semibold text-tnb-ink">{m.pr_ob_recommended()}</span>{/if}
				</div>
				<p class="mt-1 text-sm font-medium text-tnb-blue-deep">{m.pr_ob_weeks({ n: String(o.weeks.length) })}</p>
				<p class="mt-3"><span class="text-3xl font-bold tracking-tight tabular-nums text-tnb-ink">{thb(o.price)}</span> <span class="text-sm text-tnb-ink-soft">{m.pr_ob_per_package()}</span></p>
				<ol class="mt-4 flex-1">
					{#each o.weeks as w, i (w())}
						<li class="flex gap-3 py-3 {i > 0 ? 'border-t border-dashed border-tnb-blue/30' : ''}">
							<span class="h-fit shrink-0 rounded-md bg-tnb-blue/10 px-2 py-1 text-xs font-bold tabular-nums text-tnb-blue-deep">{m.pr_ob_wk({ n: String(i + 1) })}</span>
							<span class="min-w-0 text-sm leading-snug text-tnb-ink">{w()}</span>
						</li>
					{/each}
				</ol>
				<p class="mt-2 rounded-xl bg-white/70 px-3 py-2 text-sm leading-snug text-tnb-ink-soft ring-1 ring-tnb-hair"><span class="font-semibold text-tnb-ink">{m.pr_ob_fit()}:</span> {o.fit()}</p>
				<a href="#contact-sales" onclick={talkToSales('business')} class="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg px-4 font-semibold transition {o.best ? 'bg-tnb-blue text-white hover:bg-tnb-blue-deep' : 'bg-tnb-wash text-tnb-blue-deep hover:bg-tnb-blue/15'}">{m.pr_cta_sales()}</a>
			</li>
		{/each}
	</ul>
	<div class="mt-4 grid gap-4 lg:grid-cols-3">
		<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-5">
			<p class="text-sm font-semibold text-tnb-ink-soft">{m.pr_ob_every_title()}</p>
			<p class="mt-2 inline-flex rounded-full bg-tnb-amber/20 px-2.5 py-1 text-xs font-semibold text-tnb-ink">{m.pr_ob_free_badge()}</p>
			<p class="mt-3 flex items-center gap-2 font-semibold text-tnb-ink"><LIcon name="BookOpen" class="h-5 w-5 shrink-0 text-tnb-blue" aria-hidden="true" />{m.pr_ob_self_now()}</p>
			<p class="mt-2 text-sm text-tnb-ink-soft">{m.pr_ob_self_d()}</p>
		</div>
		<div class="rounded-2xl bg-tnb-wash p-5">
			<p class="text-sm font-semibold text-tnb-blue-deep">{m.pr_ob_ent_title()}</p>
			<p class="mt-2 font-semibold text-tnb-ink">{m.pr_ob_ent_plan()}</p>
			<p class="mt-2 text-sm text-tnb-ink-soft">{m.pr_ob_ent_d()}</p>
		</div>
		<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-5">
			<p class="text-sm font-semibold text-tnb-ink-soft">{m.pr_ob_extras_title()}</p>
			<ul class="mt-1 divide-y divide-tnb-hair">
				{#each obExtras as x (x.name())}
					<li class="py-3">
						<p class="flex flex-wrap items-baseline justify-between gap-x-3 font-semibold text-tnb-ink">{x.name()}<span class="tabular-nums">{thb(x.price)} <span class="text-xs font-normal text-tnb-ink-soft">{x.unit()}</span></span></p>
						<p class="mt-1 text-sm leading-snug text-tnb-ink-soft">{x.detail()}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<p class="mt-4 max-w-3xl text-sm text-tnb-ink-soft">{m.pr_ob_note()}</p>
</section>

<!-- Customization (ความต้องการอื่นๆ): quoted per scope; Enterprise as agreed -->
<section id="customization" class="container mx-auto max-w-7xl scroll-mt-24 px-4 pt-24">
	<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-6 sm:p-10">
		<div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
			<div class="max-w-2xl">
				<h2 class="text-3xl font-bold tracking-tight text-tnb-ink sm:text-4xl">{m.pr_cu_title()}</h2>
				<p class="mt-3 text-tnb-ink-soft">{m.pr_cu_sub()}</p>
			</div>
			<div class="shrink-0 rounded-xl bg-tnb-wash px-4 py-3 lg:text-right">
				<p class="font-semibold text-tnb-ink">{m.pr_cu_price()}</p>
				<p class="text-sm text-tnb-blue-deep">{m.pr_cu_ent()}</p>
			</div>
		</div>
		<p class="mt-8 text-sm font-semibold text-tnb-ink-soft">{m.pr_cu_list_title()}</p>
		<ul class="mt-3 divide-y divide-tnb-hair border-y border-tnb-hair">
			{#each customPrices as c (c.name())}
				<li class="grid gap-1 py-3 sm:grid-cols-[1fr_12rem_8rem] sm:items-baseline sm:gap-6">
					<div class="min-w-0">
						<p class="font-medium text-tnb-ink">{c.name()}</p>
						<p class="text-sm leading-snug text-tnb-ink-soft">{c.detail()}</p>
					</div>
					<p class="text-sm text-tnb-ink-soft">{c.plans()}</p>
					<p class="sm:text-right"><span class="font-semibold tabular-nums text-tnb-ink">{thb(c.price)}</span> <span class="text-xs text-tnb-ink-soft">{c.unit()}</span></p>
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-sm font-semibold text-tnb-ink-soft">{m.pr_cu_scoped_title()}</p>
		<ul class="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each customItems as c (c.name())}
				<li class="flex gap-3">
					<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tnb-mist text-tnb-blue"><LIcon name={c.icon} class="h-[18px] w-[18px]" aria-hidden="true" /></span>
					<div class="min-w-0">
						<p class="font-semibold text-tnb-ink">{c.name()}</p>
						<p class="mt-1 text-sm leading-snug text-tnb-ink-soft">{c.detail()}</p>
					</div>
				</li>
			{/each}
		</ul>
		<p class="mt-6 max-w-3xl text-sm text-tnb-ink-soft">{m.pr_cu_warranty()}</p>
		<a href="#contact-sales" onclick={() => (custom = true)} class="btn-primary mt-6">{m.pr_cu_cta()}<LIcon name="ArrowRight" class="h-4 w-4" aria-hidden="true" /></a>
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

<!-- Which plan fits: self-serve path, or talk to sales (Business/Enterprise, >30 employees or control needs) -->
<section id="contact-sales" class="container mx-auto max-w-7xl scroll-mt-24 px-4 py-24">
	<div class="grid gap-8 rounded-2xl bg-tnb-mist px-5 py-10 sm:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
		<div>
			<h2 class="text-2xl font-bold tracking-tight text-tnb-ink sm:text-3xl">{m.pr_contact_title()}</h2>
			<p class="mt-3 max-w-xl text-tnb-ink-soft">{m.pr_contact_sub()}</p>
			<p class="mt-6 text-sm text-tnb-ink-soft">{m.pr_b_base_support()}</p>
			<p class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
				<a href={`tel:${ENTITY.phone.replace(/-/g, '')}`} class="inline-flex items-center gap-1.5 font-medium text-tnb-blue hover:underline">{ENTITY.phoneDisplay}</a>
				<a href={`mailto:${ENTITY.email}`} class="inline-flex items-center gap-1.5 font-medium text-tnb-blue hover:underline"><LIcon name="Mail" class="h-4 w-4" aria-hidden="true" />{ENTITY.email}</a>
			</p>
		</div>
		<div class="rounded-2xl bg-tnb-paper p-5 ring-1 ring-tnb-hair sm:p-7"><SalesContactForm {locale} bind:plan={interest} bind:custom /></div>
	</div>
</section>
