<script lang="ts">
	/**
	 * Pricing (2026-11-16, owner-approved plans, repriced 2026-12-19, tiered by
	 * control 2026-12-29). Numbers mirror the product's single source,
	 * codustry/tonbab src/lib/shared/plans.ts, and $lib/seo/site.ts (PLAN_FACTS,
	 * EVERY_PLAN_INCLUDES, BUSINESS_ADDS, ADDON_FACTS, BRANCH_FACTS) — change them
	 * there first, then here.
	 *
	 * Positioning (owner 2026-12-29): every plan has every core module, unlimited
	 * users and full Thai tax; Business and up add control for growing companies.
	 * Plans are described by business and needs, never by headcount: employees
	 * appear only as one row of the size limits.
	 *
	 * Order: hero, plan cards, who each plan is for, "Included in every plan"
	 * band, comparison (Control & governance, Growth tools, Group & IT, Size
	 * limits), add-ons, branches (coming soon), support, FAQ.
	 *
	 * Every plan button goes to self-serve signup (app.tonbab.com/signup — a new
	 * company starts on the 90-day Business trial, then the account is read-only
	 * until a plan is chosen); Enterprise emails us.
	 */
	import * as m from '$lib/paraglide/messages';
	import { baht } from '$lib/marketing/website-services-data';
	import { localePath, toLocale } from '$lib/i18n';
	import { ADDON_FACTS, BRANCH_FACTS, EVERY_PLAN_INCLUDES, PLAN_FACTS, starterPromoActive } from '$lib/seo/site';
	import LIcon from '$lib/components/www/LIcon.svelte';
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
	const mailto = (subject: string) => `mailto:sales@codustry.com?subject=${encodeURIComponent(subject)}`;
	const U = () => m.pr_unlimited();
	/** Included from plan number `i` upward (0 = Starter … 3 = Enterprise). */
	const from = (i: number): Row['v'] => [0 >= i, 1 >= i, 2 >= i, 3 >= i];
	/** A Business feature that Standard can buy as an add-on. */
	const stdAddon = (price: number): Row['v'] => [false, m.pr_addon_cell({ price: thb(price) }), true, true];

	// Full class names so Tailwind keeps them.
	const TONE: Record<Tone, { band: string; chip: string; bar: string; tick: string }> = {
		slate: { band: 'bg-slate-200 text-slate-800', chip: 'bg-slate-100 text-slate-700 hover:bg-slate-200', bar: 'border-l-slate-400', tick: 'text-slate-600' },
		blue: { band: 'bg-blue-100 text-blue-800', chip: 'bg-blue-50 text-blue-700 hover:bg-blue-100', bar: 'border-l-blue-500', tick: 'text-blue-600' },
		emerald: { band: 'bg-emerald-100 text-emerald-800', chip: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100', bar: 'border-l-emerald-500', tick: 'text-emerald-600' },
		violet: { band: 'bg-violet-100 text-violet-800', chip: 'bg-violet-50 text-violet-700 hover:bg-violet-100', bar: 'border-l-violet-500', tick: 'text-violet-600' }
	};

	const groups: Group[] = [
		{
			// The Business story: who approves what, places of business, roles, history, sign-in policy.
			key: 'control', title: m.pr_g_control, tone: 'blue', icon: 'ShieldCheck',
			rows: [
				{ label: m.pr_r_approvals, v: stdAddon(ADDON_FACTS.approvalRules) },
				{ label: m.pr_r_branches, v: [m.pr_br_cmp_starter(), m.pr_br_cmp_standard(), m.pr_br_cmp_business(), m.pr_br_cmp_enterprise()] },
				{ label: m.pr_r_roles, v: [m.pr_roles_preset(), '3', U(), U()] },
				{ label: m.pr_r_audit, v: [m.pr_r_audit_90d(), m.pr_r_audit_90d(), m.pr_r_audit_1y(), m.pr_r_audit_3y()] },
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
				{ label: m.pr_r_quality, v: from(2) },
				// Export E1–E8, E11 (app plans.ts `export`, owner 2026-12-30, confirmed 2027-01-01): Business+, no
				// Standard add-on. Import has no plan gate (every plan) and the export tax side (0% VAT, ภ.พ.30 line 2,
				// FX invoices, VAT refund tracking) stays on every plan: both are listed under "Included in every plan".
				{ label: m.pr_r_export, v: from(2) },
				// Outside auditor link (app plans.ts `audit_extras`, #2485): Business+; the CPA side needs only Accounting.
				{ label: m.pr_r_auditor_link, v: from(2) },
				// Compliance & Audits (app plans.ts, owner 2026-12-26): Business buys standards as add-ons
				// (prices not announced yet); Enterprise includes them; PDPA pack from Business. Invite-only early access.
				{ label: m.pr_r_iso, v: [false, false, m.pr_iso_addon(), m.pr_included()] },
				{ label: m.pr_r_pdpa, v: from(2) },
				{ label: m.pr_r_boi, v: from(2) },
				{ label: m.pr_r_boi_stock, v: [false, false, m.pr_addon_cell({ price: thb(ADDON_FACTS.boiStock) }), m.pr_included()] }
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
				{ label: m.pr_r_hik, v: [m.pr_addon(), m.pr_addon(), m.pr_addon(), m.pr_included()] }
			]
		},
		{
			key: 'size', title: m.pr_g_size, tone: 'slate', icon: 'Gauge',
			rows: [
				{ label: m.pr_r_members, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_storage, v: ['15 GB', '50 GB', '100 GB', '500 GB'] },
				{ label: m.pr_r_file, v: ['200 MB', '1 GB', '5 GB', '10 GB'] },
				{ label: m.pr_r_backup, v: [m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon(), m.pr_br_soon()] },
				{ label: m.pr_r_ai_credits, v: ['300', '1,000', '3,000', '10,000'] },
				{ label: m.pr_r_products, v: ['1,000', '5,000', U(), U()] },
				{ label: m.pr_r_warehouses, v: ['10', '25', '100', U()] },
				{ label: m.pr_r_outside_stock, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_pos_month, v: ['100', '300', U(), U()] },
				{ label: m.pr_r_brands, v: ['1', '2', '5', U()] },
				{ label: m.pr_r_shops, v: ['2', '5', '15', U()] },
				{ label: m.pr_r_pos_devices, v: [U(), U(), U(), U()] },
				{ label: m.pr_r_orders, v: ['1,000', '3,000', U(), U()] },
				{ label: m.pr_r_customers, v: ['1,000', '5,000', U(), U()] },
				{ label: m.pr_r_deals, v: ['200', '1,000', U(), U()] },
				{ label: m.pr_r_employees, v: ['10', '50', '200', U()] },
				{ label: m.pr_r_jobs, v: ['50', '200', U(), U()] },
				{ label: m.pr_r_pages, v: ['500', '2,000', U(), U()] },
				// Mirrors plans.ts API_LIMITS. Every plan can read and create drafts.
				{ label: m.pr_r_api_keys, v: ['2', '3', '5', U()] },
				{ label: m.pr_r_api_webhooks, v: ['1', '2', '3', '20'] },
				{ label: m.pr_r_api_rpm, v: ['30', '60', '60', '600'] },
				{ label: m.pr_r_api_daily, v: ['3,000', '10,000', '20,000', '500,000'] }
			],
			notes: [
				{ text: m.pr_ai_note, link: { href: '/features/ai-count', label: m.pr_ai_link } },
				{ text: m.pr_api_note, link: { href: '/developers', label: m.pr_api_link } }
			]
		}
	];

	/** The "Included in every plan" detail, by module: every row here is on every plan (app plans.ts). */
	const everyPlanDetail: { title: () => string; items: (() => string)[] }[] = [
		{ title: m.pr_g_operation, items: [m.pr_r_lots, m.pr_r_rfq, m.pr_r_manufacturing, m.pr_r_import, m.pr_r_accounting] },
		{ title: m.pr_g_commerce, items: [m.pr_r_beam, m.pr_r_promptpay, m.pr_r_kitchen, m.pr_r_channels, m.pr_r_domain] },
		{ title: m.pr_g_crm, items: [m.pr_r_visits] },
		{ title: m.pr_g_people, items: [m.pr_r_payroll, m.pr_r_recruit] },
		{ title: m.pr_g_service, items: [m.pr_r_quotes] },
		{ title: m.pr_g_docs, items: [m.pr_r_share, m.pr_r_dbs] },
		{ title: m.pr_g_accounting, items: [m.pr_r_acc_sales, m.pr_r_acc_bills, m.pr_r_acc_tax, m.pr_r_export_tax, m.pr_r_acc_bank, m.pr_r_acc_efiling, m.pr_r_acc_books, m.pr_r_acc_seats] },
		{ title: m.pr_g_api, items: [m.pr_r_api_access, m.pr_r_api_drafts] }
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
		{ name: m.pr_ao_branch, detail: m.pr_ao_branch_d, price: BRANCH_FACTS.perBranch, tags: [m.pr_addon_std_bus], soon: true },
		{ name: m.pr_ao_ai, detail: m.pr_ao_ai_d, price: ADDON_FACTS.aiCreditPack, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_boi, detail: m.pr_ao_boi_d, price: ADDON_FACTS.boiStock, tags: [m.pr_addon_business], included: [m.pr_addon_in_enterprise], soon: true },
		{ name: m.pr_ao_storage, detail: m.pr_ao_storage_d, price: ADDON_FACTS.storage100Gb, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_storage_tb, detail: m.pr_ao_storage_tb_d, price: ADDON_FACTS.storage1Tb, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_shop, price: ADDON_FACTS.extraPosShop, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_brand, detail: m.pr_ao_brand_d, price: ADDON_FACTS.extraBrand, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_hik, detail: m.pr_ao_hik_d, price: ADDON_FACTS.attendanceConnector, tags: [m.pr_addon_every], included: [m.pr_addon_in_enterprise] },
		{ name: m.pr_ao_onboarding, detail: m.pr_ao_onboarding_d, price: 30000, priceText: m.pr_ao_onboarding_price, unitText: m.pr_ao_onboarding_unit, once: true, tags: [m.pr_addon_every] },
		{ name: m.pr_ao_support, detail: m.pr_ao_support_d, price: 60000, tags: [m.pr_addon_support] }
	];

	/** Add-on card icons; an add-on not listed here shows the generic Puzzle. */
	const addOnIcon = new Map<() => string, string>([
		[m.pr_ao_approvals, 'Stamp'],
		[m.pr_ao_sales, MODULE_ICON_NAME.crm],
		[m.pr_ao_cost, 'PieChart'],
		[m.pr_ao_branch, 'MapPin'],
		[m.pr_ao_ai, 'Sparkles'],
		[m.pr_ao_boi, 'PackageCheck'],
		[m.pr_ao_storage, 'HardDrive'],
		[m.pr_ao_storage_tb, 'HardDrive'],
		[m.pr_ao_shop, 'Store'],
		[m.pr_ao_brand, 'Tags'],
		[m.pr_ao_hik, 'Fingerprint'],
		[m.pr_ao_onboarding, 'Rocket'],
		[m.pr_ao_support, 'LifeBuoy']
	]);

	/** Comparison cells that are add-ons (shown as an amber "add-on" mark, not plain text). */
	const addonTexts = new Set<string>([
		m.pr_addon(),
		m.pr_iso_addon(),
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

	const faqs: [() => string, () => string][] = [
		[m.pr_q12, m.pr_a12],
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

	/** Branch (สาขา) pricing, owner-approved 2026-12-20 (Business includes 2 since 2026-12-29) — not built in the app yet, so the section is badged "coming soon". */
	const branchRows: { plan: () => string; branches: () => string; price: () => string }[] = [
		{ plan: m.pr_plan_starter, branches: m.pr_br_row_starter, price: m.pr_br_row_starter_p },
		{ plan: m.pr_plan_standard, branches: m.pr_br_row_standard, price: m.pr_br_row_standard_p },
		{ plan: m.pr_plan_business, branches: m.pr_br_row_business, price: m.pr_br_row_business_p },
		{ plan: m.pr_plan_enterprise, branches: m.pr_br_row_enterprise, price: m.pr_br_row_enterprise_p }
	];
	const branchIncludes = [m.pr_br_inc_1, m.pr_br_inc_2, m.pr_br_inc_3, m.pr_br_inc_4, m.pr_br_inc_5, m.pr_br_inc_6, m.pr_br_inc_7, m.pr_br_inc_8, m.pr_br_inc_9];
	const branchExtras: { name: () => string; price: number }[] = [
		{ name: m.pr_br_ext_shop, price: BRANCH_FACTS.extraPosShop }
	];

	/** Plan-card bullet for the monthly AI credits (plans.ts `ai_credits`). */
	// Built once at init and never read reactively, so a plain Set is fine.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const aiBullets = new Set<() => string>();
	const ai = (n: string) => {
		const b = () => m.pr_b_ai({ n });
		aiBullets.add(b);
		return b;
	};
	/** Leading icon per plan-card bullet: what the line is about; a bullet not listed here gets a check. */
	const bulletIcon = new Map<() => string, string>([
		[m.pr_b_base_all, 'LayoutGrid'],
		[m.pr_b_tax, 'ReceiptText'],
		[m.pr_b_accountant, 'UserCheck'],
		[m.pr_b_brands_1, 'Tags'],
		[m.pr_b_brands_2, 'Tags'],
		[m.pr_b_brands_5, 'Tags'],
		[m.pr_b_base_pay, 'QrCode'],
		[m.pr_b_sta_5, MODULE_ICON_NAME.api],
		[m.pr_b_base_support, 'LifeBuoy'],
		[m.pr_b_std_roles, 'UserCog'],
		[m.pr_b_std_addons, 'Puzzle'],
		[m.pr_b_std_3, 'Store'],
		[m.pr_b_bus_approvals, 'Stamp'],
		[m.pr_b_bus_branches, 'MapPin'],
		[m.pr_b_bus_sales, MODULE_ICON_NAME.crm],
		[m.pr_b_bus_cost, 'PieChart'],
		[m.pr_b_bus_sso, 'KeyRound'],
		[m.pr_b_bus_quality, MODULE_ICON_NAME.compliance],
		[m.pr_b_bus_7, 'History'],
		[m.pr_b_ent_multi, 'Network'],
		[m.pr_b_ent_it, 'ShieldCheck'],
		[m.pr_b_ent_history, 'History'],
		[m.pr_b_ent_7, MODULE_ICON_NAME.compliance],
		[m.pr_b_ent_branches, 'MapPin'],
		[m.pr_b_sta_size, 'Gauge'],
		[m.pr_b_std_size, 'Gauge'],
		[m.pr_b_bus_size, 'Gauge'],
		[m.pr_b_ent_size, 'Gauge']
	]);
	const iconFor = (b: () => string) => bulletIcon.get(b) ?? (aiBullets.has(b) ? 'Sparkles' : 'Check');
	/** Plan icon tile: amber for the recommended plan, white on the tinted "grow" panel, wash on the plain one. */
	const planTile = (p: Plan) =>
		p.best ? 'bg-tnb-amber/20 text-tnb-amber-deep ring-1 ring-tnb-amber/40' : plans.indexOf(p) >= 2 ? 'bg-white text-tnb-blue' : 'bg-tnb-wash text-tnb-blue';
	const planIcon = (p: Plan) => PLAN_ICON_NAME[p.key as keyof typeof PLAN_ICON_NAME];
	/** One-liner and "who it's for" come from site.ts PLAN_FACTS (also used by JSON-LD and llms.txt). */
	/** Starter launch promotion (sign up in 2027, 12 months free); switched off by STARTER_PROMO in site.ts. */
	const promo = starterPromoActive();
	const isPromo = (p: { key: string }) => promo && p.key === 'starter';
	const fact = (code: string) => PLAN_FACTS.find((p) => p.code === code)!;
	/** `monthly` is the "≈ per month" hint only (yearly ÷ 12, rounded); every plan is billed yearly. Features first, one size line last. */
	type Plan = { key: string; name: () => string; yearly: number; monthly: number; lead: () => string; bullets: (() => string)[]; best?: boolean; quoted?: boolean };
	const plans: Plan[] = [
		{ key: 'starter', name: m.pr_plan_starter, yearly: 9900, monthly: 825, lead: m.pr_includes, bullets: [m.pr_b_base_all, m.pr_b_tax, m.pr_b_accountant, m.pr_b_brands_1, m.pr_b_base_pay, m.pr_b_sta_5, ai('300'), m.pr_b_base_support, m.pr_b_sta_size] },
		{ key: 'standard', name: m.pr_plan_standard, yearly: 19900, monthly: 1658, lead: m.pr_everything_starter, bullets: [m.pr_b_std_roles, m.pr_b_std_addons, m.pr_b_brands_2, m.pr_b_std_3, ai('1,000'), m.pr_b_std_size] },
		{ key: 'business', name: m.pr_plan_business, yearly: 49900, monthly: 4158, lead: m.pr_everything_standard, bullets: [m.pr_b_bus_approvals, m.pr_b_bus_branches, m.pr_b_bus_sales, m.pr_b_bus_cost, m.pr_b_bus_sso, m.pr_b_bus_quality, m.pr_b_bus_7, ai('3,000'), m.pr_b_brands_5, m.pr_b_bus_size], best: true },
		{ key: 'enterprise', name: m.pr_plan_enterprise, yearly: 120000, monthly: 10000, lead: m.pr_everything_business, bullets: [m.pr_b_ent_multi, m.pr_b_ent_it, m.pr_b_ent_history, m.pr_b_ent_7, m.pr_b_ent_branches, ai('10,000'), m.pr_b_ent_size], quoted: true }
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
		{#if isPromo(p)}
			<p class="mt-3 flex flex-wrap items-baseline gap-x-2">
				<span class="sr-only">{m.pr_promo_sr({ price: thb(p.yearly) })}</span>
				<span aria-hidden="true" class="text-xl font-semibold tabular-nums text-tnb-ink-soft line-through decoration-2">{thb(p.yearly)}</span>
				<span aria-hidden="true" class="text-3xl font-bold tracking-tight text-tnb-ink">{m.pr_promo_free()}</span>
			</p>
			<p class="mt-2 inline-flex w-fit rounded-full bg-tnb-amber/15 px-2.5 py-1 text-xs font-semibold leading-snug text-tnb-ink">{m.pr_promo_badge()}</p>
		{:else}
			<p class="mt-3 flex flex-wrap items-baseline gap-x-1.5">
				{#if p.quoted}<span class="text-sm text-tnb-ink-soft">{m.pr_from()}</span>{/if}
				<span class="text-3xl font-bold tracking-tight tabular-nums text-tnb-ink">{thb(p.yearly)}</span>
				<span class="text-sm text-tnb-ink-soft">{m.pr_per_year()}</span>
			</p>
		{/if}
		<p class="text-xs leading-snug text-tnb-ink-soft md:min-h-12">
			{#if isPromo(p)}{m.pr_promo_small()}{:else}{m.pr_monthly_hint({ price: thb(p.monthly) })}{/if}{#if p.quoted}<br />{m.pr_enterprise_price_note()}{/if}
		</p>
		<p class="mt-2 text-[15px] leading-snug text-tnb-ink-soft md:min-h-24">{fact(p.key).summary[locale]}</p>
		{#if p.key === 'enterprise'}
			<a href={mailto(m.pr_mail_subject_enterprise())} class="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-tnb-paper px-4 py-2.5 font-semibold text-tnb-blue-deep transition hover:bg-white/70">{m.pr_cta_enterprise()}</a>
		{:else}
			<a href="https://app.tonbab.com/signup" class="{p.best ? 'btn-primary' : 'btn-soft'} mt-5 w-full">{m.pr_cta_trial()}</a>
		{/if}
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
