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
 * Branch (สาขา) pricing, owner-approved 2026-12-20; Business includes head
 * office + 2 branches since 2026-12-29. Yearly THB before VAT. NOT built in
 * the app yet: marketing says "coming soon". Mirrors the pricing page
 * "Branches" section and its FAQ.
 */
export const BRANCH_FACTS = {
  standardMax: 1,
  /** Branches included in Business on top of head office; more at perBranch each. */
  businessIncluded: 2,
  perBranch: 12000,
  enterpriseIncluded: 5,
  enterpriseTier1: 10000, // branches 6–20
  enterpriseTier2: 6000, // from branch 21
  extraPosShop: 2000, // unlimited devices included; POS devices are unlimited on every plan
  onSiteDay: 15000,
};

/**
 * Add-on prices and brand limits, owner-final 2026-12-20 (business-feature
 * add-ons added 2026-12-29), yearly THB before VAT. Volume add-ons are open to
 * every plan. Marketplace channels are no longer an add-on: every brand gets
 * every sales channel with unlimited stores.
 */
export const ADDON_FACTS = {
  /** Business features sold to Standard only, each per year (Business and Enterprise include them). */
  approvalRules: 12000,
  salesTeamPack: 12000,
  costCentres: 12000,
  /** e-GP government tenders (owner 2026-12-30): Business+, Standard add-on, not Starter. Proposed price. */
  egpTenders: 12000,
  /** +1,000 AI credits a month, any plan. */
  aiCreditPack: 6000,
  /** BOI stock / raw-material tracking: Business only, included in Enterprise. Not built yet: "coming soon". */
  boiStock: 24000,
  extraBrand: 5000,
  extraPosShop: 2000,
  attendanceConnector: 2000, // per connected time-clock system; included in Enterprise
  storage100Gb: 1000,
  storage1Tb: 8000, // backup is included in storage at no extra cost (coming soon)
  /** Brands included: Starter / Standard / Business / Enterprise (null = unlimited). */
  brands: [1, 2, 5, null] as (number | null)[],
};

/**
 * Plans (THB per year, before VAT). Annual billing only — there is no monthly
 * plan and no Free plan (owner, 2026-12-19); new companies get a 90-day
 * Business trial. `monthly` is only the "≈ per month" hint (yearly ÷ 12,
 * rounded), never a price you can pay.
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
  /** One-liner on the plan card, JSON-LD and llms.txt (owner-approved 2026-12-29). */
  summary: Bi;
  /** "Who it's for", by business and needs, never by headcount. */
  forWho: Bi;
  /** Own warehouses / POS shops included. `null` = unlimited. POS devices are unlimited on every plan. */
  warehouses: number | null;
  posShops: number | null;
  /**
   * Monthly AI credits (plans.ts `ai_credits`, AI-1, 2026-11-19). Weighted
   * (owner, 2026-11-19): most AI actions use 1 credit, heavier ones more — an
   * AI Count photo is 1, or 2 when a dense pile is tiled. Resets
   * each calendar month, Bangkok time.
   */
  aiCredits: number;
  /** Enterprise is "from" — priced per customer above the included scale. */
  from?: boolean;
}[] = [
  {
    code: "starter",
    name: "Starter",
    yearly: 9900,
    monthly: 825,
    employees: 10,
    warehouses: 10,
    posShops: 2,
    aiCredits: 300,
    summary: {
      th: "เริ่มวางระบบให้ธุรกิจ ขาย ออกบิล คุมสต็อก และภาษีครบในที่เดียว",
      en: "Get your business on one system: sell, bill, track stock and stay tax-ready.",
    },
    forWho: {
      th: "ร้านค้าและธุรกิจที่เพิ่งเลิกใช้ Excel ขายหน้าร้านหรือออนไลน์แบรนด์เดียว อยากออกใบกำกับภาษีให้ถูกต้อง และส่งงานให้นักบัญชีได้ง่าย",
      en: "Shops and new businesses leaving spreadsheets, with one brand in store or online, who want correct tax invoices and a clean handover to their accountant.",
    },
  },
  {
    code: "standard",
    name: "Standard",
    yearly: 19900,
    monthly: 1658,
    employees: 50,
    warehouses: 25,
    posShops: 5,
    aiCredits: 1000,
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
    warehouses: 100,
    posShops: 15,
    aiCredits: 3000,
    summary: {
      th: "บริษัทที่โตขึ้นและต้องการการควบคุม อนุมัติตามวงเงิน หลายสาขา ทีมขายตามเขต และพร้อมตรวจ ISO",
      en: "For growing companies that need control: approvals by amount, branches, sales territories and audit-ready records.",
    },
    forWho: {
      th: "บริษัทที่เจ้าของไม่ได้อนุมัติเองทุกใบแล้ว มีหลายสาขาหรือหลายแบรนด์ มีทีมขายหลายเขต อยากเห็นต้นทุนตามแผนก เข้าสู่ระบบด้วยบัญชีองค์กร (SSO) และเตรียมตรวจ ISO, PDPA หรือ BOI",
      en: "Companies where the owner no longer signs every document: several branches or brands, sales reps by territory, costs by department, sign-in with the company account (SSO), and getting ready for ISO, PDPA or BOI audits.",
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
    aiCredits: 10000,
    summary: {
      th: "กลุ่มบริษัทที่ต้องการมาตรฐาน IT หลายบริษัทในบัญชีเดียว และสัญญาบริการรายปี",
      en: "For groups of companies with IT requirements: several companies in one account and a yearly contract.",
    },
    forWho: {
      th: "กลุ่มบริษัทที่มีหลายนิติบุคคล ฝ่าย IT ต้องคุมผู้ใช้และการเข้าถึงจากที่เดียว และอยากได้ทุกมาตรฐานและการเชื่อมต่อรวมในราคาเดียว",
      en: "Groups with several legal entities, an IT team that controls users and access centrally, and every standard and connector included in one price.",
    },
    from: true,
  },
];
/**
 * What every plan includes vs what Business and Enterprise add (owner-approved
 * 2026-12-29). Core modules, unlimited users and Thai tax are never locked;
 * higher plans add control for growing companies. Read by /pricing, JSON-LD
 * and llms.txt so the three never disagree. Mirror of the app's plans.ts.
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
    th: "นักบัญชีภายนอกเข้าใช้ฟรี 2 คน",
    en: "2 free seats for your outside accountant",
  },
  {
    th: "POS ร้านค้าออนไลน์ marketplace และกล่องแชทรวม",
    en: "POS, online store, marketplaces and the shared chat inbox",
  },
  {
    th: "เงินเดือน วันลา เวลาทำงาน และประกันสังคม",
    en: "Payroll, leave, time and social security",
  },
  {
    th: "การผลิต งานซ่อม ล็อตและซีเรียล",
    en: "Manufacturing, repair jobs, lots and serials",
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
    th: "API และตัวเชื่อม AI (MCP) ตามโควตาของแพ็กเกจ",
    en: "API and AI connector (MCP), within your plan's quota",
  },
  {
    th: "ยืนยันตัวตน 2 ขั้น และบังคับใช้ทั้งบริษัทได้",
    en: "Two-factor sign-in, and the option to require it for everyone",
  },
  {
    th: "ซัพพอร์ตทางอีเมล โทรศัพท์ แชท และ LINE",
    en: "Support by email, phone, chat and LINE",
  },
];

/** Business and Enterprise only. Items marked "coming soon" are not built yet. */
export const BUSINESS_ADDS: Bi[] = [
  {
    th: "อนุมัติตามวงเงินและหลายขั้น",
    en: "Approval rules by amount, in several steps",
  },
  {
    th: "สำนักงานใหญ่ + 2 สาขา (เร็วๆ นี้)",
    en: "Head office + 2 branches (coming soon)",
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
    // App plans.ts F('export', 'business'): export E1–E8 and E11.
    th: "งานส่งออก: Proforma และ Commercial Invoice, Packing List ชิปเมนต์ขาออก หนังสือรับรองถิ่นกำเนิด ค่าใช้จ่ายและกำไร และชุดหลักฐาน VAT 0%",
    en: "Export: proforma and commercial invoices, packing lists, shipments, certificates of origin, costs and margin, and the 0% VAT evidence pack",
  },
  {
    th: "ลิงก์อ่านอย่างเดียวให้ผู้สอบบัญชีหรือผู้ตรวจ ISO",
    en: "Read-only audit link for your CPA or ISO auditor",
  },
  {
    th: "มาตรฐานและการตรวจประเมิน (early access)",
    en: "Compliance & Audits (early access)",
  },
  {
    th: "ทะเบียนบัตรส่งเสริม BOI และวันครบกำหนด (เร็วๆ นี้)",
    en: "BOI certificate register and deadlines (coming soon)",
  },
  { th: "ประวัติการใช้งาน 1 ปี", en: "1-year activity history" },
];

/** Enterprise only. */
export const ENTERPRISE_ADDS: Bi[] = [
  { th: "หลายบริษัทในบัญชีเดียว", en: "Several companies in one account" },
  {
    th: "SCIM (เร็วๆ นี้) และจำกัด IP ที่เข้าระบบได้",
    en: "SCIM (coming soon) and IP allow-list",
  },
  {
    th: "ประวัติการใช้งาน 3 ปี ส่งออกได้",
    en: "3-year activity history, exportable",
  },
  {
    th: "รวมแล้ว: มาตรฐานทุกชุด การเชื่อมต่อระบบสแกนเวลา และติดตามสต็อก BOI (เร็วๆ นี้)",
    en: "Included: every standard, the attendance connector and BOI stock tracking (coming soon)",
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

/** Priority support add-on (any plan, Enterprise included), per year before VAT. Support itself is included in every plan. */
export const SUPPORT_YEARLY = 60000;
/** One-time setup & go-live service, quoted by scope (before VAT). */
export const SETUP_SERVICE_MIN = 30000;
export const SETUP_SERVICE_MAX = 100000;
/** Free trial of Business for every new company; read-only afterwards until a plan is chosen. */
export const TRIAL_DAYS = 90;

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
      ? "Tonbab (ต้นแบบ) ระบบ ERP ออนไลน์ภาษาไทยสำหรับ SME: จัดซื้อ สต็อก การผลิต POS CRM งานบริการ บุคคลและเงินเดือน และบัญชีไทย ในฐานข้อมูลเดียว ทดลองใช้ฟรี 90 วัน"
      : "Tonbab (ต้นแบบ) is a Thai-first cloud ERP for SMEs: purchasing, inventory, manufacturing, POS, CRM, service, HR & payroll and Thai accounting in one database. 90-day free trial.",
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    offers: PLAN_FACTS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: `${p.summary[th ? "th" : "en"]} ${th ? `ผู้ใช้ไม่จำกัด ครบทุกโมดูลหลักและภาษีไทย เครดิต AI ${p.aiCredits.toLocaleString("en-US")} ต่อเดือน ชำระรายปี` : `Unlimited users, every core module and Thai tax, ${p.aiCredits.toLocaleString("en-US")} AI credits a month, billed yearly.`}`,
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
