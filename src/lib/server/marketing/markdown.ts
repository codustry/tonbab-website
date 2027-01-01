/**
 * Plain-Markdown renderings of the marketing content for AI answer engines
 * (llms.txt, llms-full.txt and /md/<locale>/<page>). Built from the SAME
 * typed data the HTML pages render, so the two can never disagree.
 */
import type { Locale } from "$lib/server/content/types";
import {
  modulesContent,
  type ModuleContent,
} from "$lib/marketing/modules-data";
import { features, type FeatureContent } from "$lib/marketing/features-data";
import {
  vendorCompares,
  type VendorCompare,
} from "$lib/marketing/compare-vendors";
import { customers } from "$lib/marketing/customers-data";
import { getDoc, listDocs } from "$lib/server/docs";
import { getLegalPage } from "$lib/server/legal";
import { migrationFaq } from "$lib/marketing/migration-data";
import { websiteServicesFaq } from "$lib/marketing/website-services-data";
import { releases } from "$lib/marketing/whats-new-data";
import { whatFaq } from "$lib/marketing/about-data";
import {
  aiFaq,
  aiSafety,
  assistants,
  builtInLive,
  builtInMore,
  builtInSoon,
  examplePrompts,
  MCP_MIGRATION_TOTAL,
  MCP_READ_TOTAL,
  MCP_TOOL_TOTAL,
  MCP_WRITE_TOTAL,
  MCP_URL,
  mcpCoverage,
} from "$lib/marketing/ai-data";
import {
  CLAUDE_DIRECTORY_URL,
  CLAUDE_LISTED,
  claudeExamples,
  claudeFaq,
  claudeOrgNote,
  claudeSecurity,
  claudeSteps,
} from "$lib/marketing/connect-claude-data";
import {
  ENTITY,
  ADDON_FACTS as A,
  BRANCH_FACTS as B,
  BUSINESS_ADDS,
  ENTERPRISE_ADDS,
  EVERY_PLAN_INCLUDES,
  PLAN_FACTS,
  SITE_ORIGIN,
  starterPromoActive,
  SITE_UPDATED,
  SUPPORT_YEARLY,
  SETUP_SERVICE_MIN,
  SETUP_SERVICE_MAX,
  TRIAL_DAYS,
  type Bi,
} from "$lib/seo/site";

const baht = (n: number) => "฿" + n.toLocaleString("en-US");
const tr = (b: Bi | string, l: Locale) => (typeof b === "string" ? b : b[l]);
const url = (l: Locale, p: string) => `${SITE_ORIGIN}/${l}${p}`;

const STATE: Record<string, Bi> = {
  live: { en: "Live", th: "ใช้งานได้" },
  dev: { en: "In development", th: "กำลังพัฒนา" },
  soon: { en: "Coming soon", th: "เร็ว ๆ นี้" },
  off: { en: "Not available yet", th: "ยังไม่เปิด" },
};

export function pricingMd(l: Locale): string {
  const th = l === "th";
  const rows = PLAN_FACTS.map(
    (p) =>
      `| ${p.name} | ${p.from ? (th ? "เริ่มต้น " : "from ") : ""}${baht(p.yearly)} | ≈ ${baht(p.monthly)} | ${p.aiCredits.toLocaleString("en-US")} | ${p.summary[l]} |`,
  ).join("\n");
  const list = (items: Bi[]) => items.map((i) => `- ${i[l]}`).join("\n");
  const of4 = (v: (number | null)[]) =>
    v
      .map((n) =>
        n === null ? (th ? "ไม่จำกัด" : "unlimited") : n.toLocaleString("en-US"),
      )
      .join(" / ");
  return `${th ? "| แพ็กเกจ | รายปี | เฉลี่ยต่อเดือน (≈) | เครดิต AI ต่อเดือน | เหมาะกับ |" : "| Plan | Yearly | ≈ Per month | AI credits / month | For |"}
|---|---|---|---|---|
${rows}

${th ? "ผู้ใช้ไม่จำกัดในทุกแพ็กเกจ" : "Users are unlimited on every plan."}${
    starterPromoActive()
      ? th
        ? "\n\n**ข้อเสนอพิเศษ Starter:** สมัครระหว่าง 1 ม.ค.–31 ธ.ค. 2570 ใช้แพ็กเกจ Starter ฟรี 12 เดือนนับจากวันสมัคร หลังจากนั้น ฿9,900 ต่อปี หรืออัปเกรดได้ทุกเมื่อ ข้อมูลของคุณไม่ถูกลบ"
        : "\n\n**Starter special offer:** sign up between 1 Jan and 31 Dec 2027 and use Starter free for 12 months from your sign-up date. After that it's ฿9,900 a year, or upgrade any time. Your data is never deleted."
      : ""
  }

## ${th ? "มีในทุกแพ็กเกจ" : "Included in every plan"}
${list(EVERY_PLAN_INCLUDES)}

## ${th ? "Business และ Enterprise เพิ่ม" : "Business and Enterprise add"}
${list(BUSINESS_ADDS)}

## ${th ? "Enterprise เพิ่ม" : "Enterprise adds"}
${list(ENTERPRISE_ADDS)}

## ${th ? "ส่วนเสริมสำหรับฟีเจอร์ Business" : "Business-feature add-ons"}
${
  th
    ? `- Standard ซื้อเพิ่มได้ รายการละ ${baht(A.approvalRules)}/ปี: อนุมัติตามวงเงินและหลายขั้น, ชุดทีมขาย (เขตการขาย คาดการณ์ยอด ค่าคอมมิชชัน), ศูนย์ต้นทุนและงบประมาณ, งานประมูลภาครัฐ e-GP (รวมใน Business แล้ว; Starter ซื้อไม่ได้)
- เครดิต AI เพิ่ม 1,000 เครดิตต่อเดือน ${baht(A.aiCreditPack)}/ปี ทุกแพ็กเกจ
- ติดตามสต็อก BOI ${baht(A.boiStock)}/ปี สำหรับ Business รวมใน Enterprise (เร็วๆ นี้)
- SSO งานคุณภาพ มาตรฐานและการตรวจประเมิน BOI และประวัติการใช้งานเกิน 90 วัน ไม่ขายเป็นส่วนเสริม มีใน Business ขึ้นไป`
    : `- Standard can buy, ${baht(A.approvalRules)}/yr each: approval rules, the sales team pack (territories, forecast, commission), cost centres and budgets, e-GP government tenders (all included in Business; not sold to Starter)
- AI credit pack: +1,000 credits a month, ${baht(A.aiCreditPack)}/yr, any plan
- BOI stock tracking: ${baht(A.boiStock)}/yr for Business, included in Enterprise (coming soon)
- SSO, Quality, Compliance & Audits, BOI and activity history beyond 90 days are not sold as add-ons: Business and up`
}

## ${th ? "ขีดจำกัดตามขนาด (Starter / Standard / Business / Enterprise)" : "Size limits (Starter / Standard / Business / Enterprise)"}
- ${th ? "ผู้ใช้" : "Users"}: ${th ? "ไม่จำกัดทุกแพ็กเกจ" : "unlimited on every plan"}
- ${th ? "คลังสินค้าของบริษัทเอง" : "Own warehouses"}: ${of4(PLAN_FACTS.map((p) => p.warehouses))}
- ${th ? "ร้าน POS" : "POS shops"}: ${of4(PLAN_FACTS.map((p) => p.posShops))}
- ${th ? "พนักงานในระบบ HR และเงินเดือน" : "Employees in HR & payroll"}: ${of4(PLAN_FACTS.map((p) => p.employees))}
- ${th ? "ประวัติการใช้งาน" : "Activity history"}: ${th ? "90 วัน / 90 วัน / 1 ปี / 3 ปี" : "90 days / 90 days / 1 year / 3 years"}

${
  th
    ? `ราคาต่อบริษัท ก่อน VAT 7% · ทุกแพ็กเกจได้ครบทุกโมดูลหลัก ผู้ใช้ไม่จำกัด และภาษีไทยครบ แพ็กเกจที่สูงขึ้นเพิ่มการควบคุมสำหรับบริษัทที่โตขึ้น · เครดิต AI: งาน AI ส่วนใหญ่ใช้ 1 เครดิต งานที่หนักกว่าใช้มากกว่านั้น (นับของจากรูปด้วย AI Count ใช้ 1–2 เครดิตต่อรูป ไม่ว่าจะนับได้กี่ชิ้น) เริ่มนับใหม่ทุกเดือนตามเวลาประเทศไทย · ทดลองแพ็กเกจ Business ฟรี ${TRIAL_DAYS} วัน หลังจากนั้นบัญชีเป็นแบบอ่านอย่างเดียวจนกว่าจะเลือกแพ็กเกจ (ไม่มีแพ็กเกจฟรี และชำระรายปีเท่านั้น) · ซัพพอร์ตรวมอยู่ในทุกแพ็กเกจ ทั้งช่วงทดลองและ Enterprise: อีเมล โทรศัพท์ แชท และ LINE จันทร์–ศุกร์ 8:00–17:00 และแชทกับ LINE เสาร์–อาทิตย์ 8:00–17:00 (ไม่ระบุเวลาตอบกลับ ปิดทำการในวันหยุดนักขัตฤกษ์ รวม Priority support) · บริการเสริม Priority support ${baht(SUPPORT_YEARLY)}/ปี ใช้ได้กับทุกแพ็กเกจรวม Enterprise (สายโทรศัพท์และ LINE เฉพาะทุกวัน 8:00–17:00 ช่วยปรับตั้งค่า 2 ชั่วโมงต่อเดือน ตรวจเช็กระบบทางไกลทุก 3 เดือน อบรมออนไลน์ปีละ 1 ครั้ง รับประกันระบบพร้อมใช้ 99.5%) · การตั้งค่าและเริ่มต้นใช้งาน (Onboarding) แยกต่างหาก ${baht(SETUP_SERVICE_MIN)}–${baht(SETUP_SERVICE_MAX)} ครั้งเดียว ประเมินตามขอบเขตงาน ติดต่อทีมงาน (ตั้งค่าเองด้วยเครื่องมือนำเข้าฟรี) · แบรนด์ที่รวมในแพ็กเกจ ${A.brands.map((n) => n ?? "ไม่จำกัด").join(" / ")} (Starter / Standard / Business / Enterprise) ทุกแบรนด์ได้ทุกช่องทางขาย (Shopee, Lazada, TikTok Shop, Shopify, LINE SHOPPING, Meta) และร้านค้าไม่จำกัด ไม่มีค่าช่องทางขายแยก · บริการเสริมตามปริมาณ ซื้อได้ทุกแพ็กเกจ: แบรนด์เพิ่ม ${baht(A.extraBrand)}/ปี, ร้าน POS เพิ่ม ${baht(A.extraPosShop)}/ปี, เชื่อมต่อระบบสแกนเวลา (time-clock) ${baht(A.attendanceConnector)}/ปี ต่อระบบ (รวมใน Enterprise), พื้นที่เพิ่ม 100 GB ${baht(A.storage100Gb)}/ปี และ 1 TB ${baht(A.storage1Tb)}/ปี (การสำรองข้อมูลรวมในพื้นที่จัดเก็บ ไม่คิดเพิ่ม เร็วๆ นี้) · เครื่อง POS ไม่จำกัดทุกแพ็กเกจ คลังสินค้าของบริษัทเอง ${PLAN_FACTS.map((p) => p.warehouses ?? "ไม่จำกัด").join(" / ")} และร้าน POS ${PLAN_FACTS.map((p) => p.posShops ?? "ไม่จำกัด").join(" / ")} (Starter / Standard / Business / Enterprise) ที่เก็บสต็อกภายนอก (ผู้รับจ้างช่วง อยู่ที่ลูกค้า ระหว่างขนส่ง) ฟรีไม่จำกัด คลัง 3PL เร็วๆ นี้ · สาขา (เร็วๆ นี้ บริษัทและเลขผู้เสียภาษีเดียวที่มีสถานประกอบการเพิ่ม แต่ละสาขามีรหัสสาขา VAT เลขที่เอกสาร สต็อก ต้นทุนสต็อก และรายงานของตัวเอง): Starter สำนักงานใหญ่เท่านั้น Standard เพิ่มได้ ${B.standardMax} สาขา ${baht(B.perBranch)}/ปี Business รวมสำนักงานใหญ่ + ${B.businessIncluded} สาขา สาขาเพิ่มสาขาละ ${baht(B.perBranch)}/ปี Enterprise รวม ${B.enterpriseIncluded} สาขา สาขาที่ 6–20 สาขาละ ${baht(B.enterpriseTier1)}/ปี ตั้งแต่สาขาที่ 21 สาขาละ ${baht(B.enterpriseTier2)}/ปี ทุกสาขามีร้าน POS 1 ร้านที่ใช้เครื่องได้ไม่จำกัด (คลังสินค้านับรวมในโควตาของแพ็กเกจ) ร้าน POS เพิ่ม ${baht(B.extraPosShop)}/ปี เครื่องไม่จำกัด ไปช่วยเริ่มใช้งานที่สาขา (ไม่บังคับ) ${baht(B.onSiteDay)}/วัน · ขีดจำกัดออเดอร์และใบสั่งซื้อต่อเดือนไม่หยุดงาน ผู้ดูแลได้รับแจ้งเตือนที่ 80% และ 100% และอัปเกรดได้`
    : `Per company, before 7% VAT · every plan includes every core module, unlimited users and full Thai tax; higher plans add control for growing companies · AI credits: most AI actions use 1 credit, heavier ones more (AI Count: 1–2 credits per photo, however many items), reset every month on Bangkok time · ${TRIAL_DAYS}-day free Business trial, then the account is read-only until a plan is chosen (no free plan; billed yearly only) · support is included in every plan, trial and Enterprise included: email, phone, chat and LINE Mon–Fri 8:00–17:00, chat and LINE also Sat–Sun 8:00–17:00 (no response-time promises; closed on Thai public holidays, Priority support included) · optional Priority support add-on ${baht(SUPPORT_YEARLY)}/yr for any plan, Enterprise included (dedicated phone line and LINE every day 8:00–17:00, 2 hours a month of setup help, remote check-up every 3 months, 1 online training a year, 99.5% uptime promise) · onboarding is separate: setup & go-live service ${baht(SETUP_SERVICE_MIN)}–${baht(SETUP_SERVICE_MAX)} once, quoted by scope, contact us (self-serve setup with the import tools is free) · brands included ${A.brands.map((n) => n ?? "unlimited").join(" / ")} (Starter / Standard / Business / Enterprise), every brand with every sales channel (Shopee, Lazada, TikTok Shop, Shopify, LINE SHOPPING, Meta) and unlimited stores, no separate channel fee · volume add-ons open to every plan: extra brand ${baht(A.extraBrand)}/yr, extra POS shop ${baht(A.extraPosShop)}/yr, attendance connector (time-clock system) ${baht(A.attendanceConnector)}/yr per connected system (included in Enterprise), +100 GB storage ${baht(A.storage100Gb)}/yr and +1 TB ${baht(A.storage1Tb)}/yr (backup is included in storage at no extra cost, coming soon) · POS devices are unlimited on every plan; own warehouses ${PLAN_FACTS.map((p) => p.warehouses ?? "unlimited").join(" / ")} and POS shops ${PLAN_FACTS.map((p) => p.posShops ?? "unlimited").join(" / ")} (Starter / Standard / Business / Enterprise); outside stock locations (subcontractor, at a customer, in transit) are free and unlimited, 3PL / third-party warehouses coming soon · branches (coming soon; one company and tax ID with more places of business, each with its own VAT branch code, document numbers, stock, stock cost and reports): Starter head office only, Standard +${B.standardMax} branch ${baht(B.perBranch)}/yr, Business includes head office + ${B.businessIncluded} branches, more at ${baht(B.perBranch)}/yr each, Enterprise ${B.enterpriseIncluded} included then ${baht(B.enterpriseTier1)}/yr each for branches 6–20 and ${baht(B.enterpriseTier2)}/yr each from branch 21; each branch includes 1 POS shop with unlimited devices (warehouses come from the plan's total); extra POS shop ${baht(B.extraPosShop)}/yr with unlimited devices; optional on-site go-live ${baht(B.onSiteDay)}/day · monthly order and purchase-order limits never block work: the admin is warned at 80% and 100% and can upgrade`
}`;
}

export function featureMd(f: FeatureContent, l: Locale): string {
  const th = l === "th";
  const parts = [
    `# ${tr(f.h1, l)}`,
    `${tr(f.eyebrow, l)} — ${url(l, `/features/${f.key}`)}`,
    tr(f.answer, l),
    `## ${th ? "ทำอะไรได้บ้าง" : "What it does"}`,
    f.highlights
      .map((h) => `- **${tr(h.title, l)}** — ${tr(h.body, l)}`)
      .join("\n"),
  ];
  if (f.statusRows) {
    parts.push(
      `## ${th ? "สถานะ (อัปเดต " + SITE_UPDATED + ")" : "Status (updated " + SITE_UPDATED + ")"}`,
      f.statusRows
        .map(
          (r) =>
            `- ${tr(r.name, l)} (${tr(r.group, l)}): ${tr(STATE[r.state], l)}`,
        )
        .join("\n"),
    );
  }
  parts.push(`${th ? "**แพ็กเกจ:**" : "**Plans:**"} ${tr(f.plan, l)}`);
  parts.push(
    `## ${th ? "คำถามที่พบบ่อย" : "FAQ"}`,
    f.faq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
  );
  return parts.join("\n\n");
}

export function moduleMd(m: ModuleContent, l: Locale): string {
  const th = l === "th";
  return [
    `# ${tr(m.name, l)}`,
    url(l, `/modules/${m.key}`),
    `${tr(m.tagline, l)} ${tr(m.intro, l)}`,
    `## ${th ? "ขั้นตอนการทำงาน" : "How it works"}`,
    m.workflow
      .map((s, i) => `${i + 1}. **${tr(s.title, l)}** — ${tr(s.body, l)}`)
      .join("\n"),
    ...m.featureGroups.flatMap((g) => [
      `## ${tr(g.title, l)}`,
      g.features
        .map(
          (f) =>
            `- **${tr(f.title, l)}**${f.ai ? " (✦ AI)" : ""} — ${tr(f.body, l)}`,
        )
        .join("\n"),
    ]),
    `## ${th ? "เหมาะกับ" : "Who it's for"}`,
    m.whoFor.map((w) => `- ${tr(w, l)}`).join("\n"),
    `## ${th ? "คำถามที่พบบ่อย" : "FAQ"}`,
    m.faq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
  ].join("\n\n");
}

export function compareMd(v: VendorCompare, l: Locale): string {
  const th = l === "th";
  const parts = [
    `# ${th ? `${v.name} กับ Tonbab ต่างกันอย่างไร` : `${v.name} vs Tonbab`}`,
    url(l, `/compare/${v.slug}`),
    tr(v.summary, l),
    `| | ${v.name} | Tonbab |\n|---|---|---|\n` +
      v.rows
        .map(
          (r) =>
            `| ${tr(r.label, l)} | ${tr(r.them, l)} | ${tr(r.tonbab, l)} |`,
        )
        .join("\n"),
  ];
  if (v.plans.length)
    parts.push(
      `## ${th ? `ราคา ${v.name}` : `${v.name} pricing`}`,
      v.plans
        .map(
          (p) =>
            `- **${tr(p.name, l)}** — ${tr(p.price, l)} · ${tr(p.note, l)}`,
        )
        .join("\n"),
    );
  if (v.plansNote) parts.push(tr(v.plansNote, l));
  if (v.scenario)
    parts.push(
      `## ${th ? "ตัวอย่างค่าใช้จ่ายต่อปี" : "Worked yearly cost"}: ${tr(v.scenario.title, l)}`,
      `- **${v.name}:** ${tr(v.scenario.them, l)} → ${tr(v.scenario.themTotal, l)}\n- **Tonbab:** ${tr(v.scenario.tonbab, l)} → ${tr(v.scenario.tonbabTotal, l)}` +
        (v.scenario.note ? `\n\n${tr(v.scenario.note, l)}` : ""),
    );
  for (const s of v.sections)
    parts.push(`## ${tr(s.h, l)}`, s.p.map((p) => tr(p, l)).join("\n\n"));
  parts.push(
    `**${th ? `เลือก ${v.name} ถ้า` : `Choose ${v.name} if`}:** ${v.chooseThem.map((c) => tr(c, l)).join(" ")}`,
    `**${th ? "เลือก Tonbab ถ้า" : "Choose Tonbab if"}:** ${v.chooseTonbab.map((c) => tr(c, l)).join(" ")}`,
    `## ${th ? "คำถามที่พบบ่อย" : "FAQ"}`,
    v.faq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
    `_${tr(v.verified, l)}${v.sources.length ? ` (${v.sources.map((s) => s.url).join(", ")})` : ""}_`,
  );
  return parts.join("\n\n");
}

/** /ai — built-in AI first, your own assistant (MCP) second. */
export function aiMd(l: Locale): string {
  const th = l === "th";
  return [
    `# ${th ? "AI ใน Tonbab" : "AI in Tonbab"}`,
    url(l, "/ai"),
    th
      ? "Tonbab AI (AI ในตัวของ Tonbab) รวมอยู่ในทุกแพ็กเกจผ่านเครดิต AI รายเดือน ไม่ต้องสมัคร AI เพิ่ม และออกแบบให้คนตรวจเสมอ นอกจากนี้ยังเชื่อมผู้ช่วย AI ของคุณเอง (Claude, ChatGPT, Gemini CLI) ผ่าน MCP ได้ โดยไม่ใช้เครดิต AI"
      : "Tonbab AI, the AI built into Tonbab, is included in every plan through monthly AI credits — no extra AI subscription, and built for a person to check. You can also connect your own assistant (Claude, ChatGPT, Gemini CLI) over MCP, which doesn't use AI credits.",
    `## ${th ? "AI ในตัว ใช้ได้แล้ววันนี้" : "Built-in AI, live now"}`,
    [...builtInLive, ...builtInMore]
      .map(
        (f) =>
          `- **${tr(f.title, l)}** (✦ AI · ${tr(f.credits, l)}) — ${tr(f.body, l)} ${th ? "อยู่ที่" : "Where"}: ${tr(f.where, l)}.${f.href ? ` ${url(l, f.href)}` : ""}`,
      )
      .join("\n"),
    `## ${th ? "เร็ว ๆ นี้" : "Coming soon"}`,
    builtInSoon
      .map(
        (s) =>
          `- **${tr(s.title, l)}** (${tr(s.module, l)}) — ${tr(s.body, l)}`,
      )
      .join("\n"),
    `## ${th ? "ความเป็นส่วนตัวและความปลอดภัย" : "Privacy and safety"}`,
    aiSafety
      .map((p) => `- **${tr(p.title, l)}** — ${tr(p.body, l)}`)
      .join("\n"),
    `## ${th ? "เครดิต AI ต่อเดือน" : "AI credits per month"}`,
    PLAN_FACTS.map(
      (p) => `- ${p.name}: ${p.aiCredits.toLocaleString("en-US")}`,
    ).join("\n") +
      `\n\n${th ? "งาน AI ส่วนใหญ่ใช้ 1 เครดิต งานที่หนักกว่าใช้มากกว่านั้น สแกนใบเสร็จ 1 เครดิต AI Count 1–2 เครดิตต่อรูป" : "Most AI actions use 1 credit, heavier ones more: receipt scan 1, AI Count 1–2 per photo."} ${url(l, "/pricing")}`,
    `## ${th ? "ใช้ Tonbab ผ่าน AI ที่คุณใช้อยู่ (ทางเลือกเสริม)" : "Use Tonbab from the AI you already use (optional)"}`,
    th
      ? `MCP server ของ Tonbab: ${MCP_URL} เข้าสู่ระบบด้วย OAuth เลือกบริษัทหลักและติ๊กบริษัทอื่นที่ให้ใช้ได้ พร้อมเลือกสิทธิ์เอง ทุกเครื่องมือรับอาร์กิวเมนต์ company และตรวจสิทธิ์ใหม่ตามบทบาทของคุณในบริษัทนั้นทุกครั้ง ผู้ช่วยเห็นเท่าที่คุณมีสิทธิ์เห็น การเขียนส่วนใหญ่เป็นฉบับร่างหรือคำขอให้คนอนุมัติ บางอย่างมีผลทันที: ส่งข้อความตอบลูกค้า มอบหมายหรือปิดแชท ปฏิเสธคำขอแต้ม (อนุมัติไม่ได้) ย้ายหรือปิดดีลของคุณ และบันทึกข้อมูล ผู้ช่วยถามก่อนส่งข้อความหรือปฏิเสธคำขอแต้ม ไม่มีการอนุมัติ ลงบัญชี หรือจ่ายเงินให้ ยกเว้นภายในงานย้ายข้อมูลที่คนเปิดไว้ (นำเข้าประวัติเดิม อาจสร้างใบสำคัญกลับรายการ ต้องมีสิทธิ์บัญชี) ทุกการเขียนส่งซ้ำได้โดยบันทึกเพียงครั้งเดียว ไม่ใช้เครดิต AI ของ Tonbab การดึงข้อมูลนับตามโควตา API ของแพ็กเกจ ทุกแพ็กเกจและช่วงทดลองอ่านและเขียนได้ เมื่อหมดช่วงทดลองหรือแพ็กเกจ บริษัทจะเป็นแบบอ่านอย่างเดียว`
      : `Tonbab's MCP server: ${MCP_URL}. Sign in with OAuth, pick your default company, tick any other companies it may use, and choose permissions. Every tool takes a company argument and is re-checked against your role in that company on every call. The assistant sees only what you're allowed to see and most writes are drafts or requests a person approves. Some take effect at once: a chat reply is sent to the customer, chats are assigned or closed, points claims are rejected (never approved), your deals are moved or closed, and records are saved. The assistant asks first before sending a reply or rejecting a claim. Nothing is approved, posted to the books or paid, except inside a data-migration job a person opens (it imports history and may create reversal vouchers; needs accounting permission); and every write is safe to retry (saved once). It doesn't use Tonbab AI credits; data calls count toward the plan's API quota. Every plan and the trial can read and write; after a trial or plan ends, the company is read-only.`,
    `### ${th ? "เข้าถึงอะไรได้บ้าง" : "What it can reach"}`,
    (th
      ? `${MCP_TOOL_TOTAL} เครื่องมือ: อ่านข้อมูล ${MCP_READ_TOTAL} ตัว เขียนข้อมูล ${MCP_WRITE_TOTAL} ตัว (ฉบับร่าง คำขอ และงานที่มีผลทันที เช่น อัปเดต CRM สินค้าและคลัง บันทึกงาน ทรัพย์สิน ฐานข้อมูล Docs การขนส่งขาเข้า ปฏิเสธคำขอแต้ม และตอบ มอบหมาย หรือปิดแชทลูกค้า) และย้ายข้อมูลจากระบบเดิม ${MCP_MIGRATION_TOTAL} ตัว`
      : `${MCP_TOOL_TOTAL} tools: ${MCP_READ_TOTAL} that read, ${MCP_WRITE_TOTAL} that write (drafts, requests and actions that take effect at once, such as CRM updates, products and warehouses, job, asset and Docs database records, inbound shipments, rejecting points claims, and replying to, assigning or closing customer chats), and ${MCP_MIGRATION_TOTAL} for moving from your previous system.`) +
      "\n\n" +
      mcpCoverage
        .map(
          (c) =>
            `- **${tr(c.area, l)}** (${c.tools}) — ${tr(c.reads, l)}${c.writes ? `. ${th ? "สร้างได้" : "Can create"}: ${tr(c.writes, l)}` : ""}`,
        )
        .join("\n"),
    `### ${th ? "ตัวอย่างคำถาม" : "Example prompts"}`,
    examplePrompts
      .map(
        (p) =>
          `- “${tr(p.prompt, l)}” → ${p.tools.map((x) => `\`${x}\``).join(", ")}${p.multiCompany ? ' (company: "all")' : ""}${p.draft ? (th ? " (ฉบับร่าง)" : " (draft)") : ""}`,
      )
      .join("\n"),
    ...assistants.flatMap((a) => [
      `### ${a.name} — ${tr(a.where, l)}`,
      a.steps.map((s, i) => `${i + 1}. ${tr(s, l)}`).join("\n") +
        (a.code ? `\n\n\`\`\`\n${a.code}\n\`\`\`` : "") +
        `\n\n${tr(a.note, l)} (${a.doc})`,
    ]),
    `${th ? "รายละเอียดเพิ่มเติม" : "More"}: ${url(l, "/developers")} · ${url(l, "/docs/api/api-and-mcp-quickstart")}`,
    `## ${th ? "คำถามที่พบบ่อย" : "FAQ"}`,
    aiFaq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
  ].join("\n\n");
}

/** /connect/claude — Tonbab in the Claude Connectors Directory. */
export function connectClaudeMd(l: Locale): string {
  const th = l === "th";
  return [
    `# ${th ? "เชื่อมต่อ Tonbab กับ Claude" : "Connect Tonbab to Claude"}`,
    url(l, "/connect/claude"),
    th
      ? "ถาม Claude เรื่องดีล ไปป์ไลน์ ลูกหนี้ สต็อก ใบสั่งซื้อ และวันลา ด้วยภาษาไทยหรืออังกฤษ ดูว่ามีอะไรรอคุณอนุมัติ และให้ Claude เตรียมฉบับร่างและคำขอให้คุณตรวจใน Tonbab ทำงานภายใต้สิทธิ์ของคุณ เฉพาะบริษัทที่คุณเลือก ใช้ได้ทุกแพ็กเกจและช่วงทดลอง (หมดช่วงทดลองหรือแพ็กเกจแล้วบริษัทจะเป็นแบบอ่านอย่างเดียว) และไม่ใช้เครดิต Tonbab AI"
      : "Ask Claude about deals, pipeline, receivables, stock, purchase orders and leave in Thai or English, see what is waiting for your approval, and let it prepare drafts and requests for you to check in Tonbab. It acts within your permissions, only in the companies you choose. Works on every plan and the trial (after either ends the company is read-only), and it doesn't use Tonbab AI credits.",
    CLAUDE_LISTED
      ? `${th ? "เพิ่มใน Claude" : "Add to Claude"}: ${CLAUDE_DIRECTORY_URL}`
      : th
        ? `เพิ่มเป็นตัวเชื่อมแบบกำหนดเองใน Claude ด้วย URL ${MCP_URL}`
        : `Add it to Claude as a custom connector with the URL ${MCP_URL}.`,
    `## ${th ? "ทำอะไรได้บ้าง" : "What you can do"}`,
    claudeExamples
      .map(
        (g) =>
          `### ${tr(g.module, l)}\n\n` +
          g.prompts
            .map(
              (p) =>
                `- “${tr(p.prompt, l)}” → ${p.tools.map((x) => `\`${x}\``).join(", ")}${p.draft ? (th ? " (ฉบับร่าง)" : " (draft)") : ""}${p.request ? (th ? " (คำขอให้อนุมัติ)" : " (request for approval)") : ""}${p.confirm ? (th ? " (ทำเมื่อคุณยืนยัน)" : " (only after you confirm)") : ""}`,
            )
            .join("\n"),
      )
      .join("\n\n"),
    `## ${th ? "วิธีเชื่อมต่อ" : "How to connect"}`,
    claudeSteps(CLAUDE_LISTED)
      .map(
        (s, i) =>
          `${i + 1}. **${tr(s.title, l)}** — ${tr(s.body, l)}${s.code ? ` \`${s.code}\`` : ""}`,
      )
      .join("\n") + `\n\n${tr(claudeOrgNote, l)}`,
    `## ${th ? "ความปลอดภัยและสิทธิ์การเข้าถึง" : "Security and permissions"}`,
    claudeSecurity
      .map((p) => `- **${tr(p.title, l)}** — ${tr(p.body, l)}`)
      .join("\n") +
      `\n\n${th ? "นโยบายความเป็นส่วนตัว" : "Privacy policy"}: ${url(l, "/privacy")}`,
    `## ${th ? "คำถามที่พบบ่อย" : "FAQ"}`,
    claudeFaq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
    `${th ? "รายละเอียดเพิ่มเติม" : "More"}: ${url(l, "/docs/api/api-and-mcp-quickstart")} · ${url(l, "/ai")} · ${url(l, "/developers")}`,
  ].join("\n\n");
}

function factsMd(l: Locale): string {
  const th = l === "th";
  return [
    `- **${th ? "ชื่อ" : "Name"}:** Tonbab (ต้นแบบ) — ${th ? "แปลว่า Master Plan" : '"master plan" in Thai'}`,
    `- **${th ? "ประเภท" : "Category"}:** ${th ? "ระบบ ERP ออนไลน์ (SaaS) ภาษาไทยสำหรับ SME" : "Thai-first cloud ERP (SaaS) for SMEs"}`,
    `- **${th ? "ผู้พัฒนา" : "Made by"}:** ${ENTITY.publisher.legalName} (${ENTITY.publisher.legalNameTh}) — ${ENTITY.publisher.url}`,
    `- **${th ? "เข้าใช้งาน" : "App"}:** ${ENTITY.appUrl} · ${th ? "สมัคร" : "Sign up"}: ${ENTITY.signupUrl}`,
    `- **${th ? "ภาษา" : "Languages"}:** ${th ? "ไทย (หลัก) และอังกฤษ" : "Thai (primary) and English"}`,
    `- **${th ? "อุปกรณ์" : "Platforms"}:** ${th ? "เว็บ, PWA, แอป iOS/Android (มีโหมดคีออสก์)" : "Web, PWA, iOS/Android app (with kiosk mode)"}`,
    `- **API:** REST + MCP (${ENTITY.apiDocsUrl})`,
    `- **${th ? "ติดต่อฝ่ายขาย" : "Sales"}:** ${ENTITY.email} · ${ENTITY.phoneDisplay}`,
    `- **${th ? "ลูกค้า (ได้รับอนุญาตให้แสดงชื่อ)" : "Customers (named with permission)"}:** ${customers.map((c) => tr(c.name, l) + (c.brand ? ` (${c.brand})` : "")).join(", ")}`,
  ].join("\n");
}

/** Short index per the llms.txt proposal: summary + curated links. */
export function llmsTxt(): string {
  const link = (l: Locale, p: string, title: string, note?: string) =>
    `- [${title}](${url(l, p)})${note ? `: ${note}` : ""}`;
  return `# Tonbab (ต้นแบบ)

> Tonbab (ต้นแบบ) is a Thai-first cloud ERP for SMEs by Codustry (Thailand) Co., Ltd. One database for purchasing, inventory, manufacturing, POS, sales channels and chat, CRM, a workshop for production, repairs and maintenance, HR and payroll, a company wiki, and Thai accounting (included in every plan). Thai and English, on web, iOS and Android. 90-day free trial (no free plan); plans from ฿9,900/year before VAT, billed yearly. Sign up at ${ENTITY.signupUrl}. Sales: ${ENTITY.email}, ${ENTITY.phoneDisplay}.

Facts are current as of ${SITE_UPDATED}. Full content in one file: ${SITE_ORIGIN}/llms-full.txt. Every page also has a Markdown version under ${SITE_ORIGIN}/md/<locale>/<path> (e.g. ${SITE_ORIGIN}/md/en/features/pos).

## Overview
${link("en", "/what-is-tonbab", "What is Tonbab?", "definition, key facts, pricing table, FAQ")}
${link("th", "/what-is-tonbab", "Tonbab คืออะไร (ภาษาไทย)")}
${link("en", "/pricing", "Pricing", `Starter ฿9,900, Standard ฿19,900, Business ฿49,900, Enterprise from ฿120,000 per year; unlimited users, every core module and full Thai tax on every plan; Business and up add control (approval rules, sales team tools, cost centres, e-GP government tenders, SSO, Quality, Compliance & Audits), billed yearly; branches coming soon (+1 on Standard at ${baht(B.perBranch)}/yr, head office + ${B.businessIncluded} included on Business, 5 included on Enterprise); 90-day free Business trial; monthly AI credits ${PLAN_FACTS.map((p) => p.aiCredits.toLocaleString("en-US")).join(" / ")}`)}
${link("en", "/customers", "Customers")}
${link("en", "/whats-new", "What's new", `product changelog; latest ${releases[0].date}: ${releases[0].summary.en}`)}

## Modules
${modulesContent.map((m) => link("en", `/modules/${m.key}`, m.name.en, m.tagline.en)).join("\n")}

## Features
${features.map((f) => link("en", `/features/${f.key}`, f.keyword.en, f.lede.en)).join("\n")}
${link("en", "/ai", "AI in Tonbab", `Tonbab AI built in (receipt scan, AI Count, chat reply suggestions, CRM voice notes and card scan, document reading), included through monthly AI credits; connect Claude, ChatGPT or Gemini CLI over MCP (${MCP_TOOL_TOTAL} tools incl. accounting and department profit and loss, marketplace payouts, stock, import costs, contracts, assets and fleet, approvals inbox, CRM pipeline, members and loyalty, the shared chat inbox, multi-company; mostly drafts and requests; some actions, such as chat replies, take effect at once)`)}
${link("en", "/connect/claude", "Connect Tonbab to Claude", "add Tonbab to Claude (Connectors Directory or custom connector), example questions per module, permissions, mostly drafts and requests, revoke any time")}
${link("en", "/developers", "API and MCP", `REST API, signed webhooks and an MCP server (${MCP_TOOL_TOTAL} tools: ${MCP_READ_TOTAL} reads, ${MCP_WRITE_TOTAL} that write drafts, requests or records, ${MCP_MIGRATION_TOTAL} for moving from a previous system; safe retries; writes include products, warehouses and drafts of quotations, invoices, bills, journal vouchers, purchase orders, goods receipts, stock transfers, delivery notes, Docs databases, inbound shipments and more) for Claude, ChatGPT, Gemini CLI and other MCP clients; one connection can cover several companies, each permission-checked`)}
${link("en", "/migration", "Data migration", "from FlowAccount, PEAK, Express, Xero, QuickBooks and others via Excel")}
${link("en", "/website-services", "Website services by Codustry", "websites and online stores built on Khao Pad with a free domain and hosting for the first year; request a quote (prices on the page)")}

## Help docs
${listDocs("en")
  .filter((d) => d.path)
  .map((d) => link("en", `/docs${d.path}`, d.title, d.description))
  .join("\n")}

## Comparisons
${link("en", "/compare", "Tonbab vs Thai and global ERPs")}
${vendorCompares.map((v) => link("en", `/compare/${v.slug}`, `${v.name} vs Tonbab`)).join("\n")}

## Optional
${link("en", "/story", "Our story")}
- [API reference](${ENTITY.apiDocsUrl})
- [Codustry](${ENTITY.publisher.url})
`;
}

/** Everything, both languages — for engines that ingest one document. */
export function llmsFullTxt(): string {
  const out: string[] = [];
  for (const l of ["en", "th"] as Locale[]) {
    const th = l === "th";
    out.push(
      `# ${th ? "Tonbab (ต้นแบบ) — ข้อมูลฉบับเต็ม (ภาษาไทย)" : "Tonbab (ต้นแบบ) — full reference (English)"}`,
      `${th ? "อัปเดต" : "Updated"} ${SITE_UPDATED} · ${SITE_ORIGIN}/${l}`,
      `## ${th ? "ข้อมูลโดยย่อ" : "Key facts"}\n\n${factsMd(l)}`,
      whatFaq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
      `## ${th ? "ราคา" : "Pricing"}\n\n${pricingMd(l)}`,
      ...modulesContent.map((m) =>
        moduleMd(m, l).replace(/^# /, "## ").replace(/\n## /g, "\n### "),
      ),
      ...features.map((f) =>
        featureMd(f, l).replace(/^# /, "## ").replace(/\n## /g, "\n### "),
      ),
      aiMd(l)
        .replace(/^# /, "## ")
        .replace(/\n### /g, "\n#### ")
        .replace(/\n## /g, "\n### "),
      connectClaudeMd(l)
        .replace(/^# /, "## ")
        .replace(/\n### /g, "\n#### ")
        .replace(/\n## /g, "\n### "),
      `## ${th ? "บริการย้ายข้อมูล" : "Data migration"}\n\n` +
        migrationFaq
          .map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`)
          .join("\n\n"),
      ...vendorCompares.map((v) => compareMd(v, l).replace(/^# /, "## ")),
      `## ${th ? "คู่มือการใช้งาน" : "Help docs"}`,
      ...listDocs(l)
        .filter((d) => d.path)
        .map((d) => {
          const full = getDoc(l, d.path.slice(1))!;
          return `### ${d.title}\n${SITE_ORIGIN}/${l}/docs${d.path}\n\n${full.body.trim().replace(/^### /gm, "##### ").replace(/^## /gm, "#### ")}`;
        }),
      "---",
    );
  }
  return out.join("\n\n") + "\n";
}

/** /md/<locale>/<path> — Markdown twin of a marketing page, or null. */
export function pageMarkdown(l: Locale, path: string): string | null {
  const p = path.replace(/^\/+|\/+$/g, "");
  if (p === "" || p === "what-is-tonbab") {
    return [
      `# ${l === "th" ? "Tonbab (ต้นแบบ) คืออะไร" : "What is Tonbab (ต้นแบบ)?"}`,
      factsMd(l),
      whatFaq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n"),
    ].join("\n\n");
  }
  if (p === "ai") return aiMd(l);
  if (p === "connect/claude") return connectClaudeMd(l);
  if (p === "pricing")
    return `# ${l === "th" ? "ราคา Tonbab" : "Tonbab pricing"}\n\n${pricingMd(l)}`;
  if (p === "migration")
    return (
      `# ${l === "th" ? "ย้ายข้อมูลมา Tonbab" : "Migrating to Tonbab"}\n\n` +
      migrationFaq.map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`).join("\n\n")
    );
  if (p === "website-services")
    return (
      `# ${l === "th" ? "บริการทำเว็บไซต์โดย Codustry" : "Website services by Codustry"}\n\n` +
      websiteServicesFaq
        .map((q) => `**${tr(q.q, l)}**\n${tr(q.a, l)}`)
        .join("\n\n")
    );
  if (p === "whats-new")
    return [
      `# ${l === "th" ? "อัปเดตล่าสุดของ Tonbab" : "What's new in Tonbab"}`,
      ...releases.map(
        (r) =>
          `## ${tr(r.title, l)} (${r.date})\n\n${tr(r.summary, l)}\n\n` +
          r.items
            .map(
              (it) =>
                `- **${tr(it.title, l)}${it.earlyAccess ? " (early access)" : ""}:** ${tr(it.body, l)}${it.href ? ` ${url(l, it.href)}` : ""}`,
            )
            .join("\n"),
      ),
    ].join("\n\n");
  if (p === "terms" || p === "privacy") {
    const lp = getLegalPage(l, p);
    return lp ? `# ${lp.title}\n\n${lp.body.trim()}` : null;
  }
  if (p === "docs" || p.startsWith("docs/")) {
    const d = getDoc(l, p.slice(5));
    return d ? `# ${d.title}\n\n${d.description}\n\n${d.body.trim()}` : null;
  }
  const [section, key] = p.split("/");
  if (section === "features" && key) {
    const f = features.find((x) => x.key === key);
    return f ? featureMd(f, l) : null;
  }
  if (section === "modules" && key) {
    const m = modulesContent.find((x) => x.key === key);
    return m ? moduleMd(m, l) : null;
  }
  if (section === "compare" && key) {
    const v = vendorCompares.find((x) => x.slug === key);
    return v ? compareMd(v, l) : null;
  }
  return null;
}
