/**
 * Site-wide entity facts + page-SEO builder for the marketing routes.
 *
 * ONE place for the facts search engines and AI answer engines read about
 * Tonbab (name, owner, contact, plans). Keep them identical everywhere:
 * Organization / SoftwareApplication JSON-LD, llms.txt, and the visible
 * pages all import from here, so the entity never drifts between surfaces.
 *
 * Prices mirror codustry/workflow src/lib/shared/plans.ts (before 7% VAT).
 * Change the product first, then this file and /pricing.
 */
import type { Locale } from "$lib/server/content/types";
import { SUPPORTED_LOCALES } from "$lib/i18n";
import {
  breadcrumbJsonLd,
  canonicalUrl,
  resolveOrigin,
  type PageSeo,
} from "./index";

export type Bi = { en: string; th: string };

/** Production origin — used for entity ids so they never vary by host. */
export const SITE_ORIGIN = "https://www.tonbab.com";

/**
 * Last meaningful content update of the hand-built marketing pages. The
 * sitemap uses it as <lastmod> (Google ignores lastmod values that change
 * on every crawl, so this must be a real date, bumped with real edits).
 */
export const SITE_UPDATED = "2027-01-01";

export const ENTITY = {
  name: "Tonbab",
  alternateName: ["ต้นแบบ", "Tonbab (ต้นแบบ)", "Tonbab ERP"],
  /** Product of Codustry — the legal entity on every contract and invoice. */
  publisher: {
    name: "Codustry",
    legalName: "Codustry (Thailand) Co., Ltd.",
    legalNameTh: "บริษัท โคดัสทรี (ประเทศไทย) จำกัด",
    url: "https://www.codustry.com",
    sameAs: [
      "https://www.codustry.com",
      "https://www.facebook.com/codustry",
      "https://www.linkedin.com/company/codustry",
    ],
  },
  email: "sales@codustry.com",
  phone: "+66-2-873-4448",
  phoneDisplay: "02-873-4448",
  appUrl: "https://app.tonbab.com",
  signupUrl: "https://app.tonbab.com/signup",
  apiDocsUrl: "https://api.tonbab.com/docs",
  /** Codustry (publisher) logo, raster for Google (>=112px). */
  logo: `${SITE_ORIGIN}/brand/codustry-logo.png`,
  /** Tonbab product mark. */
  productImage: `${SITE_ORIGIN}/icon-512.png`,
  foundingCountry: "TH",
} as const;

/**
 * Branches (สาขา), owner decision 2027-01-01 (codustry/tonbab #2550, #2552):
 * Enterprise only, branch count and price "as agreed" in the contract (no
 * published numbers). Starter, Standard and Business are head office only;
 * their POS shops and warehouses are selling points and stock locations at
 * head office. NOT built in the app yet: marketing says "coming soon".
 */
export const BRANCH_FACTS = {
  /** Plans that can have branches. */
  plans: ["enterprise"] as const,
};

/** Marker for an Enterprise limit that is set in the contract ("ตามตกลง / As agreed"), not published. */
export const AGREED = "agreed" as const;
export type Agreed = typeof AGREED;
/** A published limit: a number, `null` = unlimited, or "agreed" (Enterprise contract). */
export type Limit = number | null | Agreed;

/**
 * Add-on prices, yearly THB before VAT. Owner-final 2026-12-20, business-feature
 * add-ons 2026-12-29, e-GP 2026-12-30, re-shaped 2027-01-01 (#2550): +1 POS shop
 * ฿3,000 and +5 warehouses ฿3,000 for Standard and Business (Starter upgrades),
 * +10,000 members ฿6,000 on every plan, branch add-on removed (Enterprise, as agreed).
 * Every brand gets every sales channel with unlimited stores, so there is no channels add-on.
 */
export const ADDON_FACTS = {
  /** Business features sold to Standard only, each per year (Business and Enterprise include them). */
  approvalRules: 12000,
  salesTeamPack: 12000,
  costCentres: 12000,
  /** e-GP government tenders (owner 2026-12-30): Business+, Standard add-on, not Starter. */
  egpTenders: 12000,
  /** +1,000 AI credits a month, any plan. */
  aiCreditPack: 6000,
  /** BOI stock / raw-material tracking: Business only, Enterprise as agreed. Not built yet: "coming soon". */
  boiStock: 24000,
  /** Compliance & Audits, one standard a year: Business (Enterprise as agreed). */
  complianceStandard: 24000,
  extraBrand: 5000,
  /** +1 POS shop (unlimited devices): Standard and Business. */
  extraPosShop: 3000,
  /** +5 own warehouses: Standard and Business. */
  extraWarehouses: 3000,
  extraWarehousesStep: 5,
  /** +10,000 active members (loyalty), any plan. */
  extraMembers: 6000,
  extraMembersStep: 10000,
  attendanceConnector: 2000, // per connected time-clock system; Enterprise as agreed
  storage100Gb: 1000,
  storage1Tb: 8000, // backup is included in storage at no extra cost (coming soon)
  /** Brands included: Starter / Standard / Business / Enterprise (null = unlimited). */
  brands: [1, 2, 5, null] as (number | null)[],
};

/**
 * Plans (THB per year, before VAT), re-shaped 2027-01-01 (codustry/tonbab
 * #2550). Annual billing only — there is no monthly plan and no Free plan.
 * `monthly` is only the "≈ per month" hint (yearly ÷ 12, rounded), never a
 * price you can pay. Starter and Standard are self-service; Business and
 * Enterprise come with a sales rep. Enterprise publishes no numbers for
 * branches, companies, storage, API quotas, history, pools or SLA: those
 * are "agreed" in the contract. AI credits: Enterprise publishes 5,000 a month,
 * more as agreed (owner 2027-01-02).
 */
export const PLAN_FACTS: {
  code: string;
  name: string;
  yearly: number;
  /** Display hint only: yearly ÷ 12, rounded. */
  monthly: number;
  /**
   * Employee records in HR & payroll (a size limit, enforced when adding an
   * employee). `null` = unlimited. Shown ONLY as one row of the size limits,
   * never as positioning (owner 2026-12-29). Users (logins) are unlimited on
   * every plan (owner 2026-12-19).
   */
  employees: number | null;
  /** One-liner on the plan card, JSON-LD and llms.txt. */
  summary: Bi;
  /** "Who it's for", by business and needs, never by headcount. */
  forWho: Bi;
  /** Own warehouses / POS shops at head office. `null` = unlimited. POS devices are unlimited on every plan. */
  warehouses: number | null;
  posShops: number | null;
  /**
   * Monthly AI credits (plans.ts `ai_credits`). Weighted: most AI actions use
   * 1 credit, heavier ones more. Resets each calendar month, Bangkok time.
   * Owner 2027-01-02: 200 / 500 / 2,000 / 5,000 (Enterprise: more as agreed,
   * see `aiCreditsMore`). Show with aiCreditsLabel().
   */
  aiCredits: number;
  /** Enterprise: the published number is a floor; more is agreed in the contract. */
  aiCreditsMore?: boolean;
  /** Active loyalty members (plans.ts `members`). Enterprise: as agreed. */
  members: number | Agreed;
  /** e-Tax documents sent by email per month (coming soon, #2184). Enterprise: as agreed. */
  eTaxDocs: number | Agreed;
  /** Enterprise is "from" — scoped with each customer. */
  from?: boolean;
  /** Business and Enterprise: a sales rep helps you choose and buy. */
  salesRep?: boolean;
}[] = [
  {
    code: "starter",
    name: "Starter",
    yearly: 9900,
    monthly: 825,
    employees: 10,
    warehouses: 2,
    posShops: 1,
    aiCredits: 200,
    members: 500,
    eTaxDocs: 100,
    summary: {
      th: "เริ่มวางระบบให้ธุรกิจ ขาย ออกบิล คุมสต็อก และภาษีครบในที่เดียว",
      en: "Get your business on one system: sell, bill, track stock and stay tax-ready.",
    },
    forWho: {
      th: "ร้านค้าและธุรกิจที่เพิ่งเลิกใช้ Excel มีหน้าร้านหรือขายออนไลน์แบรนด์เดียว อยากออกใบกำกับภาษีให้ถูกต้อง และส่งงานให้นักบัญชีได้ง่าย",
      en: "Shops and new businesses leaving spreadsheets, with one brand in store or online, who want correct tax invoices and a clean handover to their accountant.",
    },
  },
  {
    code: "standard",
    name: "Standard",
    yearly: 24900,
    monthly: 2075,
    employees: 30,
    warehouses: 5,
    posShops: 3,
    aiCredits: 500,
    members: 5000,
    eTaxDocs: 500,
    summary: {
      th: "ธุรกิจที่มีหลายขั้นตอน จัดซื้อ ผลิต งานซ่อม และเงินเดือน ต่อกันเป็นระบบเดียว",
      en: "For businesses with real processes: buying, making, repairs and payroll in one flow.",
    },
    forWho: {
      th: "ผู้ผลิต ผู้ค้าส่ง และธุรกิจบริการที่มีหลายฝ่าย ต้องการใบขอซื้อ ใบสั่งผลิต งานช่าง และเงินเดือน ที่เชื่อมกับสต็อกและบัญชี",
      en: "Manufacturers, wholesalers and service businesses with several teams that need purchasing, work orders, technician jobs and payroll tied to stock and the books.",
    },
  },
  {
    code: "business",
    name: "Business",
    yearly: 49900,
    monthly: 4158,
    employees: 200,
    warehouses: 25,
    posShops: 10,
    aiCredits: 2000,
    members: 50000,
    eTaxDocs: 2000,
    salesRep: true,
    summary: {
      th: "บริษัทที่โตขึ้นและต้องการการควบคุม อนุมัติตามวงเงิน งบประมาณตามแผนก ทีมขายตามเขต และพร้อมตรวจ ISO",
      en: "For growing companies that need control: approvals by amount, budgets by department, sales territories and audit-ready records.",
    },
    forWho: {
      th: "บริษัทที่เจ้าของไม่ได้อนุมัติเองทุกใบแล้ว มีหลายแบรนด์และหลายร้าน มีทีมขายหลายเขต อยากเห็นต้นทุนตามแผนก เข้าสู่ระบบด้วยบัญชีองค์กร (SSO) ส่งออกสินค้า และเตรียมตรวจ ISO, PDPA หรือ BOI",
      en: "Companies where the owner no longer signs every document: several brands and shops, sales reps by territory, costs by department, sign-in with the company account (SSO), exporting, and getting ready for ISO, PDPA or BOI audits.",
    },
  },
  {
    code: "enterprise",
    name: "Enterprise",
    yearly: 120000,
    monthly: 10000,
    employees: null,
    warehouses: null,
    posShops: null,
    aiCredits: 5000,
    aiCreditsMore: true,
    members: AGREED,
    eTaxDocs: AGREED,
    salesRep: true,
    summary: {
      th: "กลุ่มบริษัทที่มีหลายสาขาและหลายบริษัท ต้องการมาตรฐาน IT และสัญญาบริการรายปีที่ตกลงร่วมกัน",
      en: "For groups with several branches and companies, IT requirements and a yearly contract scoped with you.",
    },
    forWho: {
      th: "กลุ่มบริษัทที่มีหลายสาขาหรือหลายนิติบุคคล ฝ่าย IT ต้องคุมผู้ใช้และการเข้าถึงจากที่เดียว และอยากตกลงขอบเขต มาตรฐาน และการเริ่มใช้งานไว้ในสัญญาเดียว",
      en: "Groups with several branches or legal entities, an IT team that controls users and access centrally, and the scope, standards and onboarding agreed in one contract.",
    },
    from: true,
  },
];

/** "ตามตกลง / As agreed" for an Enterprise value set in the contract. */
export const AGREED_LABEL: Bi = { th: "ตามตกลง", en: "As agreed" };

/** A plan's monthly AI credits as text: "2,000", or "5,000 (more as agreed)" / "5,000 (เพิ่มได้ตามตกลง)" on Enterprise. */
export function aiCreditsLabel(
  p: { aiCredits: number; aiCreditsMore?: boolean },
  th: boolean,
): string {
  const n = p.aiCredits.toLocaleString("en-US");
  return p.aiCreditsMore
    ? `${n} ${th ? "(เพิ่มได้ตามตกลง)" : "(more as agreed)"}`
    : n;
}

/**
 * What every plan includes vs what Business and Enterprise add (owner-approved
 * 2026-12-29, re-shaped 2027-01-01, #2550). Core modules, unlimited users and
 * Thai tax are never locked; higher plans add control for growing companies.
 * Read by /pricing, JSON-LD and llms.txt so the three never disagree. Mirror of
 * the app's plans.ts.
 */
export const EVERY_PLAN_INCLUDES: Bi[] = [
  {
    th: "ครบทุกโมดูลหลัก: Operation, Commerce และ POS, CRM, People, เวิร์กช็อป, Docs และบัญชี",
    en: "Every core module: Operation, Commerce and POS, CRM, People, Workshop, Docs and Accounting",
  },
  { th: "ผู้ใช้ไม่จำกัด ไม่คิดค่าใช้งานต่อคน", en: "Unlimited users, no per-user fee" },
  {
    th: "ภาษีไทยครบ: VAT ภาษีหัก ณ ที่จ่าย 50 ทวิ กระทบยอดธนาคาร และไฟล์ยื่นภาษีออนไลน์ของกรมสรรพากร",
    en: "Full Thai tax: VAT and WHT reports, 50 Tawi, bank reconciliation and Revenue Department e-filing files",
  },
  {
    th: "e-Tax Invoice ทางอีเมล ตามจำนวนต่อเดือนของแพ็กเกจ (เร็วๆ นี้)",
    en: "e-Tax invoices by email, within your plan's monthly allowance (coming soon)",
  },
  {
    th: "นักบัญชีภายนอกเข้าใช้ฟรี 2 คน",
    en: "2 free seats for your outside accountant",
  },
  {
    th: "POS ร้านค้าออนไลน์ marketplace และกล่องแชทรวม",
    en: "POS, online store, marketplaces and the shared chat inbox",
  },
  {
    th: "เงินเดือน วันลา เวลาทำงาน ประกันสังคม และพนักงานที่ใช้ผ่าน LINE อย่างเดียว",
    en: "Payroll, leave, time, social security, and staff who use Tonbab through LINE only",
  },
  {
    th: "การผลิตแบบ BOM และใบประกอบสินค้า งานซ่อม ล็อตและซีเรียล",
    en: "BOM and assembly orders, repair jobs, lots and serials",
  },
  {
    th: "สมาชิกสะสมแต้มและบัตรสมาชิก ตามจำนวนสมาชิกของแพ็กเกจ",
    en: "Member points and member cards, within your plan's member count",
  },
  {
    // Import has no plan gate in the app (owner 2027-01-01: import on every plan).
    th: "งานนำเข้า: ใบสั่งซื้อและชิปเมนต์ ต้นทุนถึงคลัง ใบเสร็จศุลกากรและภาษี ทะเบียน CO ขาเข้า คืนอากร และสิทธิ FTA ที่ไม่ได้ใช้",
    en: "Import: POs and shipments, landed cost, customs receipt and taxes, import CO register, duty refunds and missed FTA savings",
  },
  {
    // No tax paywall (owner 2026-12-27): these are not behind the app's `export` gate.
    th: "ภาษีส่งออก: VAT 0% ช่องที่ 2 ของ ภ.พ.30 ใบแจ้งหนี้สกุลเงินต่างประเทศ และติดตามเงินคืนภาษี",
    en: "Export tax: 0% VAT, PP30 line 2, foreign-currency invoices and VAT refund tracking",
  },
  {
    th: "การอนุมัติพื้นฐาน: ลา OT เบิกค่าใช้จ่าย และใบขอซื้อ/ใบสั่งซื้อแบบผู้อนุมัติคนเดียว",
    en: "Simple approvals: leave, overtime, expense claims and single-approver PR/PO",
  },
  {
    // No compliance paywall for the law itself (#2550): the full PDPA pack stays Business+.
    th: "PDPA พื้นฐาน: บันทึกความยินยอม แม่แบบ RoPA และประกาศความเป็นส่วนตัว และบันทึกคำขอของเจ้าของข้อมูล",
    en: "Basic PDPA: consent log, RoPA and privacy-notice templates, and a data-subject request log",
  },
  {
    th: "API และตัวเชื่อม AI (MCP) ตามโควตาของแพ็กเกจ: Starter อ่านข้อมูลได้ ตั้งแต่ Standard สร้างฉบับร่างได้",
    en: "API and AI connector (MCP) within your plan's quota: read on Starter, drafts from Standard",
  },
  {
    th: "ยืนยันตัวตน 2 ขั้น และบังคับใช้ทั้งบริษัทได้",
    en: "Two-factor sign-in, and the option to require it for everyone",
  },
  {
    // Owner 2027-01-01: self-serve onboarding on every plan; human onboarding is Business+.
    th: "วิดีโอสอนใช้งานและคู่มือ สำหรับเริ่มใช้งานด้วยตัวเอง",
    en: "Video tutorials and guides to get started on your own",
  },
  {
    // Owner 2027-01-01: phone, chat and LINE support on every plan.
    th: "ซัพพอร์ตทางโทรศัพท์ แชท LINE และอีเมล",
    en: "Support by phone, chat, LINE and email",
  },
];

/** Business and Enterprise only. Items marked "coming soon" are not built yet. */
export const BUSINESS_ADDS: Bi[] = [
  {
    th: "ทีมขายดูแล ช่วยวางแผนและเสนอราคา",
    en: "A sales rep who helps you plan and buy",
  },
  {
    th: "อนุมัติตามวงเงินและหลายขั้น",
    en: "Approval rules by amount, in several steps",
  },
  {
    th: "ทีมขาย: เขตการขาย คาดการณ์ยอด และค่าคอมมิชชัน",
    en: "Sales team tools: territories, forecast and commission",
  },
  {
    th: "ศูนย์ต้นทุน ศูนย์กำไร และงบประมาณ",
    en: "Cost and profit centres, and budgets",
  },
  {
    th: "งานประมูลภาครัฐ e-GP",
    en: "e-GP government tenders",
  },
  { th: "บทบาทกำหนดเองไม่จำกัด", en: "Unlimited custom roles" },
  {
    th: "เข้าสู่ระบบด้วยบัญชีองค์กร (SSO)",
    en: "Sign in with your company account (SSO)",
  },
  { th: "งานคุณภาพ: ตรวจรับและใบ NCR", en: "Quality: inspection and NCR" },
  {
    th: "การผลิตขั้นสูง: วางแผนวัตถุดิบ (MRP) และตารางการผลิต",
    en: "Advanced manufacturing: MRP and production scheduling",
  },
  {
    th: "สมาชิก: เส้นทางลูกค้าอัตโนมัติ กลุ่มลูกค้า และบรอดแคสต์",
    en: "Members: journeys, segments and broadcasts",
  },
  {
    th: "โดเมนของบริษัทเองสำหรับร้านค้าและหน้าสาธารณะ",
    en: "Your own domain for the store and public pages",
  },
  {
    // App plans.ts F('export', 'business'): export E1–E8 and E11.
    th: "งานส่งออก: Proforma และ Commercial Invoice, Packing List ชิปเมนต์ขาออก หนังสือรับรองถิ่นกำเนิด ค่าใช้จ่ายและกำไร และชุดหลักฐาน VAT 0%",
    en: "Export: proforma and commercial invoices, packing lists, shipments, certificates of origin, costs and margin, and the 0% VAT evidence pack",
  },
  {
    th: "ลิงก์อ่านอย่างเดียวให้ผู้สอบบัญชีหรือผู้ตรวจ ISO",
    en: "Read-only audit link for your CPA or ISO auditor",
  },
  {
    th: "ชุด PDPA เต็ม และมาตรฐาน ISO เป็นส่วนเสริม (early access)",
    en: "The full PDPA pack, and ISO standards as add-ons (early access)",
  },
  {
    th: "ทะเบียนบัตรส่งเสริม BOI และวันครบกำหนด (เร็วๆ นี้)",
    en: "BOI certificate register and deadlines (coming soon)",
  },
  { th: "ประวัติการใช้งาน 1 ปี", en: "1-year activity history" },
  {
    th: "เลือกซื้อ onboarding กับทีมงานได้ ไม่บังคับ: Quick Start ฿15,000, Go-Live ฿39,000 (แนะนำ) หรือ Go-Live On-site ฿69,000",
    en: "Optional onboarding with our team: Quick Start ฿15,000, Go-Live ฿39,000 (recommended) or Go-Live On-site ฿69,000",
  },
];

/** Enterprise only. Numbers are "as agreed" in the contract (owner 2027-01-01, #2550). */
export const ENTERPRISE_ADDS: Bi[] = [
  {
    th: "สาขา ตามตกลง (เร็วๆ นี้)",
    en: "Branches, as agreed (coming soon)",
  },
  { th: "หลายบริษัทในบัญชีเดียว", en: "Several companies in one account" },
  {
    th: "SCIM (เร็วๆ นี้) และจำกัด IP ที่เข้าระบบได้",
    en: "SCIM (coming soon) and IP allow-list",
  },
  {
    th: "คลังสินค้า ร้าน POS แบรนด์ สินค้า และพนักงานไม่จำกัด",
    en: "Unlimited warehouses, POS shops, brands, products and employees",
  },
  {
    th: "ตามตกลง: พื้นที่จัดเก็บ เครดิต AI โควตา API ประวัติการใช้งาน มาตรฐาน และการดูแลหลังการขาย",
    en: "As agreed: storage, AI credits, API quotas, activity history, standards and service levels",
  },
  {
    th: "รวม onboarding ราว 7 วันทำงานที่ราคาเริ่มต้น และงานปรับแต่ง (แบบฟอร์มพิมพ์ 5 แบบ และ 3 วันทำงานต่อปี)",
    en: "Onboarding included (about 7 man-days at the starting price), plus 5 print forms and 3 man-days of customization a year",
  },
];

/**
 * Starter launch promotion (owner-approved 2026-12-29): sign up between
 * 1 Jan and 31 Dec 2027 and use Starter free for 12 months from the sign-up
 * date, then the normal price. Shown from now (pre-announcement) until the
 * end date; set `enabled: false` or let the date pass to switch it off
 * everywhere (pricing page, docs note, llms.txt). JSON-LD keeps the real price.
 */
export const STARTER_PROMO = {
  enabled: true,
  signupFrom: "2027-01-01",
  signupUntil: "2027-12-31",
  freeMonths: 12,
};
/** True while the Starter promotion should be shown (Bangkok date <= signupUntil). */
export function starterPromoActive(now: Date = new Date()): boolean {
  if (!STARTER_PROMO.enabled) return false;
  const bangkok = new Date(now.getTime() + 7 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);
  return bangkok <= STARTER_PROMO.signupUntil;
}

/** Priority support add-on (any plan, Enterprise as agreed), per year before VAT. Phone, chat and LINE support is included in every plan. */
export const SUPPORT_YEARLY = 60000;
/**
 * Onboarding (owner correction 2027-01-01, #2550): every plan includes
 * self-serve onboarding, free: video tutorials and the guides. Human
 * onboarding (a video-call package, or on-site days priced per man-day) is
 * for Business and Enterprise only: Business buys it, Enterprise has it
 * included (about 7 man-days at the floor). Starter and Standard get no human
 * onboarding. Business package prices approved 2027-01-01 (#2556); optional.
 */
export const ONBOARDING = {
  selfServe: { plans: ["starter", "standard", "business", "enterprise"] },
  videoCall: { plans: ["business", "enterprise"] },
  onSite: { plans: ["business", "enterprise"], unit: "man-day" },
  includedIn: ["enterprise"],
  /** Optional Business packages (owner 2027-01-01, #2550 comment 8282507903 / #2556). Before VAT. */
  packages: {
    quickStart: 15000,
    goLive: 39000,
    goLiveOnSite: 69000,
  },
  /** The package shown first and used in year-1 totals. */
  recommended: "goLive" as const,
  /** Extra on-site day, Bangkok and vicinity; upcountry travel is added. */
  onSiteDay: 12000,
  upcountryNear: 3000,
  upcountryFar: 6000,
  /** Extra 2-hour video session. */
  videoSession: 4000,
  /** What Enterprise includes at the ฿120,000 floor, about Go-Live On-site. */
  enterpriseManDays: 7,
  /** 2-year Business prepay: Go-Live at this discount. */
  prepay2yDiscount: 0.5,
};
/** Yearly list price of a plan by code (Enterprise: the starting price). */
export const planYearly = (code: string): number =>
  PLAN_FACTS.find((p) => p.code === code)?.yearly ?? 0;
/** Year-1 total for Business with the recommended Go-Live package. */
export const BUSINESS_YEAR1_GOLIVE =
  planYearly("business") + ONBOARDING.packages.goLive;
/** 2 years of Business paid up front, with Go-Live at 50% off. */
export const BUSINESS_PREPAY_2Y =
  2 * planYearly("business") +
  ONBOARDING.packages.goLive * (1 - ONBOARDING.prepay2yDiscount);

/** Customization price list (owner 2027-01-01). "all" = every plan; "business" = Business and Enterprise. Before VAT. */
export const CUSTOM_WORK = {
  printForm: { price: 2900, plans: "all" },
  paperFit: { price: 4900, plans: "all" },
  reportSmall: { price: 6000, plans: "all" },
  reportMedium: { price: 12000, plans: "business" },
  migration: { price: 15000, plans: "business", per: "source" },
  connector: { price: 15000, plans: "business" },
  /** Scoped work starts from this per man-day. */
  manDayFrom: 12000,
  /** Enterprise allowance per year. */
  enterpriseForms: 5,
  enterpriseManDays: 3,
  warrantyDays: 90,
} as const;
/** Self-service trial of Business (sign up on your own), days. Read-only afterwards until a plan is chosen. */
export const TRIAL_DAYS = 30;
/** Trial length when a sales rep looks after you (Business and Enterprise leads). */
export const TRIAL_DAYS_WITH_REP = 90;

/** Organization (publisher) — emitted on the home page and /about-tonbab. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: ENTITY.publisher.name,
    legalName: ENTITY.publisher.legalName,
    alternateName: ENTITY.publisher.legalNameTh,
    url: ENTITY.publisher.url,
    logo: ENTITY.logo,
    email: ENTITY.email,
    telephone: ENTITY.phone,
    address: { "@type": "PostalAddress", addressCountry: "TH" },
    sameAs: ENTITY.publisher.sameAs,
    brand: { "@id": `${SITE_ORIGIN}/#software` },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: ENTITY.email,
        telephone: ENTITY.phone,
        areaServed: "TH",
        availableLanguage: ["th", "en"],
      },
    ],
  };
}

/**
 * The product as a WebApplication with one Offer per plan in THB. No
 * aggregateRating: we have no public review corpus and never invent one,
 * so Google will not show a software rich result — the markup still gives
 * search and AI engines the authoritative name, category and prices.
 */
export function softwareJsonLd(locale: Locale): Record<string, unknown> {
  const th = locale === "th";
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_ORIGIN}/#software`,
    name: "Tonbab (ต้นแบบ)",
    alternateName: ENTITY.alternateName,
    url: `${SITE_ORIGIN}/${locale}`,
    image: ENTITY.productImage,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "ERP",
    operatingSystem: "Web, iOS, Android",
    inLanguage: ["th", "en"],
    description: th
      ? "Tonbab (ต้นแบบ) ระบบ ERP ออนไลน์ภาษาไทยสำหรับ SME: จัดซื้อ สต็อก การผลิต POS CRM งานบริการ บุคคลและเงินเดือน และบัญชีไทย ในฐานข้อมูลเดียว ทดลองใช้ฟรี 30 วัน"
      : "Tonbab (ต้นแบบ) is a Thai-first cloud ERP for SMEs: purchasing, inventory, manufacturing, POS, CRM, service, HR & payroll and Thai accounting in one database. 30-day free trial.",
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    offers: PLAN_FACTS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: `${p.summary[th ? "th" : "en"]} ${th ? `ผู้ใช้ไม่จำกัด ครบทุกโมดูลหลักและภาษีไทย เครดิต AI ${p.aiCredits.toLocaleString("en-US")} ต่อเดือน${p.aiCreditsMore ? " (เพิ่มได้ตามตกลง)" : ""} ชำระรายปี` : `Unlimited users, every core module and Thai tax, ${p.aiCredits.toLocaleString("en-US")} AI credits a month${p.aiCreditsMore ? " (more as agreed)" : ""}, billed yearly.`}`,
      price: p.yearly,
      priceCurrency: "THB",
      url: `${SITE_ORIGIN}/${locale}/pricing`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.yearly,
        priceCurrency: "THB",
        unitCode: "ANN",
        valueAddedTaxIncluded: false,
        ...(p.from ? { minPrice: p.yearly } : {}),
      },
    })),
  };
}

export function faqJsonLd(
  items: { q: string; a: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** Per-locale OG card path generated by scripts/og/generate.mjs. */
export function ogImage(slug: string, locale: Locale): string {
  return `${SITE_ORIGIN}/og/${slug}-${locale}.jpg`;
}

/**
 * Build the PageSeo for a hand-built marketing page: canonical + hreflang
 * for every locale, per-page OG card, optional breadcrumb trail (names in
 * the page language) and extra JSON-LD.
 */
export function marketingSeo(input: {
  url: URL;
  cdnBaseUrl?: string | null;
  locale: Locale;
  /** Path after the locale, e.g. "/pricing" ("" for home). */
  path: string;
  title: string;
  description: string;
  /** OG card slug; defaults to the path with slashes → dashes. */
  og?: string;
  breadcrumbs?: { name: string; path: string }[];
  jsonLd?: Array<Record<string, unknown>>;
  robots?: PageSeo["robots"];
}): PageSeo {
  const origin = resolveOrigin(input.url, input.cdnBaseUrl);
  const alternates: Partial<Record<Locale, string>> = {};
  for (const l of SUPPORTED_LOCALES)
    alternates[l] = canonicalUrl(origin, `/${l}${input.path}`);
  const slug =
    input.og ?? (input.path.replace(/^\//, "").replace(/\//g, "-") || "home");
  const ld = [...(input.jsonLd ?? [])];
  if (input.breadcrumbs?.length) {
    ld.push(
      breadcrumbJsonLd(
        input.breadcrumbs.map((b) => ({
          name: b.name,
          url: canonicalUrl(origin, `/${input.locale}${b.path}`),
        })),
      ),
    );
  }
  return {
    title: input.title,
    description: input.description,
    canonical: canonicalUrl(origin, `/${input.locale}${input.path}`),
    locale: input.locale,
    alternates,
    image: ogImage(slug, input.locale),
    ogType: "website",
    robots: input.robots,
    jsonLd: ld,
  };
}

/** Home crumb label in each language. */
export const HOME_CRUMB: Bi = { en: "Home", th: "หน้าแรก" };
