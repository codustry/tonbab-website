import { error, redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import { getModule } from "$lib/marketing/modules-data";
import { toLocale } from "$lib/i18n";
import { HOME_CRUMB, faqJsonLd, marketingSeo, type Bi } from "$lib/seo/site";

/**
 * One search intent per module page (Thai first). Titles ≤ ~60 chars of
 * meaning, descriptions ~120–155 chars; never repeat a feature page's
 * primary keyword here (features own "ระบบ POS", "โปรแกรมสต็อกสินค้า"...).
 */
const SEO: Record<string, { title: Bi; description: Bi; crumb: Bi }> = {
  operation: {
    crumb: { th: "Operation", en: "Operation" },
    title: {
      th: "โปรแกรม ERP สำหรับโรงงานและธุรกิจซื้อขาย: จัดซื้อ คลัง ผลิต ต้นทุนงาน | Tonbab",
      en: "ERP for Factories & Traders: Purchasing, Stock, Production, Job Cost | Tonbab",
    },
    description: {
      th: "Operation คือหัวใจ ERP ของ Tonbab: ใบขอซื้อ เทียบราคา RFQ ใบสั่งซื้อ รับของ ใบสั่งผลิต ใบส่งของ และ Job Control ที่รวมต้นทุนจริงแบบสด ตรวจสอบย้อนกลับได้ทุกขั้น",
      en: "Operation is Tonbab's ERP core: purchase requests, RFQ comparison, POs, goods receipt, work orders, delivery notes and a Job Control with live true cost — traceable at every step.",
    },
  },
  commerce: {
    crumb: { th: "Commerce", en: "Commerce" },
    title: {
      th: "ระบบขายหน้าร้านและออนไลน์: POS ออเดอร์ แชท LINE OA ในที่เดียว | Tonbab",
      en: "Retail & Online Sales: POS, Orders and LINE OA Chat in One Place | Tonbab",
    },
    description: {
      th: "Commerce รวม POS หน้าร้าน ออเดอร์ Shopify/LINE SHOPPING กล่องแชท LINE OA Messenger Instagram ข้อมูลลูกค้า และรายงานยอดขาย บนสต็อกชุดเดียวกับคลังสินค้า",
      en: "Commerce brings the POS counter, Shopify/LINE SHOPPING orders, a LINE OA/Messenger/Instagram inbox, customers and sales reports onto the same stock as the warehouse.",
    },
  },
  crm: {
    crumb: { th: "CRM", en: "CRM" },
    title: {
      th: "ระบบ CRM ภาษาไทย: ไปป์ไลน์ แผนเยี่ยมลูกค้า รอบสั่งซ้ำ KPI | Tonbab",
      en: "Thai CRM Software: Pipeline, Visit Plans, Reorder Due, KPIs | Tonbab",
    },
    description: {
      th: "ระบบ CRM สำหรับทีมขาย B2B ไทย: ไปป์ไลน์ดีล แผนเยี่ยมและเช็คอินด้วยรูปและ GPS คิวลูกค้าถึงรอบสั่งซ้ำจากออเดอร์จริง การต่ออายุสัญญา KPI และงานประมูล e-GP ใช้บนมือถือได้",
      en: "CRM for Thai B2B sales teams: deal pipeline, visit plans with photo + GPS check-ins, reorder-due queue from real orders, renewals, KPIs and e-GP tender leads — on mobile too.",
    },
  },
  people: {
    crumb: { th: "People", en: "People" },
    title: {
      th: "โปรแกรม HR ภาษาไทย: ข้อมูลพนักงาน วันลา เวลาทำงาน เงินเดือน | Tonbab",
      en: "Thai HR Software: Employees, Leave, Time and Payroll | Tonbab",
    },
    description: {
      th: "People คือระบบ HR ของ Tonbab: ทะเบียนพนักงานสองภาษา วันลาตามกฎหมายแรงงาน เวลาทำงาน สรรหา ประเมินผล และเงินเดือนพร้อม ภ.ง.ด.1 สปส. 50 ทวิ ข้อมูลอ่อนไหวแยกสิทธิ์",
      en: "People is Tonbab's HR: bilingual employee records, statutory leave, time, recruitment, performance and payroll with PND 1, SSO and 50 Tawi — sensitive data behind its own permissions.",
    },
  },
  workshop: {
    crumb: { th: "เวิร์กช็อป", en: "Workshop" },
    title: {
      th: "ระบบงานผลิตและงานซ่อม: ใบสั่งผลิต งานช่าง เช่าเครื่อง ซ่อมบำรุง | Tonbab",
      en: "Workshop Software: Work Orders, Repair Jobs, Rentals, Maintenance | Tonbab",
    },
    description: {
      th: "เวิร์กช็อปของ Tonbab: BOM และใบสั่งผลิต งานซ่อมพร้อมแอปช่าง เครื่องให้เช่าตามซีเรียล ซ่อมบำรุงเชิงป้องกัน ใบตรวจรับงานและเงินประกันผลงาน ต้นทุนลง Job Control",
      en: "Tonbab Workshop: BOMs and work orders, repair jobs with a technician app, rentals by serial, preventive maintenance, service acceptance and retention, all costed on a Job Control.",
    },
  },
  compliance: {
    crumb: { th: "มาตรฐานและการตรวจประเมิน", en: "Compliance & Audits" },
    title: {
      th: "ระบบเตรียมตรวจ ISO 9001 และ PDPA: เอกสารควบคุม SoA ใบรับรอง | Tonbab",
      en: "ISO 9001 & PDPA Audit Readiness: Documents, SoA, Certificates | Tonbab",
    },
    description: {
      th: "มาตรฐานและการตรวจประเมินใน Tonbab: ข้อกำหนด ISO 9001 ภาษาไทย ชุด PDPA เอกสารควบคุม SoA และทะเบียนใบรับรอง หลักฐานจากงานจริง สำหรับแพ็กเกจ Business ขึ้นไป early access",
      en: "Compliance & Audits in Tonbab: ISO 9001 in Thai, a PDPA pack, controlled documents, SoA and a certificate register, with evidence from daily work. Business and up, early access.",
    },
  },
  docs: {
    crumb: { th: "Docs", en: "Docs" },
    title: {
      th: "คลังความรู้บริษัท: SOP คู่มือ และวิกิภาษาไทย | Tonbab Docs",
      en: "Company Knowledge Base: SOPs, Manuals and Wiki | Tonbab Docs",
    },
    description: {
      th: "Docs คือวิกิของบริษัทใน Tonbab: เขียน SOP และคู่มือการทำงาน จัดหมวด กำหนดสิทธิ์ดู/แก้ ค้นหาได้ และลิงก์กับงานในระบบ เหมาะกับการอบรมพนักงานใหม่",
      en: "Docs is the company wiki inside Tonbab: write SOPs and manuals, organise spaces, set view/edit rights, search, and link to work in the system — ideal for onboarding.",
    },
  },
  accounting: {
    crumb: { th: "บัญชี", en: "Accounting" },
    title: {
      th: "โปรแกรมบัญชีออนไลน์ภาษาไทย ในระบบเดียวกับงานจริง | Tonbab",
      en: "Thai Online Accounting Inside Your ERP | Tonbab",
    },
    description: {
      th: "โปรแกรมบัญชีของ Tonbab: ผังบัญชีไทย เอกสารขาย-ซื้อครบสาย ภ.พ.30 50 ทวิ ภ.ง.ด.3/53 กระทบยอดธนาคารที่เรียนรู้ได้ หลายสกุลเงิน สินทรัพย์ และงบการเงินสิ้นปี มีในทุกแพ็กเกจ",
      en: "Thai accounting inside your ERP: Thai chart of accounts, full document chain, PP30, 50 Tawi, PND 3/53, bank reconciliation, multi-currency, fixed assets. In every plan.",
    },
  },
};

export const load: PageServerLoad = async (event) => {
  // Service was renamed Workshop (29 Dec 2026): keep old links and search results working.
  if (event.params.module === "service") {
    redirect(301, `/${toLocale(event.params.locale)}/modules/workshop`);
  }
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const mod = getModule(event.params.module);
  if (!mod) error(404, "Not found");
  const t = (b: Bi) => b[locale];
  const copy = SEO[mod.key];
  const th = locale === "th";
  const seo = marketingSeo({
    url: event.url,
    cdnBaseUrl,
    locale,
    path: `/modules/${mod.key}`,
    title: copy ? t(copy.title) : `${t(mod.name)} | Tonbab`,
    description: copy ? t(copy.description) : t(mod.tagline),
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "โมดูล" : "Modules", path: "/modules" },
      { name: copy ? t(copy.crumb) : t(mod.name), path: `/modules/${mod.key}` },
    ],
    jsonLd: mod.faq.length
      ? [faqJsonLd(mod.faq.map((f) => ({ q: t(f.q), a: t(f.a) })))]
      : [],
  });
  return { locale, seo, moduleKey: mod.key };
};
