/**
 * /features/[feature] — one indexable page per differentiator. Bilingual
 * pairs inline (same pattern as modules-data.ts).
 *
 * HONESTY RULES (CLAUDE.md): every claim here was checked against the app
 * repo (codustry/workflow) on 2026-11-17 — routes, server modules and
 * plans.ts gates. Things that are not live say so with a `status` of
 * "dev" (in development) or "soon" (coming soon). Every core module, unlimited
 * users and Thai tax are on every plan; Business and up add control features
 * (owner 2026-12-29: SSO, approval rules by amount, unlimited custom roles,
 * cost centres and budgets, sales team tools, Quality, Compliance & Audits,
 * BOI). Never position plans by headcount. Never upgrade a status without the code.
 *
 * "ai-count" was checked against the app on 2026-11-19 (PRs #1497,
 * #1499–#1501, #1506: kiosk/warehouse/count, ai-credits.ts, plans.ts
 * ai_credits). Credits are weighted (owner, 2026-11-19): 1 per photo, 2
 * when a dense pile is tiled.
 *
 * "ai-receipt-scan" was checked on 2026-11-19 against PR #1517 (live that
 * day): /api/receipt-capture, ReceiptCapture.svelte, receipt-capture.ts —
 * 1 credit, photo or PDF, Buddhist-era dates, tax-ID check digit, totals
 * check, input VAT only from a full tax invoice, vendor match, highlighted
 * unsure fields, always a draft. Used in My expenses and the new vendor bill.
 *
 * 2026-12-17 refresh (site PR feat/site-refresh-dec-2026), checked against
 * codustry/tonbab origin/main 77dc825: "sales-channels" now covers Shopee /
 * Lazada stock push rules (#2070) and buyer chat (#2047), Shopify + LINE
 * SHOPPING order import (#2131), Flash +
 * DHL booking (#2050/#2051) and payout matching (#2066/#2073). TikTok Shop has
 * no connector on main — "soon". New pages: "omnichannel-chat" (#2114, #2130,
 * #2111, #2110, #2035; chat → existing CRM record is open PR #2133 → "soon"),
 * "members-loyalty" (#2099–#2124; points/tiers are placeholders → "soon") and
 * "crm-lead-campaigns" (#2125, #2045/#2046, territories #2018–#2029).
 *
 * 2026-12-27 refresh (site PR content/late-dec-updates), checked against
 * codustry/tonbab origin/main dac987aa1: new "quality-ncr" (#2361) and
 * "compliance-audits" (#2365 C1; controlled documents = #2379, which must be
 * merged first; invite-only early access, Business+, plans.ts). "pos" gains
 * Beam Bolt+ (#2322), per-product VAT-inclusive price (#2326), gateway per
 * method + copy payment link (#2327) and Name on POS (#2328);
 * "sales-channels" gains the Khao Pad connector (#2315-#2320);
 * "omnichannel-chat" the inbox redesign (#2343), LINE pictures (#2335) and
 * LINE media (#2332); "members-loyalty" merge/invite from the list (#2350).
 * The website chat bubble (#2338/#2342) is Tonbab's own support chat, not a
 * tenant feature yet (no per-tenant widgets), so it is only in /whats-new.
 *
 * 2026-12-31 refresh (site PR docs/dec-features), checked against
 * codustry/tonbab origin/main f3833abf6: "compliance-audits" gains C3 print /
 * acknowledge (#2477), C4 evidence / audits / calendar (#2482), C6 auditor
 * link (#2485) and C7 starter set + ISO/IEC 29110 (#2483); "pos" gains the
 * sell-from warehouses rules (#2507/#2508/#2510/#2513).
 *
 * 2027-01-01 refresh (site PR docs/jan-features), checked against
 * codustry/tonbab origin/main c88aab819: "compliance-audits" gains the
 * context register / IMS / shared evidence and certificates & licences
 * (#2521), outside PDFs, auditor comments and consultant CAR counts (#2526);
 * "international-procurement" states import on every plan and export on
 * Business+ (plans.ts `export`, owner 2027-01-01).
 *
 * Each page leads with `answer` — a short, factual "what is it" paragraph
 * that search snippets and AI answer engines can quote verbatim.
 */
import type { Bi } from "./compare-data";
import type { SuiteKey } from "./suite-data";

export type FeatureVisual =
  | "pos"
  | "kiosk"
  | "landed"
  | "channels"
  | "wht"
  | "stock"
  | "mfg"
  | "payroll"
  | "egp"
  | "mobile"
  | "security"
  | "aicount"
  | "receipt"
  | "chat"
  | "members"
  | "leads"
  | "quality"
  | "compliance"
  | "line";
export type ChannelState = "live" | "dev" | "soon" | "off";

export interface FeatureContent {
  key: string;
  module: Exclude<SuiteKey, "platform">;
  /** Primary search phrase this page targets (one per page — no stuffing). */
  keyword: Bi;
  seoTitle: Bi;
  metaDescription: Bi;
  eyebrow: Bi;
  h1: Bi;
  lede: Bi;
  /** Answer-first definition, 40–70 words. */
  answer: Bi;
  visual: FeatureVisual;
  highlights: { title: Bi; body: Bi }[];
  /** Optional live/in-development matrix (sales channels). */
  statusRows?: {
    name: string | Bi;
    group: Bi;
    state: ChannelState;
    note?: Bi;
  }[];
  /** Plan / availability note, from plans.ts. */
  plan: Bi;
  /**
   * Invite-only early access. Since Accounting opened to every plan
   * (2026-11-18) only Compliance & Audits sets it (owner 2026-12-26: Business
   * and up, switched on per company). The feature page then shows an
   * "Early access" badge and a "Request access" button instead of the
   * free-trial button.
   */
  earlyAccess?: boolean;
  /**
   * The feature calls AI and spends the company's monthly AI credits — the
   * site shows the same "AI" mark the app puts on every AI feature (AI-2).
   */
  ai?: boolean;
  faq: { q: Bi; a: Bi }[];
  related: string[];
  modules: string[];
}

export const features: FeatureContent[] = [
  {
    key: "pos",
    module: "commerce",
    keyword: { th: "ระบบ POS", en: "POS system" },
    seoTitle: {
      th: "ระบบ POS หน้าร้าน ตัดสต็อกทันที รับ PromptPay | Tonbab",
      en: "POS System for Thai Shops — Live Stock, PromptPay | Tonbab",
    },
    metaDescription: {
      th: "ระบบ POS ขายหน้าร้านบนแท็บเล็ต iPad และ Sunmi รับเงินสด PromptPay และบัตร ตัดสต็อกทันที สรุปยอดปิดวัน พิมพ์ใบเสร็จ 80 มม. ทดลองใช้ฟรี 30 วัน",
      en: "Tablet POS for Thai shops: cash, PromptPay and card, stock deducted on every sale, a close-of-day report and 80 mm receipts. Runs on iPad, Android and Sunmi. 30-day free trial.",
    },
    eyebrow: { th: "Commerce · POS หน้าร้าน", en: "Commerce · Point of sale" },
    h1: {
      th: "ระบบ POS หน้าร้าน ที่ต่อกับสต็อกและบัญชีจริง",
      en: "A POS that shares one stock ledger with the rest of your business",
    },
    lede: {
      th: "ขายหน้าร้านบนแท็บเล็ตหรือเครื่อง Sunmi รับเงินได้ทุกแบบ ทุกบิลตัดสต็อกในคลังเดียวกับที่ฝ่ายจัดซื้อและโกดังใช้",
      en: "Sell from a tablet or Sunmi device, take every payment type, and every bill deducts stock from the same ledger purchasing and the warehouse use.",
    },
    answer: {
      th: "ระบบ POS ของ Tonbab คือแอปขายหน้าร้านแบบติดตั้งได้ (PWA) ที่ใช้บนแท็บเล็ต iPad Android หรือเครื่อง Sunmi รับเงินสด PromptPay และบัตร ตัดสต็อกทันทีเมื่อขาย สรุปยอดปิดวันตามช่องทางชำระ พิมพ์ใบเสร็จ และดูยอดขายรายร้านได้ในระบบ ERP เดียวกับจัดซื้อและคลังสินค้า",
      en: "Tonbab POS is an installable web app (PWA) for iPad, Android tablets and Sunmi devices. It takes cash, PromptPay and card, deducts stock at the moment of sale, gives a close-of-day report by payment type, prints receipts and reports sales per shop — inside the same ERP as purchasing and inventory.",
    },
    visual: "pos",
    highlights: [
      {
        title: { th: "รับเงินได้ทุกแบบ", en: "Every payment type" },
        body: {
          th: "เงินสดพร้อมคำนวณเงินทอน PromptPay QR และบัตร ยืนยันยอดอัตโนมัติ เลือกได้ว่าแต่ละวิธีชำระวิ่งผ่านผู้ให้บริการไหน (Beam หรือ SCB สำหรับ PromptPay)",
          en: "Cash with change calculation, PromptPay QR and card, confirmed automatically. Choose the gateway for each payment method (Beam or SCB for PromptPay).",
        },
      },
      {
        title: {
          th: "เครื่องรูดบัตร Beam Bolt+ (เบต้า)",
          en: "Beam Bolt+ card terminal (Beta)",
        },
        body: {
          th: "จับคู่เครื่อง Beam Bolt+ กับเครื่อง POS ด้วยรหัส 6 หลัก ยอดเงินเด้งไปที่เครื่องเอง ลูกค้าแตะบัตรหรือสแกน PromptPay แล้วบิลปิดเองทันที ไม่ต้องพิมพ์ยอดซ้ำ การรับบัตรผ่านเครื่องยังอยู่ในช่วงนำร่อง",
          en: "Pair a Beam Bolt+ with a register using a 6-digit code. The amount appears on the terminal, the customer taps a card or scans PromptPay, and the bill closes by itself. No retyping amounts. Card payments on the terminal are in a pilot.",
        },
      },
      {
        title: {
          th: "ราคารวมหรือไม่รวม VAT รายสินค้า",
          en: "VAT-inclusive or exclusive, per product",
        },
        body: {
          th: "ตั้งได้ทีละสินค้าว่าราคาขายรวม VAT แล้วหรือยัง ตะกร้าเดียวมีทั้งสองแบบได้ ใบกำกับภาษีและการคืนเงินคำนวณถูกทุกบรรทัด",
          en: "Set per product whether the selling price includes VAT. One cart can mix both, and tax invoices and refunds come out right on every line.",
        },
      },
      {
        title: {
          th: "ชื่อสั้นบนหน้าจอขาย",
          en: "Short names on the till",
        },
        body: {
          th: "ตั้งชื่อที่แสดงบน POS ให้สั้นอ่านง่าย ค้นได้ทั้งชื่อนี้ ชื่อสินค้า และ SKU ส่วนใบกำกับภาษียังใช้ชื่อสินค้าเต็ม",
          en: "Give products a short POS name that is easy to read and search (along with the product name and SKU). Tax invoices still show the full product name.",
        },
      },
      {
        title: {
          th: "คัดลอกลิงก์ชำระเงิน",
          en: "Copy the payment link",
        },
        body: {
          th: "หน้าจอ QR มีปุ่มคัดลอกหรือแชร์ลิงก์ชำระเงิน ส่งให้ลูกค้าทางแชทได้เมื่อสแกนหน้าร้านไม่สะดวก",
          en: "QR screens have a button to copy or share the payment link, so you can send it in a chat when scanning at the counter isn't convenient.",
        },
      },
      {
        title: { th: "ตัดสต็อกทันที", en: "Stock out on every sale" },
        body: {
          th: "ทุกบิลตัดสต็อกทันที เลือกได้ว่าแต่ละร้าน เครื่อง หรืออุปกรณ์ขายจากคลังเดียว หลายคลังตามลำดับ หรือทุกคลังภายใน ถ้าคลังแรกของไม่พอระบบแบ่งตัดหลายคลังให้ ฝ่ายจัดซื้อเห็นยอดคงเหลือจริงโดยไม่ต้องกระทบยอดสิ้นวัน",
          en: "Each bill issues stock straight away. Choose per shop, register or device whether it sells from one warehouse, several in order, or all internal warehouses; if the first is short, the sale is split across them. Purchasing sees the real balance without an end-of-day sync.",
        },
      },
      {
        title: { th: "สรุปยอดปิดวัน", en: "Close-of-day report" },
        body: {
          th: "ปิดวันแล้วเห็นยอดขายของร้านนั้นแยกตามเงินสด PromptPay และบัตร รายงานเต็มทุกช่องทางดูได้ใน Commerce",
          en: "Close the day to see that shop's sales split by cash, PromptPay and card; the full all-channel report lives in Commerce.",
        },
      },
      {
        title: { th: "ใบเสร็จและเครื่องพิมพ์", en: "Receipts and printers" },
        body: {
          th: "พิมพ์ใบเสร็จภาษาไทย 80 มม. หรือหัวพิมพ์ในเครื่อง Sunmi และส่งใบเสร็จทางอีเมลได้",
          en: "Thai 80 mm receipts on a LAN printer or a Sunmi's built-in head, plus email receipts.",
        },
      },
      {
        title: { th: "หลายร้าน หลายแบรนด์", en: "Several shops and brands" },
        body: {
          th: "แยกร้าน เครื่อง และแบรนด์ แต่ละร้านมีคลัง เมนู และรายงานของตัวเอง",
          en: "Separate shops, devices and brands, each with its own warehouse, menu and reports.",
        },
      },
      {
        title: { th: "พนักงานเข้าด้วย PIN", en: "Cashiers sign in with a PIN" },
        body: {
          th: "เครื่องเดียวใช้หลายคน ทุกบิลบันทึกว่าใครขาย ใช้โหมดคีออสก์ในแอป Android ได้",
          en: "One device, many cashiers — every bill records who sold it. Works in kiosk mode in the Android app.",
        },
      },
    ],
    plan: {
      th: "ทุกแพ็กเกจใช้ POS ได้ เครื่อง POS ไม่จำกัด ร้าน POS ที่สำนักงานใหญ่ Starter 1 ร้าน, Standard 3, Business 10, Enterprise ไม่จำกัด (สาขาที่จดทะเบียนแยกมีใน Enterprise)",
      en: "POS is in every plan with unlimited devices. POS shops at head office: Starter 1, Standard 3, Business 10, Enterprise unlimited (separately registered branches are Enterprise).",
    },
    faq: [
      {
        q: {
          th: "ระบบ POS ของ Tonbab ใช้กับอุปกรณ์อะไรได้บ้าง?",
          en: "Which devices does Tonbab POS run on?",
        },
        a: {
          th: "ใช้บนเบราว์เซอร์ของ iPad แท็บเล็ต Android และเครื่อง Sunmi ได้ ติดตั้งเป็นแอปบนหน้าจอ หรือใช้แอป Tonbab บน Android ในโหมดคีออสก์",
          en: "Any modern browser on iPad, Android tablets and Sunmi devices. Install it to the home screen, or use the Tonbab Android app in kiosk mode.",
        },
      },
      {
        q: { th: "รับ PromptPay ได้ไหม?", en: "Does it take PromptPay?" },
        a: {
          th: "ได้ แสดง PromptPay QR ที่หน้าจอ (ผ่าน Beam หรือ SCB) รับบัตรผ่าน Beam และคัดลอกลิงก์ชำระเงินส่งให้ลูกค้าได้",
          en: "Yes. A PromptPay QR shows on screen (through Beam or SCB), cards go through Beam, and you can copy the payment link to send to the customer.",
        },
      },
      {
        q: {
          th: "ใช้กับเครื่องรูดบัตรได้ไหม?",
          en: "Does it work with a card terminal?",
        },
        a: {
          th: "ได้ ใช้กับเครื่อง Beam Bolt+ (หรือแอป Beam Bolt บนมือถือ Android) จับคู่กับเครื่อง POS ได้เครื่องละหนึ่งเครื่อง ยอดเงินส่งไปที่เครื่องรูดเอง และบิลปิดอัตโนมัติเมื่อลูกค้าจ่ายสำเร็จ ต้องมีบัญชี Beam ของร้านเอง ฟีเจอร์นี้ยังเป็นเบต้า การรับบัตรผ่านเครื่องยังอยู่ในช่วงนำร่อง",
          en: "Yes, with a Beam Bolt+ (or the Beam Bolt app on an Android phone), one per register. The amount is sent to the terminal and the bill closes automatically once the customer pays. You need your shop's own Beam account. This is in beta: card payments on the terminal are in a pilot.",
        },
      },
      {
        q: {
          th: "ต้องจ่ายค่า POS เพิ่มไหม?",
          en: "Do I pay extra for the POS?",
        },
        a: {
          th: "ไม่ต้อง POS รวมอยู่ในทุกแพ็กเกจ แพ็กเกจ Starter ใช้ได้ 1 ร้าน POS และไม่จำกัดจำนวนเครื่อง ต้องการร้านเพิ่มค่อยขยับไปแพ็กเกจที่ใหญ่ขึ้น",
          en: "No. POS is included in every plan; Starter covers 1 POS shop with unlimited devices. Move to a bigger plan when you need more shops.",
        },
      },
    ],
    related: ["kiosk", "sales-channels", "inventory"],
    modules: ["commerce", "operation"],
  },
  {
    key: "kiosk",
    module: "operation",
    keyword: {
      th: "ระบบหน้างาน คีออสก์ แพ็กสินค้า",
      en: "shop-floor kiosk apps",
    },
    seoTitle: {
      th: "แอปหน้างาน: สถานีแพ็กสินค้า สถานีผลิต POS เข้าด้วย PIN | Tonbab",
      en: "Shop-Floor Kiosk Apps: Pack Station, Production, POS | Tonbab",
    },
    metaDescription: {
      th: "แอปคีออสก์สำหรับหน้างาน: สแกนแพ็กตามใบส่งของและพิมพ์ใบปะหน้าภาษาไทย เบิกวัตถุดิบและบันทึกผลผลิตตามใบสั่งผลิต POS หน้าร้าน พนักงานเข้าด้วย PIN บนเครื่องเดียว",
      en: "Floor kiosk apps: scan-to-pack with Thai labels, issue materials and record output on work orders, and a POS counter — operators sign in with a PIN.",
    },
    eyebrow: { th: "แอปคีออสก์ · หน้างาน", en: "Kiosk apps · On the floor" },
    h1: {
      th: "แอปหน้างาน หนึ่งเครื่อง หลายคน เข้าด้วย PIN",
      en: "Floor apps: one device, many operators, a PIN each",
    },
    lede: {
      th: "วางแท็บเล็ตไว้ที่โต๊ะแพ็ก ไลน์ผลิต หรือหน้าร้าน ทุกอย่างที่พนักงานทำลงในข้อมูลชุดเดียวกับที่ออฟฟิศเห็น",
      en: "Put a tablet at the packing bench, the line or the counter — everything operators do lands in the records the office sees.",
    },
    answer: {
      th: "แอปคีออสก์ของ Tonbab คือแอปเล็กสำหรับหน้างานที่ใช้เครื่องเดียวร่วมกันหลายคน พนักงานเข้าด้วย PIN ของตัวเอง ระบบจำว่าเครื่องเป็นสถานีอะไร มีสามสถานี: แพ็กสินค้า (สแกนบาร์โค้ดตามใบส่งของและพิมพ์ใบปะหน้า) ผลิต (เบิกวัตถุดิบและบันทึกผลผลิต) และ POS หน้าร้าน",
      en: "Tonbab kiosk apps are small floor apps on a shared device: each operator signs in with their own PIN and the device remembers which station it is. There are three stations — pack (scan barcodes against a delivery note and print the label), production (issue materials and record output) and the POS counter.",
    },
    visual: "kiosk",
    highlights: [
      {
        title: {
          th: "สถานีแพ็ก สแกน-แพ็ก-พิมพ์",
          en: "Pack station: scan, pack, print",
        },
        body: {
          th: "เปิดใบส่งของ สแกนสินค้าทีละชิ้น ระบบกันแพ็กเกินจำนวน แล้วพิมพ์ใบปะหน้าภาษาไทยบนเครื่อง Sunmi",
          en: "Open a delivery note, scan each item — over-packing is blocked — then print a Thai label on a Sunmi device.",
        },
      },
      {
        title: {
          th: "นับด้วย AI ในสถานีแพ็ก",
          en: "AI Count in the pack station",
        },
        body: {
          th: "ถ่ายรูปกองของ AI จุดบนทุกชิ้นที่เห็น พนักงานตรวจและแก้ แล้วเก็บผลพร้อมรูปหลักฐาน ใช้ 1–2 เครดิต AI ต่อรูป",
          en: "Photograph a pile and AI dots every item it sees; staff check, correct and save it with a proof photo. 1–2 AI credits per photo.",
        },
      },
      {
        title: { th: "สถานีผลิต", en: "Production station" },
        body: {
          th: "พนักงานไลน์ผลิตเบิกวัตถุดิบตามใบสั่งผลิต บันทึกผลผลิตและของเสีย โดยไม่ต้องเข้าระบบหลังบ้าน",
          en: "Line operators issue materials to a work order and record output and scrap — no back-office login needed.",
        },
      },
      {
        title: { th: "POS หน้าร้าน", en: "POS counter" },
        body: {
          th: "หน้าจอขายเต็มจอ เปิดค้างบนแท็บเล็ตหน้าร้าน แคชเชียร์สลับกันด้วย PIN",
          en: "A full-screen register that stays open on the counter tablet; cashiers switch with a PIN.",
        },
      },

      {
        title: { th: "รู้ว่าใครทำ", en: "Every action has a name" },
        body: {
          th: "ทุกการแพ็ก เบิก และขาย บันทึกชื่อพนักงานที่เข้าด้วย PIN ตรวจย้อนได้",
          en: "Every pack, issue and sale records the operator who signed in with the PIN.",
        },
      },
      {
        title: {
          th: "ผูกเครื่องเป็นสถานี หรือใช้แอป Android",
          en: "Pair a device, or use the Android app",
        },
        body: {
          th: "ผู้ดูแลจับคู่เครื่องกับสถานีครั้งเดียว เครื่องเปิดแอปที่ถูกต้องเองทุกครั้ง แอป Tonbab บน Android ก็สลับเป็นโหมดคีออสก์ได้",
          en: "An admin pairs the device once and it opens the right station by itself. The Tonbab app for Android also switches into kiosk mode.",
        },
      },
    ],
    plan: {
      th: "สถานีแพ็ก POS และสถานีผลิตใช้ได้ทุกแพ็กเกจ",
      en: "Pack, POS and production stations are in every plan.",
    },
    faq: [
      {
        q: {
          th: "ต้องซื้ออุปกรณ์พิเศษไหม?",
          en: "Do I need special hardware?",
        },
        a: {
          th: "ไม่ต้อง แท็บเล็ตทั่วไปใช้ได้ ถ้าต้องการพิมพ์ใบปะหน้าในตัว แนะนำเครื่อง Sunmi ที่มีหัวพิมพ์",
          en: "No — any tablet works. For built-in label printing, a Sunmi device with a print head is recommended.",
        },
      },
      {
        q: {
          th: "พนักงานต้องมีบัญชีผู้ใช้ของตัวเองไหม?",
          en: "Does every operator need a user account?",
        },
        a: {
          th: "ไม่ต้องเป็นผู้ใช้เต็มรูปแบบ ผู้ดูแลสร้างผู้ปฏิบัติงานพร้อม PIN ให้ใช้เฉพาะหน้าคีออสก์",
          en: "No. Admins create operators with a PIN that only opens the kiosk station.",
        },
      },
    ],
    related: ["ai-count", "pos", "manufacturing"],
    modules: ["operation", "commerce"],
  },
  {
    key: "ai-count",
    module: "operation",
    ai: true,
    keyword: { th: "นับของด้วย AI จากรูปถ่าย", en: "AI photo counting" },
    seoTitle: {
      th: "นับของด้วย AI จากรูปถ่ายเดียว ในแอปคลังสินค้า | Tonbab",
      en: "AI Count: Count Stock from One Photo | Tonbab",
    },
    metaDescription: {
      th: "นับด้วย AI (AI Count) ในสถานีแพ็กของ Tonbab: ถ่ายรูปกองของ AI จุดบนทุกชิ้นที่เห็น พนักงานแตะแก้ แล้วเก็บผลพร้อมรูปหลักฐาน 1–2 เครดิต AI ต่อรูป ประมวลผลด้วย Tonbab AI ทุกแพ็กเกจ",
      en: "AI Count in Tonbab's pack station: photograph a pile, AI puts a dot on every item it sees, staff tap to correct, and the count is saved with a proof photo. 1–2 AI credits per photo, processed by Tonbab AI. Every plan.",
    },
    eyebrow: { th: "Operation · นับด้วย AI", en: "Operation · AI Count" },
    h1: {
      th: "ถ่ายรูปเดียว นับของได้ทั้งกอง",
      en: "Count a whole pile from one photo",
    },
    lede: {
      th: "ท่อ เหล็กเส้น กล่อง ขวด หรือน็อตที่กองรวมกัน — AI ช่วยนับจากรูป แล้วพนักงานตรวจและแก้ก่อนเก็บผล",
      en: "Pipes, steel bars, boxes, bottles or screws in a pile — AI counts them from a photo, and staff check and correct before saving.",
    },
    answer: {
      th: "นับด้วย AI (AI Count) คือตัวช่วยนับในสถานีแพ็กของ Tonbab ถ่ายรูปของที่ต้องการนับ แล้ว AI จะจุดบนแต่ละชิ้นที่เห็น จะให้ AI ดูเองว่าควรนับอะไร หรือเลือกและพิมพ์ชนิดของเองก็ได้ พนักงานแตะเพื่อลบหรือเพิ่มจุด แล้วเก็บจำนวนพร้อมรูปหลักฐานไว้ในประวัติ แต่ละรูปใช้ 1–2 เครดิต AI ไม่ว่าจะนับได้กี่ชิ้น",
      en: "AI Count is a counting helper in Tonbab's pack station. Take a photo of what you need to count and AI puts a dot on each item it sees — let it decide what to count, or pick or type the item yourself. Staff tap to remove or add dots, then save the count with a proof photo to the history. Each photo uses 1–2 AI credits however many items it finds.",
    },
    visual: "aicount",
    highlights: [
      {
        title: {
          th: "AI ดูเองว่าจะนับอะไร",
          en: "Auto: AI decides what to count",
        },
        body: {
          th: "โหมดอัตโนมัติให้ AI ดูรูปและระบุของที่ซ้ำกันก่อนนับ หรือเลือก ท่อ กล่อง ขวด กระป๋อง หรือพิมพ์ชนิดของเอง ถ้า AI บอกไม่ได้ว่าจะนับอะไร ระบบคืนเครดิตและให้เลือกเอง",
          en: "In Auto mode AI names the repeated item, then counts it. Or pick pipes, boxes, bottles, cans — or type the item. If AI can't tell what to count, the credit is refunded and it asks you to pick.",
        },
      },
      {
        title: {
          th: "กองแน่น แบ่งนับเป็นส่วน",
          en: "Dense piles counted in sections",
        },
        body: {
          th: "รูปที่ของแน่นมากถูกแบ่งเป็น 9 ส่วนที่ซ้อนทับกันเพื่อนับ รูปแบบนี้ใช้ 2 เครดิต รูปทั่วไปใช้ 1 เครดิต",
          en: "A very dense photo is split into 9 overlapping sections for counting; that photo uses 2 credits, a normal photo uses 1.",
        },
      },
      {
        title: { th: "แตะแก้ ซูม ย้อนกลับ", en: "Tap to correct, zoom, undo" },
        body: {
          th: "แตะจุดเพื่อลบ แตะที่ว่างเพื่อเพิ่ม ซูมดูใกล้ ๆ และย้อนกลับได้ จำนวนที่เก็บคือจำนวนที่คนตรวจแล้ว",
          en: "Tap a dot to remove it, tap empty space to add one, zoom in and undo. What's saved is the count a person checked.",
        },
      },
      {
        title: { th: "รูปหลักฐานพร้อมจุด", en: "Proof photo with the dots" },
        body: {
          th: "ทุกการนับที่เก็บไว้มีรูปพร้อมจุดที่แก้แล้ว เปิดดูย้อนหลังได้จากประวัติ หรือแชร์รูปหลักฐานต่อ",
          en: "Every saved count keeps its photo with the corrected dots — open it later from the history, or share the proof photo.",
        },
      },
      {
        title: { th: "ไม่ปรับสต็อกเอง", en: "Never changes stock by itself" },
        body: {
          th: "เป็นตัวช่วยนับเท่านั้น จำนวนที่เก็บอยู่ในประวัติของการนับ ยอดสต็อกยังเปลี่ยนผ่านเอกสารสต็อกตามปกติ",
          en: "It's a counting helper: saved counts go to its own history, and stock still changes only through stock documents.",
        },
      },
      {
        title: {
          th: "1–2 เครดิตต่อรูป ด้วย Tonbab AI",
          en: "1–2 credits per photo, with Tonbab AI",
        },
        body: {
          th: "ใช้เครดิต AI รายเดือนของแพ็กเกจ 1–2 เครดิตต่อรูป ไม่ว่าจะนับได้กี่ชิ้น นับไม่สำเร็จคืนเครดิตให้ รูปประมวลผลด้วย Tonbab AI",
          en: "Each photo takes 1–2 credits from your plan's monthly AI credits however many items it counts, and a failed count gives them back. Photos are processed by Tonbab AI.",
        },
      },
    ],
    plan: {
      th: "ทุกแพ็กเกจใช้เครดิต AI รายเดือน: Starter 200, Standard 500, Business 2,000 และ Enterprise 5,000 (เพิ่มได้ตามตกลง)",
      en: "Every plan uses the monthly AI credits: Starter 200, Standard 500, Business 2,000, and Enterprise 5,000 (more as agreed).",
    },
    faq: [
      {
        q: { th: "นับแม่นแค่ไหน?", en: "How accurate is it?" },
        a: {
          th: "ขึ้นกับรูป ของที่เห็นชัด ไม่ซ้อนกัน แสงสม่ำเสมอ และถ่ายจากด้านบนตรง ๆ จะนับได้ดีที่สุด เราไม่อ้างตัวเลขความแม่นยำ เพราะ AI Count ออกแบบให้คนตรวจทุกครั้ง เห็นทุกจุดบนรูปและแก้ได้ก่อนเก็บ กองที่แน่นมากให้ซูมตรวจ หรือแบ่งถ่ายหลายรูป",
          en: "It depends on the photo: items that are clearly visible, not overlapping, in even light and shot from straight above count best. We don't quote an accuracy figure — AI Count is built for a person to check every count, with every dot visible and editable before saving. For very dense piles, zoom in and check, or split the pile into several photos.",
        },
      },
      {
        q: {
          th: "นับหนึ่งรูปใช้กี่เครดิต?",
          en: "How many credits does a photo use?",
        },
        a: {
          th: "รูปทั่วไปใช้ 1 เครดิต กองที่แน่นจนต้องแบ่งนับเป็นส่วนใช้ 2 เครดิต ไม่ว่าจะนับได้กี่ชิ้น งาน AI ส่วนใหญ่ใช้ 1 เครดิต งานที่หนักกว่าใช้มากกว่านั้น ถ่ายรูปใหม่นับเป็นการนับใหม่ ถ้านับไม่สำเร็จระบบคืนเครดิตให้ เครดิตเริ่มนับใหม่ทุกเดือนตามเวลาประเทศไทย ดูยอดที่ใช้ได้ในหน้าค่าบริการ",
          en: "A normal photo uses 1 credit; a dense pile that has to be counted in sections uses 2 — however many items it finds. Most AI actions use 1 credit and heavier ones use more. A new photo is a new count. If a count fails, the credits are given back. Credits reset every month on Bangkok time, and usage shows on the Billing page.",
        },
      },
      {
        q: { th: "ใช้บนเครื่องอะไร?", en: "Which device do I need?" },
        a: {
          th: "แท็บเล็ตหรือมือถือที่มีกล้องและเปิดสถานีแพ็กของ Tonbab อยู่ AI Count เป็นแท็บหนึ่งในแอปนั้น พนักงานเข้าด้วย PIN",
          en: "A tablet or phone with a camera running Tonbab's pack station. AI Count is a tab in that app, and staff sign in with their PIN.",
        },
      },
    ],
    related: ["kiosk", "inventory", "mobile"],
    modules: ["operation"],
  },
  {
    key: "ai-receipt-scan",
    module: "accounting",
    ai: true,
    keyword: { th: "สแกนใบเสร็จด้วย AI", en: "AI receipt scanning" },
    seoTitle: {
      th: "สแกนใบเสร็จ ใบกำกับภาษีด้วย AI เข้าเบิกค่าใช้จ่ายและบิลซื้อ | Tonbab",
      en: "AI Receipt & Tax-Invoice Scan for Expenses and Bills | Tonbab",
    },
    metaDescription: {
      th: "ถ่ายรูปใบเสร็จหรือใบกำกับภาษี AI กรอกผู้ขาย เลขผู้เสียภาษี วันที่ VAT และยอดรวม ตรวจเลขผู้เสียภาษีและยอดให้ ไฮไลต์ช่องที่ไม่แน่ใจ แล้วเก็บเป็นฉบับร่าง 1 เครดิต AI ต่อใบ ทุกแพ็กเกจ",
      en: "Photograph a receipt or tax invoice: AI fills in the vendor, tax ID, date, VAT and total, checks the tax ID and totals, highlights what it isn't sure of and saves a draft. 1 AI credit per document, every plan.",
    },
    eyebrow: {
      th: "บัญชี · People · สแกนใบเสร็จด้วย AI",
      en: "Accounting · People · AI receipt scan",
    },
    h1: {
      th: "ถ่ายรูปใบเสร็จ ได้ฉบับร่างพร้อมตรวจ",
      en: "Photograph a receipt, get a draft ready to check",
    },
    lede: {
      th: "เลิกพิมพ์ใบเสร็จทีละช่อง — AI กรอกให้ Tonbab ตรวจเลขภาษีและยอดรวม แล้วคุณแค่ดูช่องที่ไฮไลต์ก่อนส่ง",
      en: "Stop retyping receipts field by field: AI fills them in, Tonbab checks the tax ID and totals, and you only look at the highlighted fields before submitting.",
    },
    answer: {
      th: "สแกนใบเสร็จด้วย AI ของ Tonbab อ่านรูปถ่ายหรือ PDF ของใบเสร็จ บิลเงินสด หรือใบกำกับภาษี แล้วกรอกผู้ขาย เลขผู้เสียภาษี สาขา เลขที่เอกสาร วันที่ ยอดก่อน VAT, VAT และยอดรวมลงในรายการเบิกค่าใช้จ่ายหรือบิลซื้อ ระบบตรวจเลขผู้เสียภาษีและยอดรวมเอง ไฮไลต์ช่องที่ไม่แน่ใจ และเก็บเป็นฉบับร่างให้คนตรวจก่อนส่งเสมอ ใช้ 1 เครดิต AI ต่อใบ",
      en: "Tonbab's AI receipt scan reads a photo or PDF of a receipt, cash bill or tax invoice and fills the vendor, tax ID, branch, document number, date, subtotal, VAT and total into an expense line or a vendor bill. It checks the tax ID and totals itself, highlights fields it isn't sure of, and always leaves a draft for a person to check and submit. Each document uses 1 AI credit.",
    },
    visual: "receipt",
    highlights: [
      {
        title: { th: "รูปถ่ายหรือ PDF", en: "Photo or PDF" },
        body: {
          th: "ถ่ายจากมือถือหรืออัปโหลดไฟล์ รูปถูกแนบไว้กับรายการเบิกหรือบิลซื้อให้อัตโนมัติ เปิดดูต้นฉบับได้ภายหลัง",
          en: "Snap it on a phone or upload the file. The image is attached to the expense line or bill automatically, so the original is always one tap away.",
        },
      },
      {
        title: { th: "เข้าใจเอกสารไทย", en: "Reads Thai documents" },
        body: {
          th: "อ่านวันที่แบบ พ.ศ. และชื่อเดือนภาษาไทย ตรวจเลขผู้เสียภาษี 13 หลักด้วยหลักตรวจสอบ และเช็กว่ายอดก่อน VAT บวก VAT เท่ากับยอดรวม",
          en: "Understands Buddhist-era dates and Thai month names, validates the 13-digit tax ID's check digit, and checks that subtotal plus VAT equals the total.",
        },
      },
      {
        title: {
          th: "ภาษีซื้อจากใบกำกับเต็มรูปเท่านั้น",
          en: "Input VAT only from a full tax invoice",
        },
        body: {
          th: "ขอคืนภาษีซื้อได้เฉพาะใบกำกับภาษีเต็มรูปที่เลขผู้เสียภาษีถูกต้อง บิลเงินสด ใบเสร็จทั่วไป และใบกำกับภาษีอย่างย่อจะไม่ถูกนับเป็นภาษีซื้อ",
          en: "Input VAT is only claimable from a full tax invoice with a valid seller tax ID — never from a cash bill, a plain receipt or an abbreviated tax invoice.",
        },
      },
      {
        title: {
          th: "จับคู่ผู้ขายที่มีอยู่",
          en: "Matches vendors you already have",
        },
        body: {
          th: "หาผู้ขายในระบบจากเลขผู้เสียภาษีก่อน แล้วจึงจากชื่อ จะได้ไม่มีผู้ขายรายเดียวกันซ้ำสองรายการ",
          en: "Finds the vendor on file by tax ID first, then by name, so the same supplier isn't entered twice.",
        },
      },
      {
        title: { th: "ไฮไลต์ช่องที่ต้องตรวจ", en: "Highlights what to check" },
        body: {
          th: "ช่องที่ AI ไม่มั่นใจ หรือไม่ผ่านการตรวจ จะไฮไลต์ไว้ ช่องอื่นกรอกเงียบ ๆ คุณจึงดูเฉพาะจุดที่ควรดู",
          en: "Fields the AI isn't confident about, or that fail a check, are highlighted; the rest fill in quietly, so you only look where it matters.",
        },
      },
      {
        title: {
          th: "ฉบับร่างเสมอ · 1 เครดิตต่อใบ",
          en: "Always a draft · 1 credit per document",
        },
        body: {
          th: "ไม่มีอะไรถูกส่งหรือลงบัญชีเอง คนยังเป็นผู้กดส่งและอนุมัติ ใช้เครดิต AI รายเดือน 1 เครดิตต่อใบ อ่านไม่ออกคืนเครดิตให้ ประมวลผลด้วย Tonbab AI",
          en: "Nothing is submitted or posted on its own — a person still submits and approves. Uses 1 monthly AI credit per document, refunded if it can't be read. Processed by Tonbab AI.",
        },
      },
    ],
    plan: {
      th: "ทุกแพ็กเกจใช้เครดิต AI รายเดือน (Starter 200, Standard 500, Business 2,000, Enterprise 5,000 เพิ่มได้ตามตกลง) ใช้ได้ในหน้าเบิกค่าใช้จ่ายของฉัน (คนที่มีสิทธิ์เบิก) และหน้าบันทึกบิลซื้อ (คนที่มีสิทธิ์ลงบัญชี)",
      en: "Every plan uses the monthly AI credits (Starter 200, Standard 500, Business 2,000, Enterprise 5,000, more as agreed). Available in My expenses for anyone allowed to claim, and on the new vendor bill for people allowed to post.",
    },
    faq: [
      {
        q: {
          th: "อ่านเอกสารแบบไหนได้บ้าง?",
          en: "Which documents can it read?",
        },
        a: {
          th: "ใบกำกับภาษีเต็มรูป ใบกำกับภาษีอย่างย่อ บิลเงินสด ใบเสร็จ และใบแจ้งหนี้ เป็นรูป JPEG, PNG, WebP หรือ PDF ขนาดไม่เกิน 8 MB",
          en: "Full and abbreviated tax invoices, cash bills, receipts and invoices — as a JPEG, PNG or WebP photo or a PDF, up to 8 MB.",
        },
      },
      {
        q: { th: "อ่านแม่นแค่ไหน?", en: "How accurate is it?" },
        a: {
          th: "เราไม่อ้างตัวเลขความแม่นยำ รูปที่ชัด แสงพอ และเห็นทั้งใบจะอ่านได้ดีที่สุด ระบบตรวจเลขผู้เสียภาษีและยอดรวมให้ และไฮไลต์ช่องที่ไม่แน่ใจ ทุกครั้งยังเป็นฉบับร่างที่คนตรวจก่อนส่ง",
          en: "We don't quote an accuracy figure. Sharp, well-lit photos of the whole document read best. Tonbab checks the tax ID and totals and highlights what it isn't sure of, and every capture stays a draft a person checks before submitting.",
        },
      },
      {
        q: { th: "ใครใช้ได้บ้าง?", en: "Who can use it?" },
        a: {
          th: "พนักงานที่มีสิทธิ์เบิกค่าใช้จ่ายใช้ได้ในหน้าเบิกค่าใช้จ่ายของฉัน และฝ่ายบัญชีที่มีสิทธิ์ลงบัญชีใช้ได้ตอนบันทึกบิลซื้อ ปุ่มสแกนแสดงเฉพาะคนที่มีสิทธิ์นั้น",
          en: "Employees allowed to claim expenses use it in My expenses, and accounting staff allowed to post use it when recording a vendor bill. The scan button only shows for people with that permission.",
        },
      },
    ],
    related: ["ai-count", "thai-tax", "payroll"],
    modules: ["accounting", "people"],
  },
  {
    key: "inventory",
    module: "operation",
    keyword: { th: "โปรแกรมสต็อกสินค้า", en: "inventory management software" },
    seoTitle: {
      th: "โปรแกรมสต็อกสินค้าออนไลน์ หลายคลัง ล็อต ซีเรียล | Tonbab",
      en: "Inventory Management Software — Multi-Warehouse, Lots | Tonbab",
    },
    metaDescription: {
      th: "โปรแกรมสต็อกสินค้าออนไลน์: หลายคลัง โอนย้าย ปรับยอด ล็อตและซีเรียล หน่วยนับแปลงได้ ต้นทุนเฉลี่ยหรือ FIFO ตามล็อต ทุกการรับ-จ่ายผูกกับเอกสาร ตรวจสอบย้อนได้",
      en: "Cloud inventory software: multiple warehouses, transfers, adjustments, lots and serials, unit conversion, average or FIFO-by-lot costing — every movement tied to its source document.",
    },
    eyebrow: { th: "Operation · คลังสินค้า", en: "Operation · Inventory" },
    h1: {
      th: "โปรแกรมสต็อกสินค้า ที่ทุกการเคลื่อนไหวมีเอกสารรองรับ",
      en: "Inventory where every movement has a document behind it",
    },
    lede: {
      th: "รับของ เบิก ผลิต ขาย และส่ง — ทุกการเคลื่อนไหวของสต็อกเกิดจากเอกสารจริง ยอดคงเหลือจึงตรงกับต้นทุน",
      en: "Receiving, issuing, production, sales and delivery — every stock movement comes from a real document, so balances and cost agree.",
    },
    answer: {
      th: "ระบบสต็อกของ Tonbab บันทึกทุกการเคลื่อนไหวของสินค้าจากเอกสารต้นทาง เช่น ใบรับสินค้า ใบสั่งผลิต ใบส่งของ และบิล POS รองรับหลายคลัง การโอนย้าย การปรับยอด ล็อตและซีเรียล การแปลงหน่วยนับ และคิดต้นทุนแบบถัวเฉลี่ยถ่วงน้ำหนักหรือ FIFO ตามล็อต",
      en: "Tonbab inventory records every stock movement from its source document — goods receipt, work order, delivery note or POS bill. It supports multiple warehouses, transfers, adjustments, lots and serials, unit-of-measure conversion, and weighted-average or FIFO-by-lot costing.",
    },
    visual: "stock",
    highlights: [
      {
        title: {
          th: "หลายคลัง ในและนอก",
          en: "Internal and external warehouses",
        },
        body: {
          th: "แยกคลังของบริษัทกับคลังที่ผู้รับจ้างผลิตหรือลูกค้าถือไว้ โอนย้ายได้ทุกแบบ",
          en: "Separate your own warehouses from stock held at subcontractors or customers, and transfer between any of them.",
        },
      },
      {
        title: { th: "ล็อตและซีเรียล", en: "Lots and serials" },
        body: {
          th: "ผูกล็อตอัตโนมัติเมื่อรับและจ่าย สืบย้อนสินค้าที่ส่งออกไปถึงวัตถุดิบต้นทาง",
          en: "Lots bind automatically on receipt and issue; trace any shipped item back to its inputs.",
        },
      },
      {
        title: { th: "หน่วยนับแปลงได้", en: "Unit conversion" },
        body: {
          th: "ซื้อเป็นกิโลกรัม ผลิตเป็นมิลลิลิตร ขายเป็นชิ้น ระบบแปลงหน่วยและเตือนเมื่อกรอกผิดหน่วย",
          en: "Buy in kilograms, produce in millilitres, sell in pieces — conversions are applied and wrong-unit entries are flagged.",
        },
      },
      {
        title: { th: "ต้นทุนที่ถูกต้อง", en: "Correct cost" },
        body: {
          th: "ต้นทุนเฉลี่ยถ่วงน้ำหนักหรือ FIFO ตามล็อต ค่านำเข้าจริงเข้าต้นทุนสต็อกที่ใบรับสินค้า",
          en: "Weighted-average or FIFO by lot; actual import costs land in stock value at goods receipt.",
        },
      },
      {
        title: { th: "จองสต็อกให้ออเดอร์", en: "Reserved for orders" },
        body: {
          th: "ออเดอร์ที่ยืนยันแล้วจองสต็อกไว้ เห็นยอดพร้อมขายจริง ไม่ขายของที่สัญญาไว้แล้ว",
          en: "Confirmed orders reserve stock, so available-to-sell is real and promised goods aren't sold twice.",
        },
      },
      {
        title: { th: "ส่งออกและตรวจสอบ", en: "Export and audit" },
        body: {
          th: "ดูประวัติการเคลื่อนไหวทุกรายการ ส่งออก Excel ได้ ทุกบรรทัดลิงก์กลับเอกสารต้นทาง",
          en: "A full movement ledger, Excel export, and every line links back to its source document.",
        },
      },
    ],
    plan: {
      th: "ทุกแพ็กเกจ รวมถึงล็อตและซีเรียล จำนวนคลังและสินค้าเพิ่มตามแพ็กเกจ (Starter 2 คลัง 500 สินค้า)",
      en: "Every plan, lots and serials included; warehouses and products grow with the plan (Starter: 2 warehouses, 500 products).",
    },
    faq: [
      {
        q: {
          th: "นำเข้ารายการสินค้าและยอดยกมาจาก Excel ได้ไหม?",
          en: "Can I import products and opening balances from Excel?",
        },
        a: {
          th: "ได้ นำเข้าสินค้าและยอดยกมาพร้อมต้นทุนจาก Excel หรือให้ทีมเราช่วยย้ายข้อมูล",
          en: "Yes — import products and opening balances with cost from Excel, or let our team migrate them.",
        },
      },
      {
        q: {
          th: "ใช้คิดต้นทุนแบบไหน?",
          en: "Which costing methods are supported?",
        },
        a: {
          th: "ถัวเฉลี่ยถ่วงน้ำหนัก หรือ FIFO ตามล็อตสำหรับบริษัทที่ต้องการ",
          en: "Weighted average, or FIFO by lot for companies that need it.",
        },
      },
    ],
    related: ["international-procurement", "manufacturing", "kiosk"],
    modules: ["operation"],
  },
  {
    key: "international-procurement",
    module: "operation",
    keyword: { th: "ระบบจัดซื้อ", en: "procurement software" },
    seoTitle: {
      th: "ระบบจัดซื้อและนำเข้า เทียบราคา RFQ ด้วยต้นทุนถึงคลัง | Tonbab",
      en: "Procurement Software with Landed-Cost RFQ Comparison | Tonbab",
    },
    metaDescription: {
      th: "ระบบจัดซื้อ: ใบขอซื้อ อนุมัติหลายขั้น เทียบราคาผู้ขายในประเทศและต่างประเทศด้วยต้นทุนถึงคลัง (FX ค่าขนส่ง อากร) ผู้ขายแต่ละรายใช้สกุลเงินของตัวเอง รองรับสั่งของจีน CNY",
      en: "Procurement software: purchase requests, multi-step approval, and RFQ comparison that ranks domestic and overseas quotes by landed cost (FX, freight, duty), with per-vendor currency.",
    },
    eyebrow: {
      th: "จุดเด่น · จัดซื้อต่างประเทศ",
      en: "Differentiator · International procurement",
    },
    h1: {
      th: "ระบบจัดซื้อที่เทียบผู้ขายทั่วโลก ด้วยต้นทุนถึงคลัง",
      en: "Procurement that compares vendors worldwide by landed cost",
    },
    lede: {
      th: "ราคาต่อหน่วยที่ถูกที่สุดไม่ใช่ข้อเสนอที่ดีที่สุดเสมอไป Tonbab รวมอัตราแลกเปลี่ยน ค่าขนส่ง อากร และพิธีการ แล้วจัดอันดับให้",
      en: "The cheapest unit price isn't always the best deal. Tonbab adds FX, freight, duty and clearance, then ranks the quotes for you.",
    },
    answer: {
      th: "ระบบจัดซื้อของ Tonbab เริ่มจากใบขอซื้อ ผ่านสายอนุมัติ ไปสู่การเปรียบเทียบราคา (RFQ) ถ้ามีใบเสนอราคาเป็นสกุลต่างประเทศ ระบบสลับเป็นโหมดระหว่างประเทศ คำนวณต้นทุนถึงคลังเป็นบาทจากราคา อัตราแลกเปลี่ยน ค่าขนส่ง อากร และพิธีการ แล้วจัดอันดับ ผู้ขายไทยยังแสดงเป็นบาทล้วน",
      en: "Tonbab procurement runs from purchase request through approval to an RFQ comparison. When a quote is in a foreign currency, the comparison switches to international mode and ranks quotes by landed cost in THB — price, exchange rate, freight, duty and clearance. Thai vendors stay in plain baht.",
    },
    visual: "landed",
    highlights: [
      {
        title: {
          th: "ใบขอซื้อและอนุมัติหลายขั้น",
          en: "Requests and multi-step approval",
        },
        body: {
          th: "ใครต้องการของก็เปิดใบขอซื้อได้ แก้หลังอนุมัติต้องอนุมัติใหม่ ไม่มีรายการแอบแก้",
          en: "Anyone can raise a request; edits after approval trigger re-approval, so nothing slips through changed.",
        },
      },
      {
        title: { th: "สองโหมดอัตโนมัติ", en: "Two modes, chosen for you" },
        body: {
          th: "โหมดในประเทศเทียบบาทตรง ๆ โหมดระหว่างประเทศจัดอันดับตามต้นทุนถึงคลัง ระบบเลือกจากสกุลเงินของผู้ขาย",
          en: "Domestic mode compares plain THB; international mode ranks by landed cost. The vendor currencies decide.",
        },
      },
      {
        title: { th: "สกุลเงินรายผู้ขาย", en: "Currency per vendor" },
        body: {
          th: "USD CNY EUR และสกุลอื่น ผู้ขายแต่ละรายใช้สกุลของตัวเอง ไม่ต้องแปลงเองในสเปรดชีต",
          en: "USD, CNY, EUR and more — each vendor quotes in its own currency, with no spreadsheet conversions.",
        },
      },
      {
        title: {
          th: "ยืนยันผู้ชนะ แล้วลงต้นทุนจริง",
          en: "Award, then post real cost",
        },
        body: {
          th: "เลือกผู้ชนะรายบรรทัด ออกใบสั่งซื้อแยกตามผู้ขาย ค่านำเข้าจริงลงที่ใบรับสินค้าและเข้าต้นทุนสต็อก",
          en: "Award per line, raise vendor-grouped POs, and post actual import costs at goods receipt into stock value.",
        },
      },
      {
        title: { th: "สั่งจากจีน Taobao", en: "Buying from China" },
        body: {
          th: "บันทึกใบสั่งซื้อเป็นหยวนแล้วแปลงเป็นบาท รวมค่าขนส่งแบบ DDP เข้าต้นทุน",
          en: "Record orders in CNY, convert to THB, and fold DDP freight into cost.",
        },
      },
      {
        title: {
          th: "ราคาตกลงและผู้ขายหลัก",
          en: "Agreed prices and preferred vendors",
        },
        body: {
          th: "เก็บราคาตกลงพร้อมวันที่ ราคาที่หมดอายุไม่ถูกใช้สร้างใบสั่งซื้ออัตโนมัติ",
          en: "Store dated agreed prices; stale prices never auto-create a PO.",
        },
      },
      {
        title: {
          th: "ใบสรุปต้นทุนนำเข้า",
          en: "Landed-cost sheet",
        },
        body: {
          th: "พิมพ์ต้นทุนถึงคลังต่อรายการของใบสั่งซื้อนำเข้า พร้อมค่าใช้จ่ายทุกรายการ ใบขนสินค้า และอัตราแลกเปลี่ยนที่ใช้ ตรวจ VAT นำเข้า บันทึกค่าใช้จ่ายทีละส่วน และบิลผู้ขายเป็นเงินตราต่างประเทศได้",
          en: "Print the landed cost per line of an import PO with every charge, the customs declarations and the exchange rates used. Check import VAT, record charges in parts and book supplier bills in foreign currency.",
        },
      },
      {
        title: {
          th: "สิทธิ FTA และอากรที่ประหยัดได้",
          en: "FTA origin and duty saved",
        },
        body: {
          th: "ระบุประเทศกำเนิดรายบรรทัด เก็บทะเบียนหนังสือรับรองถิ่นกำเนิดสินค้า (CO) ดูอากรที่ประหยัดได้ รายงานสิทธิ FTA ที่พลาดไป และติดตามกำหนดขอคืนอากร",
          en: "Set the origin per line, keep a certificate-of-origin register, see the duty saved, get a report of FTA savings you missed, and track duty refund deadlines.",
        },
      },
    ],
    plan: {
      th: "ใบขอซื้อ ใบสั่งซื้อ และการเปรียบเทียบราคา RFQ ใช้ได้ทุกแพ็กเกจ จำนวนใบสั่งซื้อต่อเดือนเพิ่มตามแพ็กเกจ (Starter 50) งานนำเข้าก็ใช้ได้ทุกแพ็กเกจ ทั้งใบสั่งซื้อและชิปเมนต์นำเข้า ต้นทุนถึงคลัง ใบเสร็จศุลกากรและภาษี ทะเบียน CO ขาเข้า การขอคืนอากร และรายงานสิทธิ FTA ที่ไม่ได้ใช้ ส่วนการอนุมัติตามวงเงินและหลายขั้นอยู่ใน Business ขึ้นไป (Standard ซื้อเป็นส่วนเสริมได้) หน้าส่งออกอยู่ใน Business และ Enterprise ส่วน VAT 0% ของการส่งออกและการติดตามเงินคืนภาษีใช้ได้ทุกแพ็กเกจ",
      en: "Requests, POs and RFQ price comparison are in every plan, with POs per month growing by plan (Starter: 50). Importing is on every plan too: import POs and shipments, landed cost, the customs receipt and taxes, the import CO register, duty refunds and the missed FTA report. Approval rules by amount, in several steps, are on Business and up (an add-on for Standard). Export pages are on Business and Enterprise; 0% export VAT and VAT refund tracking stay on every plan.",
    },
    faq: [
      {
        q: {
          th: "ต้นทุนถึงคลัง (landed cost) คืออะไร?",
          en: "What is landed cost?",
        },
        a: {
          th: "คือต้นทุนจริงของสินค้าเมื่อถึงคลัง รวมราคาสินค้า อัตราแลกเปลี่ยน ค่าขนส่ง อากร และค่าพิธีการ ใช้เทียบผู้ขายต่างประเทศกับในประเทศอย่างยุติธรรม",
          en: "The real cost of goods once they reach your warehouse: price, exchange rate, freight, duty and clearance. It lets you compare overseas and local vendors fairly.",
        },
      },
      {
        q: {
          th: "ถ้าค่าใช้จ่ายจริงต่างจากที่ประมาณไว้?",
          en: "What if actual costs differ from the estimate?",
        },
        a: {
          th: "ลงค่านำเข้าจริงที่ใบรับสินค้า ระบบปรับต้นทุนสต็อกตามจริง",
          en: "Post the actual import costs at goods receipt and stock value follows the actuals.",
        },
      },
    ],
    related: ["inventory", "manufacturing", "thai-tax"],
    modules: ["operation"],
  },
  {
    key: "manufacturing",
    module: "operation",
    keyword: { th: "โปรแกรมการผลิต", en: "manufacturing software" },
    seoTitle: {
      th: "โปรแกรมการผลิต BOM ใบสั่งผลิต ต้นทุนการผลิต | Tonbab",
      en: "Manufacturing Software for SMEs — BOM, Work Orders | Tonbab",
    },
    metaDescription: {
      th: "โปรแกรมการผลิตสำหรับโรงงาน SME: BOM ใบสั่งผลิต ขั้นตอนผลิตในโรงงานและจ้างภายนอก ผลผลิตและของเสีย ต้นทุนแผนเทียบจริง QC กักล็อต และสืบย้อนล็อต",
      en: "Manufacturing software for SME factories: BOMs, work orders, in-house and subcontract routing, yield and scrap, planned-vs-actual cost, QC hold and lot genealogy.",
    },
    eyebrow: { th: "Operation · การผลิต", en: "Operation · Manufacturing" },
    h1: {
      th: "โปรแกรมการผลิต ที่รู้ต้นทุนจริงของทุกใบสั่งผลิต",
      en: "Manufacturing that knows the real cost of every work order",
    },
    lede: {
      th: "จาก BOM ถึงสินค้าสำเร็จรูป วัตถุดิบถูกตัด ผลผลิตถูกบันทึก และต้นทุนไหลเข้า Job Control เอง",
      en: "From BOM to finished goods: materials are consumed, output is recorded and cost flows into the Job Control by itself.",
    },
    answer: {
      th: "โมดูลการผลิตของ Tonbab ใช้ BOM กำหนดวัตถุดิบ ปล่อยใบสั่งผลิตแล้วตัดวัตถุดิบตามสูตร รองรับขั้นตอนผลิตทั้งในโรงงานและจ้างภายนอก บันทึกผลผลิตและของเสีย เก็บต้นทุนแผน ณ ตอนปล่อยงานเพื่อเทียบกับต้นทุนจริง กักล็อตที่ไม่ผ่าน QC และสืบย้อนล็อตได้",
      en: "Tonbab manufacturing uses BOMs to define materials, consumes them when a work order is released, supports in-house and subcontract routing steps, records yield and scrap, snapshots planned cost at release for variance against actual, quarantines lots on QC hold and keeps lot genealogy.",
    },
    visual: "mfg",
    highlights: [
      {
        title: { th: "BOM และสูตรการผลิต", en: "BOMs" },
        body: {
          th: "กำหนดวัตถุดิบต่อหน่วยผลิต หน่วยผลิตต่างจากหน่วยซื้อได้ ต้นทุน BOM คำนวณให้",
          en: "Define materials per unit; production units can differ from purchase units; BOM cost is computed.",
        },
      },
      {
        title: {
          th: "ขั้นตอนในโรงงานและจ้างภายนอก",
          en: "In-house and subcontract routing",
        },
        body: {
          th: "ส่งวัตถุดิบให้ผู้รับจ้างผลิตโดยสต็อกยังติดตามได้ในคลังภายนอก",
          en: "Send materials to a subcontractor while the stock stays tracked in an external warehouse.",
        },
      },
      {
        title: { th: "ผลผลิต ของเสีย ส่วนต่าง", en: "Yield, scrap, variance" },
        body: {
          th: "บันทึกผลผลิตและของเสีย เห็นส่วนต่างต้นทุนแผนกับจริงทุกใบสั่งผลิต",
          en: "Record yield and scrap and see planned-vs-actual variance on every work order.",
        },
      },
      {
        title: { th: "QC กักล็อต", en: "QC hold" },
        body: {
          th: "ล็อตที่สงสัยถูกกักไว้ ใช้หรือส่งไม่ได้จนกว่าจะปล่อย",
          en: "Suspect lots are quarantined and cannot be used or shipped until released.",
        },
      },
      {
        title: {
          th: "ของขาด สร้างใบขอซื้อรวม",
          en: "Shortages pooled into one PR",
        },
        body: {
          th: "วัตถุดิบไม่พอ ระบบเตือน (ไม่บล็อก) และรวมของขาดตามผู้ขายเป็นใบขอซื้อเดียว",
          en: "Shortages warn without blocking and pool by vendor into one purchase request.",
        },
      },
      {
        title: { th: "หน้างานผลิตบนแท็บเล็ต", en: "Production kiosk" },
        body: {
          th: "พนักงานไลน์ผลิตเบิกและบันทึกผลผลิตจากแท็บเล็ตด้วย PIN",
          en: "Line operators issue materials and record output from a tablet with a PIN.",
        },
      },
    ],
    plan: {
      th: "ทุกแพ็กเกจใช้ BOM และใบประกอบสินค้าได้ ตั้งแต่ Standard มีใบสั่งผลิต ขั้นตอนการผลิต และจุดตรวจคุณภาพ ส่วน Business เพิ่มการวางแผนวัตถุดิบ (MRP) และตารางการผลิต",
      en: "BOMs and assembly orders are in every plan. Standard adds work orders, routing and QC steps; Business adds MRP and production scheduling.",
    },
    faq: [
      {
        q: { th: "เหมาะกับโรงงานแบบไหน?", en: "Which factories is it for?" },
        a: {
          th: "โรงงาน SME ที่ผลิตตามออเดอร์หรือผลิตเก็บสต็อก ทั้งผลิตเองและจ้างผลิตบางขั้นตอน",
          en: "SME factories making to order or to stock, including those that subcontract some steps.",
        },
      },
      {
        q: {
          th: "มี MRP วางแผนกำลังการผลิตไหม?",
          en: "Is there MRP capacity scheduling?",
        },
        a: {
          th: "ยังไม่มีการวางแผนกำลังการผลิตแบบละเอียด ระบบเน้นต้นทุนจริง ของขาด และการสืบย้อน",
          en: "Not detailed capacity scheduling. The focus is real cost, shortages and traceability.",
        },
      },
    ],
    related: ["inventory", "kiosk", "international-procurement"],
    modules: ["operation"],
  },
  {
    key: "quality-ncr",
    module: "operation",
    keyword: {
      th: "ระบบตรวจคุณภาพ QC และ NCR",
      en: "Quality inspection and NCR software",
    },
    seoTitle: {
      th: "ระบบตรวจคุณภาพ QC และใบ NCR เชื่อมกับสต็อกจริง | Tonbab",
      en: "Quality Inspection & NCR Software Linked to Real Stock | Tonbab",
    },
    metaDescription: {
      th: "ของเข้าและงานผลิตที่รอตรวจถูกกักเป็นล็อตตรวจจนกว่าจะตัดสิน ผ่าน ไม่ผ่าน หรือแก้ไข ของไม่ผ่านเปิดใบ NCR ให้อัตโนมัติ เลือกวิธีจัดการ แก้ไข ทิ้ง คืนผู้ขาย หรือใช้ตามสภาพ พร้อมสถิติ NCR ของผู้ขาย",
      en: "Incoming goods and production output that need checking are held as an inspection lot until someone decides: accept, reject or rework. Rejects open an NCR automatically, with rework, scrap, return-to-vendor or use-as-is, and an NCR count per supplier.",
    },
    eyebrow: { th: "Operation · คุณภาพ", en: "Operation · Quality" },
    h1: {
      th: "ของที่ไม่ผ่าน QC ไม่หลุดไปถึงลูกค้า",
      en: "Stock that fails QC never reaches a customer",
    },
    lede: {
      th: "ของที่ต้องตรวจถูกกักไว้เป็นล็อตตรวจ ตัดสินผลครั้งเดียว และทุกการตัดสินบันทึกว่าใคร เมื่อไร และเพราะอะไร",
      en: "Goods that need checking are held as an inspection lot, decided once, and every decision records who, when and why.",
    },
    answer: {
      th: "งานคุณภาพใน Tonbab เปิดล็อตตรวจให้เองเมื่อรับของแล้วกักไว้ หรือเมื่อปิดใบสั่งผลิตที่ตั้งให้รอ QC ผู้ตรวจตัดสินได้สามแบบ: ผ่าน ของเข้าสต็อกที่ต้นทุนของล็อต, ไม่ผ่าน ของยังถูกกักและระบบเปิดใบ NCR ให้, แก้ไข เปิดใบ NCR แล้วตัดสินใหม่ภายหลังได้ ใบ NCR มีเลขที่ วิธีจัดการ (แก้ไข ทิ้ง คืนผู้ขาย ใช้ตามสภาพ) การแก้ไขป้องกัน ผู้รับผิดชอบ และวันครบกำหนด หน้าผู้ขายแสดงจำนวน NCR ย้อนหลัง 12 เดือน",
      en: "Tonbab Quality opens an inspection lot automatically when received goods are put on hold, or when a work order set to wait for QC is completed. The inspector makes a usage decision: accept (stock goes in at the lot's cost), reject (stock stays blocked and an NCR opens) or rework (an NCR opens and the lot can be decided again later). Each NCR has a number, a disposition (rework, scrap, return to vendor, use as is), a corrective action with an owner and due date. Supplier pages show their NCRs for the last 12 months.",
    },
    visual: "quality",
    highlights: [
      {
        title: { th: "กักของไว้ก่อนตรวจ", en: "Held until checked" },
        body: {
          th: "ล็อตตรวจเปิดให้เองจากการรับของ (GR) ที่กักไว้ และจากใบสั่งผลิตที่ต้องรอ QC ของที่รอตรวจไม่ถูกนับเป็นสต็อกพร้อมขาย",
          en: "Inspection lots open by themselves from goods receipts on hold and from work orders waiting for QC. Stock waiting for a decision is not counted as available.",
        },
      },
      {
        title: { th: "ผ่าน ไม่ผ่าน หรือแก้ไข", en: "Accept, reject or rework" },
        body: {
          th: "ผ่านแล้วของเข้าสต็อกที่ต้นทุนของล็อต ไม่ผ่านหรือแก้ไขต้องใส่เหตุผลทุกครั้ง ตัดสินซ้ำโดยไม่ตั้งใจไม่ได้",
          en: "Accepted stock goes in at the lot's cost. Reject and rework always need a reason, and a lot can't be decided twice by accident.",
        },
      },
      {
        title: { th: "ใบ NCR เปิดให้เอง", en: "NCRs open automatically" },
        body: {
          th: "ของไม่ผ่านได้ใบ NCR พร้อมเลขที่ทันที เลือกวิธีจัดการ: แก้ไข ทิ้ง คืนผู้ขาย หรือใช้ตามสภาพ ปิดใบไม่ได้ถ้าของยังถูกกักอยู่",
          en: "A reject gets a numbered NCR straight away. Choose rework, scrap, return to vendor or use as is. An NCR can't close while its goods are still on hold.",
        },
      },
      {
        title: { th: "คืนผู้ขายเป็นขั้นตอนเดียว", en: "Return to vendor in one step" },
        body: {
          th: "เลือกคืนผู้ขายแล้วได้ร่างใบคืนสินค้าพร้อมรายการ ตรวจแล้วส่งได้เลย ไม่ต้องคีย์ซ้ำ",
          en: "Choosing return to vendor creates a draft vendor return with the line filled in, ready to check and send. No retyping.",
        },
      },
      {
        title: { th: "การแก้ไขป้องกัน", en: "Corrective action" },
        body: {
          th: "เขียนสิ่งที่ต้องแก้ ผู้รับผิดชอบ และวันครบกำหนดไว้ในใบ NCR เห็นว่าเรื่องไหนยังค้าง",
          en: "Record what needs fixing, who owns it and when it's due on the NCR, and see what is still open.",
        },
      },
      {
        title: { th: "คะแนนผู้ขาย", en: "Supplier scorecard" },
        body: {
          th: "หน้าผู้ขายแสดงจำนวน NCR ที่เปิดอยู่ จำนวนของที่มีปัญหา และครั้งล่าสุด ย้อนหลัง 12 เดือน ใช้คุยกับผู้ขายด้วยข้อมูลจริง",
          en: "Each supplier page shows open NCRs, the quantity affected and the latest one over the last 12 months, so supplier reviews use real data.",
        },
      },
    ],
    plan: {
      th: "งานคุณภาพอยู่ในแพ็กเกจ Business และ Enterprise กำหนดได้ว่าใครดู ใครตัดสิน และใครจัดการใบ NCR",
      en: "Quality is on Business and Enterprise. Choose who can view, who can decide and who manages NCRs.",
    },
    faq: [
      {
        q: {
          th: "ต้องใช้โมดูลการผลิตไหม?",
          en: "Do I need the manufacturing module?",
        },
        a: {
          th: "ไม่ต้อง ล็อตตรวจเปิดได้ทั้งจากการรับของจากผู้ขาย และจากใบสั่งผลิต ร้านที่ซื้อมาขายไปก็ใช้ตรวจของเข้าได้",
          en: "No. Inspection lots open from supplier goods receipts as well as from work orders, so traders can use it for incoming checks too.",
        },
      },
      {
        q: {
          th: "ของไม่ผ่านแล้วสต็อกเป็นอย่างไร?",
          en: "What happens to stock that fails?",
        },
        a: {
          th: "ยังอยู่ในพื้นที่กักและไม่ถูกขายหรือเบิกใช้ จนกว่าใบ NCR จะเลือกวิธีจัดการ เช่น ทิ้ง คืนผู้ขาย หรือใช้ตามสภาพ",
          en: "It stays in quarantine and can't be sold or issued until the NCR's disposition is carried out, such as scrap, return to vendor or use as is.",
        },
      },
      {
        q: {
          th: "ใช้เป็นหลักฐาน ISO 9001 ได้ไหม?",
          en: "Does it help with ISO 9001?",
        },
        a: {
          th: "ช่วยได้ครับ การตัดสินผลตรวจและใบ NCR พร้อมประวัติว่าใครทำอะไรเมื่อไร คือบันทึกที่ผู้ตรวจมักขอในข้อ 8.6, 8.7 และ 10.2 ดูโมดูลมาตรฐานและการตรวจประเมิน (early access) ได้ด้วย",
          en: "Yes. Inspection decisions and NCRs, with who did what and when, are the records auditors usually ask for under clauses 8.6, 8.7 and 10.2. See also Compliance & Audits (early access).",
        },
      },
    ],
    related: ["compliance-audits", "manufacturing", "inventory"],
    modules: ["operation"],
  },
  {
    key: "compliance-audits",
    module: "operation",
    keyword: {
      th: "ระบบจัดการมาตรฐาน ISO 9001 และ PDPA",
      en: "ISO 9001 and PDPA compliance software",
    },
    seoTitle: {
      th: "ระบบจัดการมาตรฐาน ISO 9001 และ PDPA ทะเบียนใบรับรอง เอกสารควบคุม | Tonbab",
      en: "ISO 9001 & PDPA Compliance Software: Certificates, SoA, Controlled Documents | Tonbab",
    },
    metaDescription: {
      th: "มาตรฐานและการตรวจประเมิน (Compliance & Audits) ใน Tonbab: ข้อกำหนด ISO 9001 พร้อมคำแนะนำภาษาไทย ทะเบียนใบรับรองพร้อมนับถอยหลังวันหมดอายุ Statement of Applicability และเอกสารควบคุม เปิด early access แบบเชิญ สำหรับแพ็กเกจ Business และ Enterprise",
      en: "Compliance & Audits in Tonbab: the ISO 9001 requirements with Thai guidance, a certificate register with expiry countdowns, a Statement of Applicability and controlled documents. Invite-only early access for Business and Enterprise plans.",
    },
    eyebrow: {
      th: "มาตรฐานและการตรวจประเมิน",
      en: "Compliance & Audits",
    },
    h1: {
      th: "เตรียมตรวจ ISO 9001 จากข้อมูลที่ใช้ทำงานทุกวัน",
      en: "Prepare for your ISO 9001 audit from the data you already work with",
    },
    lede: {
      th: "ข้อกำหนด เอกสารควบคุม ใบรับรอง และบันทึกที่ผู้ตรวจขอ อยู่ในระบบเดียวกับจัดซื้อ คลัง การผลิต และบุคคล ไม่ต้องไล่รวมไฟล์ก่อนวันตรวจ",
      en: "Requirements, controlled documents, certificates and the records auditors ask for sit in the same system as purchasing, stock, production and HR. No chasing files before audit day.",
    },
    answer: {
      th: "มาตรฐานและการตรวจประเมิน (Compliance & Audits) คือโมดูลใหม่ของ Tonbab สำหรับบริษัทที่ทำระบบมาตรฐาน มีข้อกำหนด ISO 9001:2015 ครบทุกข้อพร้อมคำแนะนำภาษาไทยและตัวอย่างหลักฐาน ทะเบียนใบรับรองพร้อมนับถอยหลังวันหมดอายุ Statement of Applicability ที่ส่งออกเป็น Excel ได้ และเอกสารควบคุมที่รันเลขเอกสาร ผ่านการทบทวนและอนุมัติ และมี Master List ส่วนชุด PDPA มีข้อกำหนดพร้อมคำแนะนำภาษาไทย ตัวอย่างหลักฐาน และสิ่งที่ Tonbab บันทึกให้อยู่แล้ว (เนื้อหารอผู้เชี่ยวชาญตรวจทาน) ตอนนี้เปิดแบบเชิญเท่านั้น สำหรับแพ็กเกจ Business และ Enterprise",
      en: "Compliance & Audits is a new Tonbab module for companies that run a management system. It has every ISO 9001:2015 requirement with Thai guidance and evidence examples, a certificate register with expiry countdowns, a Statement of Applicability you can export to Excel, and controlled documents with numbering, review and approval, and a Master List. The PDPA pack has every requirement with Thai guidance, evidence examples and what Tonbab already records for you (content awaiting expert review). It is invite-only for now, on the Business and Enterprise plans.",
    },
    visual: "compliance",
    highlights: [
      {
        title: {
          th: "ISO 9001 ครบทุกข้อ ภาษาไทย",
          en: "Every ISO 9001 clause, in Thai",
        },
        body: {
          th: "ทุกข้อกำหนดของ ISO 9001:2015 พร้อมคำอธิบายภาษาไทย ตัวอย่างหลักฐานที่ผู้ตรวจมักขอ และบอกว่าข้อไหนต้องมีเอกสารหรือบันทึก",
          en: "Every ISO 9001:2015 requirement with a Thai explanation, examples of the evidence auditors usually ask for, and which clauses need a document or a record.",
        },
      },
      {
        title: { th: "ทะเบียนใบรับรอง", en: "Certificate register" },
        body: {
          th: "เก็บใบรับรอง หน่วยรับรอง ขอบเขต และวันหมดอายุ พร้อมนับถอยหลัง เห็นก่อนว่าใบไหนใกล้หมด",
          en: "Keep each certificate, its certification body, scope and expiry date with a countdown, so you see early which one is running out.",
        },
      },
      {
        title: {
          th: "Statement of Applicability",
          en: "Statement of Applicability",
        },
        body: {
          th: "เลือกว่าข้อไหนนำมาใช้หรือยกเว้นพร้อมเหตุผล ดูเป็นผังข้อกำหนดบนคอมพิวเตอร์หรือการ์ดบนมือถือ แล้วส่งออก Excel ให้ผู้ตรวจ",
          en: "Mark each clause as applicable or excluded with the reason, as a clause tree on desktop or cards on a phone, and export it to Excel for the auditor.",
        },
      },
      {
        title: { th: "เอกสารควบคุม", en: "Controlled documents" },
        body: {
          th: "รันเลขเอกสารตามรูปแบบที่ตั้ง เช่น QM-01 หรือ QP-PU-01 ส่งทบทวนและอนุมัติก่อนประกาศใช้ เก็บทุกฉบับแก้ไข และมี Master List ที่ส่งออก Excel ได้",
          en: "Number documents with your own pattern, such as QM-01 or QP-PU-01, send them for review and approval before release, keep every revision, and export the Master List to Excel.",
        },
      },
      {
        title: { th: "หลักฐานจากงานจริง", en: "Evidence from real work" },
        body: {
          th: "ประวัติการฝึกอบรม ผลตรวจคุณภาพ และใบ NCR ที่ทีมบันทึกใน Tonbab อยู่แล้ว คือบันทึกที่ผู้ตรวจขอในข้อ 7.2, 8.6, 8.7 และ 10.2",
          en: "The training records, inspection decisions and NCRs your team already keeps in Tonbab are the records auditors ask for under clauses 7.2, 8.6, 8.7 and 10.2.",
        },
      },
      {
        title: { th: "ชุด PDPA", en: "PDPA pack" },
        body: {
          th: "ข้อกำหนดของ พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พร้อมคำแนะนำภาษาไทย ตัวอย่างหลักฐาน และสิ่งที่ Tonbab บันทึกให้อยู่แล้ว เนื้อหารอผู้เชี่ยวชาญตรวจทาน รวมอยู่ในแพ็กเกจ Business ขึ้นไป",
          en: "Thailand's Personal Data Protection Act requirements with Thai guidance, evidence examples and what Tonbab already records for you; the content is awaiting expert review. Included from the Business plan up.",
        },
      },
      {
        title: {
          th: "พิมพ์ PDF อ่านและรับทราบ",
          en: "Thai PDF, read and acknowledge",
        },
        body: {
          th: "พิมพ์เอกสารควบคุมเป็น PDF ภาษาไทยพร้อมหัวกระดาษควบคุม ใบอนุมัติ และ QR ตรวจฉบับล่าสุด แจกจ่ายให้แผนกหรือบุคคล ให้กดรับทราบหลังอ่านจบ เรียกเก็บฉบับเก่า และเตือนเจ้าของเอกสารก่อนครบกำหนดทบทวน",
          en: "Print controlled documents as Thai PDFs with a control header, approval sheet and a QR that checks the current revision. Hand them out to departments or people, collect read-and-acknowledge records, call back old copies, and remind owners before reviews fall due.",
        },
      },
      {
        title: {
          th: "หลักฐาน การตรวจ และปฏิทิน",
          en: "Evidence, audits and calendar",
        },
        body: {
          th: "ผูกบันทึกใน Tonbab ไฟล์ หรือลิงก์เป็นหลักฐานของแต่ละข้อ เห็นข้อที่ยังขาดบันทึกหรือหลักฐานหมดอายุ เก็บการตรวจภายในและการตรวจของหน่วยรับรองไว้ในทะเบียนเดียว และดูวันหมดอายุใบรับรอง วันตรวจ และวันทบทวนในปฏิทินเดียว",
          en: "Link Tonbab records, files or links as evidence for each clause, see clauses with missing or out-of-date evidence, keep internal and certification body audits in one register, and see certificate dates, audits and reviews on one calendar.",
        },
      },
      {
        title: {
          th: "ชุดเอกสารเริ่มต้น ISO 9001",
          en: "ISO 9001 starter set",
        },
        body: {
          th: "คู่มือคุณภาพ ขั้นตอนการปฏิบัติงาน 8 เรื่อง และแบบฟอร์มราว 40 แบบ ติดตั้งเป็นฉบับร่างพร้อมรหัสของบริษัท และแม่แบบ CAR การตรวจติดตาม และบันทึก PDPA สำหรับ Docs",
          en: "A quality manual, 8 procedures and about 40 forms, installed as drafts with your own codes, plus templates for CARs, internal audits and PDPA records in Docs.",
        },
      },
      {
        title: {
          th: "ลิงก์ให้ผู้ตรวจภายนอก",
          en: "A link for outside auditors",
        },
        body: {
          th: "ให้ผู้ตรวจจากหน่วยรับรองหรือผู้สอบบัญชีดูข้อมูลผ่านลิงก์อ่านอย่างเดียวที่มีวันหมดอายุ ยืนยันอีเมลด้วยรหัส มีลายน้ำและบันทึกทุกการเปิดดู ไม่ต้องเพิ่มผู้ใช้",
          en: "Give a certification body auditor or your CPA a read-only, time-limited link. They confirm their email with a code, every page is watermarked and every view is logged, and no user seat is needed.",
        },
      },
      {
        title: {
          th: "ข้อบกพร่องและใบ CAR",
          en: "Findings and CARs",
        },
        body: {
          th: "ข้อบกพร่องจากการตรวจภายใน หน่วยรับรอง ใบ NCR ข้อร้องเรียน และแหล่งอื่นอยู่ในทะเบียน CAR เดียว ตอบด้วยการแก้ไขเบื้องต้น หาสาเหตุแบบ Why-Why หรือผังก้างปลา วางแผนแก้ไข ติดตามผลแล้วปิด มีกำหนดตอบกลับ การเตือน ใบ CAR ภาษาไทย และรายงานตอบกลับหน่วยรับรอง",
          en: "Findings from internal and CB audits, NCRs, complaints and other sources in one CAR log. Answer with a correction, a root cause (5 Whys or fishbone) and an action plan, then verify and close. Deadlines, reminders, a Thai CAR form and a response pack for your CB.",
        },
      },
      {
        title: {
          th: "บริบทองค์กรและระบบบริหารงานแบบบูรณาการ",
          en: "Context register and one integrated system",
        },
        body: {
          th: "SWOT ประเด็นภายในและภายนอก และผู้มีส่วนได้ส่วนเสีย (ข้อ 4.1 และ 4.2) ในทะเบียนเดียวที่ทุกมาตรฐานใช้ร่วมกัน ตั้งชื่อระบบบริหารงานของบริษัท หลักฐานแนบครั้งเดียวนับได้ทุกมาตรฐานที่มีข้อเดียวกัน และการตรวจครั้งเดียวครอบคลุมหลายมาตรฐานได้",
          en: "SWOT, other internal and external issues and interested parties (clauses 4.1 and 4.2) in one register that every standard shares. Name your management system, attach evidence once and let it count for every standard with the same clause, and run one audit across several standards.",
        },
      },
      {
        title: {
          th: "ใบรับรองและใบอนุญาต",
          en: "Certificates and licences",
        },
        body: {
          th: "เก็บใบอนุญาต มอก. อย. ฮาลาล อุตสาหกรรมสีเขียว และ Thailand Trust Mark คู่กับใบรับรอง ISO กำหนดผู้รับผิดชอบ และเตือนก่อนหมดอายุ ไม่นับเป็นมาตรฐานของแพ็กเกจ",
          en: "Keep TIS (มอก.), Thai FDA (อย.), Halal, Green Industry and Thailand Trust Mark licences next to your ISO certificates, with a person responsible and a reminder before each expires. They never count as a standard on your plan.",
        },
      },
      {
        title: {
          th: "เอกสารภายนอกเป็น PDF และความคิดเห็นจากผู้ตรวจ",
          en: "Outside PDFs and auditor comments",
        },
        body: {
          th: "อัปโหลด PDF ของเอกสารภายนอกหรือจากระบบเดิมเป็นเอกสารควบคุม พิมพ์พร้อมหัวกระดาษควบคุมและลายน้ำ EXTERNAL ผู้ตรวจจากหน่วยรับรองเขียนความคิดเห็นในลิงก์ผู้ตรวจ และบริษัทตอบได้ในแอป ที่ปรึกษา ISO เห็นจำนวน CAR ที่เปิดอยู่และเลยกำหนดของลูกค้าทุกราย",
          en: "Upload an outside or older PDF as a controlled document; it prints under the controlled header with an EXTERNAL watermark. Certification body auditors comment in their portal link and you reply in the app. ISO consultants see each client's open and overdue CARs on one dashboard.",
        },
      },
    ],
    plan: {
      th: "Early access แบบเชิญเท่านั้น สำหรับแพ็กเกจ Business และ Enterprise เราเปิดให้ทีละบริษัทเพื่อดูแลใกล้ชิด Business ซื้อมาตรฐานเป็นส่วนเสริม เริ่มต้น 24,000 บาทต่อปี ส่วน Enterprise ตามตกลง ทุกแพ็กเกจมี PDPA พื้นฐาน และชุด PDPA เต็มอยู่ใน Business ขึ้นไป",
      en: "Invite-only early access for the Business and Enterprise plans. We switch it on one company at a time so we can support you closely. Business adds standards from ฿24,000 a year; Enterprise as agreed. Basic PDPA is on every plan, and the full PDPA pack is included from Business up.",
    },
    earlyAccess: true,
    faq: [
      {
        q: { th: "ขอใช้งานได้อย่างไร?", en: "How do I get access?" },
        a: {
          th: "กดปุ่มขอสิทธิ์ใช้งาน หรืออีเมลมาที่ sales@codustry.com บอกชื่อบริษัท มาตรฐานที่ทำอยู่ และกำหนดตรวจครั้งถัดไป เราจะติดต่อกลับเพื่อเปิดให้ในบัญชีของคุณครับ",
          en: "Use the request access button or email sales@codustry.com with your company name, the standards you work with and your next audit date. We'll get back to you and switch it on in your account.",
        },
      },
      {
        q: {
          th: "Tonbab ออกใบรับรอง ISO ให้ไหม?",
          en: "Does Tonbab issue ISO certificates?",
        },
        a: {
          th: "ไม่ครับ ใบรับรองออกโดยหน่วยรับรอง (Certification Body) Tonbab ช่วยให้ข้อกำหนด เอกสาร และหลักฐานพร้อมสำหรับการตรวจ",
          en: "No. Certificates are issued by a certification body. Tonbab keeps your requirements, documents and evidence ready for the audit.",
        },
      },
      {
        q: {
          th: "รองรับมาตรฐานอื่นไหม?",
          en: "Which other standards are supported?",
        },
        a: {
          th: "ตอนนี้มี ISO 9001 และ PDPA และชุด ISO/IEC 29110 สำหรับทีมพัฒนาซอฟต์แวร์ขนาดเล็ก (เนื้อหารอผู้เชี่ยวชาญตรวจทาน) ISO 45001 ISO 14001 และ ISO/IEC 27001 ขึ้นว่าเร็ว ๆ นี้ และยังเริ่มใช้ไม่ได้ ส่วน มอก. อย. และฮาลาลเก็บเป็นใบอนุญาตได้แล้ว บอกเราได้ว่าบริษัทของคุณใช้มาตรฐานไหน",
          en: "ISO 9001 and PDPA, plus an ISO/IEC 29110 pack for very small software teams (content awaiting expert review). ISO 45001, ISO 14001 and ISO/IEC 27001 show as coming soon and can't be started yet. TIS, Thai FDA and Halal licences can already be kept as certificates and licences. Tell us which standards your company needs.",
        },
      },
      {
        q: {
          th: "แพ็กเกจ Starter หรือ Standard ใช้ได้ไหม?",
          en: "Is it on the Starter or Standard plan?",
        },
        a: {
          th: "ยังไม่ได้ครับ โมดูลนี้เปิดเฉพาะแพ็กเกจ Business และ Enterprise เช่นเดียวกับงานคุณภาพ (ล็อตตรวจและใบ NCR) ส่วนบันทึกการฝึกอบรมใช้ได้ทุกแพ็กเกจ",
          en: "No. This module is only on the Business and Enterprise plans, like Quality (inspection lots and NCRs). Training records are on every plan.",
        },
      },
    ],
    related: ["quality-ncr", "manufacturing", "security"],
    modules: ["operation", "people", "docs"],
  },
  {
    key: "thai-tax",
    module: "accounting",
    keyword: {
      th: "หนังสือรับรองหัก ณ ที่จ่าย 50 ทวิ",
      en: "Thai withholding tax certificate (50 Tawi)",
    },
    seoTitle: {
      th: "ออกหนังสือรับรองหัก ณ ที่จ่าย 50 ทวิ ภ.พ.30 ภ.ง.ด.3/53 | Tonbab",
      en: "Thai Tax: 50 Tawi WHT Certificates, VAT PP30, PND 3/53 | Tonbab",
    },
    metaDescription: {
      th: "ออกหนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) จากการจ่ายเงินอัตโนมัติ พร้อมเลขผู้เสียภาษีและที่อยู่ผู้รับเงิน รายงานภาษีซื้อ-ขาย ภ.พ.30 และ ภ.ง.ด.3/53 ส่งออกไฟล์สำหรับยื่น",
      en: "Issue Thai withholding tax certificates (50 Tawi) straight from payments with the payee's tax ID and address, plus VAT reports, PP30 and PND 3/53 exports for filing.",
    },
    eyebrow: {
      th: "บัญชี · ภาษีไทย",
      en: "Accounting · Thai tax",
    },
    h1: {
      th: "ภาษีไทยครบ ตั้งแต่ 50 ทวิ ถึง ภ.พ.30",
      en: "Thai tax done properly — from 50 Tawi to PP30",
    },
    lede: {
      th: "จ่ายเงินแล้วได้ 50 ทวิ สิ้นเดือนได้รายงานและไฟล์ภาษีพร้อมยื่น ลูกค้าสแกน QR ขอใบกำกับภาษีเต็มรูปเองได้",
      en: "Pay a vendor and the 50 Tawi is ready, month-end tax reports and files are ready to submit, and customers request a full tax invoice by QR.",
    },
    answer: {
      th: "หนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) คือเอกสารที่ผู้จ่ายเงินต้องออกให้ผู้รับเงินเมื่อหักภาษี ณ ที่จ่าย Tonbab ออก 50 ทวิ จากรายการจ่ายเงินพร้อมเลขผู้เสียภาษีและที่อยู่ของผู้รับเงิน รวมยอดเข้า ภ.ง.ด.3/53 และทำรายงานภาษีซื้อ-ขายกับ ภ.พ.30 ให้ ฝั่งเงินเดือนออก 50 ทวิ รายพนักงานได้ด้วย",
      en: "A 50 Tawi certificate is the document a Thai payer must give a payee when withholding tax. Tonbab issues it from the payment with the payee's tax ID and address, totals it into PND 3/53, and prepares the VAT purchase/sales reports and PP30. Payroll issues per-employee 50 Tawi too.",
    },
    visual: "wht",
    highlights: [
      {
        title: { th: "50 ทวิ จากการจ่ายเงิน", en: "50 Tawi from the payment" },
        body: {
          th: "บันทึกจ่ายพร้อมหัก ณ ที่จ่าย ระบบออกหนังสือรับรองที่มีเลขผู้เสียภาษีและที่อยู่ผู้รับเงินครบ พิมพ์หรือส่ง PDF ได้",
          en: "Record a payment with withholding and the certificate is issued with the payee's tax ID and address — print it or send the PDF.",
        },
      },
      {
        title: { th: "ภ.ง.ด.3 และ ภ.ง.ด.53", en: "PND 3 and PND 53" },
        body: {
          th: "ยอดหัก ณ ที่จ่ายรวมเป็นรายงานรายเดือน แยกบุคคลธรรมดาและนิติบุคคล ส่งออกไฟล์สำหรับยื่น",
          en: "Withholding totals roll into monthly reports, split by individual and company payees, exported for filing.",
        },
      },
      {
        title: { th: "VAT และ ภ.พ.30", en: "VAT and PP30" },
        body: {
          th: "ใบกำกับภาษี รายงานภาษีซื้อ-ภาษีขาย และ ภ.พ.30 จากเอกสารในระบบโดยตรง",
          en: "Tax invoices, purchase and sales VAT reports and PP30 straight from the documents in the system.",
        },
      },
      {
        title: {
          th: "ใบกำกับภาษีเต็มรูปผ่าน QR",
          en: "Full tax invoice by QR",
        },
        body: {
          th: "ลูกค้าสแกน QR บนใบเสร็จเพื่อขอใบกำกับภาษีเต็มรูป ฝ่ายบัญชีอนุมัติและส่งจากกล่องคำขอ",
          en: "Customers scan the QR on their receipt to ask for a full tax invoice; accounting approves and delivers it from one inbox.",
        },
      },
      {
        title: { th: "ผังบัญชีไทยพร้อมใช้", en: "Thai chart of accounts" },
        body: {
          th: "เริ่มด้วยผังบัญชีมาตรฐานไทย สมุดรายวัน แยกประเภท งบทดลอง และงบการเงินสิ้นปี",
          en: "Start from a standard Thai chart of accounts with journals, ledger, trial balance and year-end statements.",
        },
      },
      {
        title: {
          th: "เติมข้อมูลจากเลขผู้เสียภาษี",
          en: "Fill from the tax ID",
        },
        body: {
          th: "กรอกเลขประจำตัวผู้เสียภาษี ระบบดึงชื่อและที่อยู่ผู้ขายจากกรมสรรพากรให้",
          en: "Enter a tax ID and the vendor's name and address are filled from the Revenue Department.",
        },
      },
      {
        title: { th: "ฝั่งบุคคล", en: "On the payroll side" },
        body: {
          th: "ภ.ง.ด.1 ภ.ง.ด.1ก สปส.1-10 และ 50 ทวิ รายพนักงาน อยู่ในโมดูล People",
          en: "PND 1, PND 1 Kor, SSO 1-10 and per-employee 50 Tawi live in the People module.",
        },
      },
    ],
    plan: {
      th: "โมดูลบัญชีและเงินเดือน (ภาษีเงินเดือนอยู่ใน People) ใช้ได้ทุกแพ็กเกจ",
      en: "Accounting and payroll (payroll tax lives in People) are in every plan.",
    },
    faq: [
      {
        q: {
          th: "ใครต้องออกหนังสือรับรอง 50 ทวิ?",
          en: "Who has to issue a 50 Tawi certificate?",
        },
        a: {
          th: "ผู้จ่ายเงินที่หักภาษี ณ ที่จ่าย เช่น บริษัทที่จ่ายค่าบริการหรือค่าจ้าง ต้องออกให้ผู้รับเงินเป็นหลักฐาน",
          en: "Any payer that withholds tax — for example a company paying for services or wages — must give the payee the certificate as evidence.",
        },
      },
      {
        q: {
          th: "แพ็กเกจไหนมีโมดูลบัญชี?",
          en: "Which plans include Accounting?",
        },
        a: {
          th: "ทุกแพ็กเกจ ภาษีไทยไม่ถูกล็อกไว้ในแพ็กเกจที่แพงกว่า และผู้ใช้ไม่จำกัดทุกแพ็กเกจ ถ้ายังใช้โปรแกรมบัญชีเดิมอยู่ Tonbab ก็ส่งออกเอกสารให้ได้",
          en: "Every plan. Thai tax is never locked behind a higher plan, and users are unlimited on every plan. If you keep your current accounting software, Tonbab still exports documents for it.",
        },
      },
    ],
    related: ["payroll", "international-procurement", "security"],
    modules: ["accounting", "people"],
  },
  {
    key: "payroll",
    module: "people",
    keyword: { th: "โปรแกรมเงินเดือน", en: "Thai payroll software" },
    seoTitle: {
      th: "โปรแกรมเงินเดือน ประกันสังคม ภ.ง.ด.1 50 ทวิ | Tonbab",
      en: "Thai Payroll Software — SSO, PND 1, 50 Tawi | Tonbab",
    },
    metaDescription: {
      th: "โปรแกรมเงินเดือนสำหรับ SME ไทย: คำนวณเงินเดือน ประกันสังคมพร้อมเพดานที่ตั้งค่าได้ ภ.ง.ด.1 ภ.ง.ด.1ก 50 ทวิ รายพนักงาน วันลาตามกฎหมาย และสิทธิ์ดูเงินเดือนเฉพาะ HR",
      en: "Payroll for Thai SMEs: salary runs, social security with a configurable cap, PND 1 / PND 1 Kor, per-employee 50 Tawi, statutory leave, and salary visible to HR only.",
    },
    eyebrow: { th: "People · เงินเดือน", en: "People · Payroll" },
    h1: {
      th: "โปรแกรมเงินเดือน ตามกฎหมายไทย ในระบบเดียวกับ HR",
      en: "Payroll by Thai rules, in the same system as HR",
    },
    lede: {
      th: "ข้อมูลพนักงาน วันลา และเวลาทำงานอยู่ที่เดียวกับเงินเดือน ปิดงวดแล้วได้รายงานยื่นและร่างสมุดรายวันให้บัญชี",
      en: "Employee records, leave and time sit next to payroll; close the run and get filing reports plus a draft journal for accounting.",
    },
    answer: {
      th: "โปรแกรมเงินเดือนของ Tonbab อยู่ในโมดูล People คำนวณเงินเดือนรายงวด ประกันสังคมตามเพดานค่าจ้างที่ตั้งค่าได้ ออกรายงาน ภ.ง.ด.1 ภ.ง.ด.1ก สปส.1-10 และหนังสือรับรอง 50 ทวิ รายพนักงาน ข้อมูลเงินเดือนเห็นได้เฉพาะผู้ได้รับสิทธิ์ที่ระดับฐานข้อมูล",
      en: "Tonbab payroll is part of the People module. It calculates each pay run, applies social security with a configurable wage cap, and produces PND 1, PND 1 Kor, SSO 1-10 and per-employee 50 Tawi. Salary data is visible only to permitted roles, enforced in the database.",
    },
    visual: "payroll",
    highlights: [
      {
        title: { th: "รอบเงินเดือน", en: "Pay runs" },
        body: {
          th: "เปิดงวด คำนวณรายได้ รายการหัก ประกันสังคม และภาษี ตรวจแล้วปิดงวด",
          en: "Open a run, compute earnings, deductions, social security and tax, review and close.",
        },
      },
      {
        title: { th: "รายงานยื่นภาครัฐ", en: "Government filings" },
        body: {
          th: "ภ.ง.ด.1 ภ.ง.ด.1ก และ สปส.1-10 ส่งออกเป็นไฟล์ พร้อม 50 ทวิ รายพนักงาน",
          en: "PND 1, PND 1 Kor and SSO 1-10 exports, plus per-employee 50 Tawi.",
        },
      },
      {
        title: {
          th: "สิทธิ์ดูเงินเดือนแยกชั้น",
          en: "Salary behind its own permission",
        },
        body: {
          th: "เงินเดือนเห็นเฉพาะ Admin/HR ข้อมูลบัตรประชาชนและบัญชีธนาคารแยกสิทธิ์อีกชั้น",
          en: "Salary is Admin/HR-only; ID card and bank details sit behind a separate tier.",
        },
      },
      {
        title: { th: "วันลาตามกฎหมายแรงงาน", en: "Statutory leave" },
        body: {
          th: "ประเภทวันลาตามกฎหมาย วันหยุดชดเชย และวันหยุดนักขัตฤกษ์ อนุมัติจากมือถือ",
          en: "Statutory leave types, compensatory days and public holidays, approved from a phone.",
        },
      },
      {
        title: { th: "เวลาทำงาน", en: "Time and attendance" },
        body: {
          th: "บันทึกเข้า-ออกงาน ตั้งเวลาผ่อนผันการมาสายรายบริษัท",
          en: "Clock-in records with a per-company late grace period.",
        },
      },
      {
        title: { th: "ส่งต่อบัญชี", en: "Hand-off to accounting" },
        body: {
          th: "ปิดงวดแล้วได้ร่างสมุดรายวันเงินเดือนให้นักบัญชีตรวจ (สำหรับบริษัทในโมดูลบัญชี)",
          en: "Closing a run drafts the payroll journal for the accountant (for companies on Accounting).",
        },
      },
    ],
    plan: {
      th: "เงินเดือนใช้ได้ทุกแพ็กเกจ จำนวนพนักงานในระบบดูได้ในตารางเปรียบเทียบแพ็กเกจ",
      en: "Payroll is in every plan. Employee limits per plan are in the plan comparison table.",
    },
    faq: [
      {
        q: {
          th: "เพดานประกันสังคมเปลี่ยน ต้องรออัปเดตไหม?",
          en: "If the social security cap changes, do I wait for an update?",
        },
        a: {
          th: "ไม่ต้อง เพดานค่าจ้างตั้งค่าได้เองในระบบ",
          en: "No — the wage cap is a setting you can change yourself.",
        },
      },
      {
        q: {
          th: "นำเข้าข้อมูลเงินเดือนเดิมได้ไหม?",
          en: "Can I import past payroll?",
        },
        a: {
          th: "ได้ ใช้แม่แบบ Excel นำเข้าประวัติเงินเดือน หรือให้ทีมเราช่วย",
          en: "Yes, with an Excel import template, or with our team's help.",
        },
      },
    ],
    related: ["thai-tax", "security", "mobile"],
    modules: ["people"],
  },
  {
    key: "sales-channels",
    module: "commerce",
    keyword: {
      th: "เชื่อมต่อ Shopify LINE SHOPPING ออเดอร์ออนไลน์",
      en: "Shopify and LINE SHOPPING order integration",
    },
    seoTitle: {
      th: "เชื่อม Shopify และ LINE SHOPPING ตัดสต็อกคลังเดียว | Tonbab",
      en: "Shopify & LINE SHOPPING Order Sync, One Stock Ledger | Tonbab",
    },
    metaDescription: {
      th: "ดึงออเดอร์ Shopify และ LINE SHOPPING เข้าระบบเดียว จองขนส่ง Flash และ DHL กระทบยอดเงินโอนจากมาร์เก็ตเพลส ส่วน Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้ รออนุมัติจากแพลตฟอร์ม",
      en: "Pull Shopify and LINE SHOPPING orders into one system, book Flash and DHL, and match marketplace payouts. Shopee, Lazada and TikTok Shop are coming soon, awaiting platform approval.",
    },
    eyebrow: {
      th: "Commerce · มาร์เก็ตเพลสและขนส่ง",
      en: "Commerce · Marketplaces and shipping",
    },
    h1: {
      th: "ออเดอร์จากทุกร้านออนไลน์ ตัดสต็อกจากคลังเดียว",
      en: "Every online shop's orders, one stock ledger",
    },
    lede: {
      th: "เชื่อมร้าน Shopify และ LINE SHOPPING ตรงกับ Tonbab แพ็ก จองขนส่ง และกระทบยอดเงินโอนได้ในระบบเดียวกับสต็อกและบัญชี ส่วน Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้",
      en: "Connect Shopify and LINE SHOPPING shops directly, then pack, book couriers and match payouts in the same system as your stock and books. Shopee, Lazada and TikTok Shop are coming soon.",
    },
    answer: {
      th: "Tonbab Commerce ดึงออเดอร์จาก Shopify, LINE SHOPPING และเว็บไซต์ร้านค้า Khao Pad เข้าท่อเดียวกัน ทุกออเดอร์ตัดสต็อกจากคลังเดียวกับ POS และโรงงาน การเชื่อมต่อ Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม",
      en: "Tonbab Commerce pulls Shopify, LINE SHOPPING and Khao Pad web store orders into one pipeline. Every order uses the same stock ledger as the POS and factory. Shopee, Lazada and TikTok Shop connections are coming soon, awaiting platform approval.",
    },
    visual: "channels",
    statusRows: [
      {
        name: "Shopee",
        group: { th: "มาร์เก็ตเพลส", en: "Marketplace" },
        state: "soon",
        note: {
          th: "ใกล้เปิดให้ใช้ · รออนุมัติจากแพลตฟอร์ม",
          en: "Coming soon · awaiting platform approval",
        },
      },
      {
        name: "Lazada",
        group: { th: "มาร์เก็ตเพลส", en: "Marketplace" },
        state: "soon",
        note: {
          th: "ใกล้เปิดให้ใช้ · รออนุมัติจากแพลตฟอร์ม",
          en: "Coming soon · awaiting platform approval",
        },
      },
      {
        name: "Shopify",
        group: { th: "ร้านออนไลน์", en: "Online store" },
        state: "live",
        note: { th: "ดึงออเดอร์", en: "Order import" },
      },
      {
        name: "LINE SHOPPING",
        group: { th: "ร้านออนไลน์", en: "Online store" },
        state: "live",
        note: { th: "ดึงออเดอร์", en: "Order import" },
      },
      {
        name: {
          th: "เว็บไซต์ร้านค้า Khao Pad",
          en: "Khao Pad web store",
        },
        group: { th: "ร้านออนไลน์", en: "Online store" },
        state: "live",
        note: {
          th: "ออเดอร์และการคืนเงิน · ส่งสต็อกและเลขพัสดุกลับ · ใบสำคัญรายวัน",
          en: "Orders and refunds · stock and tracking sent back · daily voucher",
        },
      },
      {
        name: "Flash Express · DHL eCommerce",
        group: { th: "จองขนส่ง", en: "Courier booking" },
        state: "live",
      },
      {
        name: "TikTok Shop",
        group: { th: "มาร์เก็ตเพลส", en: "Marketplace" },
        state: "soon",
        note: {
          th: "ใกล้เปิดให้ใช้ · รออนุมัติจากแพลตฟอร์ม",
          en: "Coming soon · awaiting platform approval",
        },
      },
      {
        name: "LINE OA · Messenger · Instagram",
        group: { th: "แชท", en: "Chat" },
        state: "live",
        note: {
          th: "ดูหน้ากล่องแชทรวม",
          en: "See the shared chat inbox page",
        },
      },
    ],
    highlights: [
      {
        title: {
          th: "ออเดอร์เข้ามาเอง",
          en: "Orders arrive by themselves",
        },
        body: {
          th: "เชื่อม Shopify และ LINE SHOPPING ครั้งเดียว ออเดอร์ใหม่เข้าศูนย์ออเดอร์เดียวกับ POS แบบไม่ซ้ำ พร้อมจับคู่ SKU และลูกค้า",
          en: "Connect Shopify and LINE SHOPPING once; new orders land in the same order hub as the POS, never duplicated, with SKU and customer matching.",
        },
      },
      {
        title: {
          th: "ส่งสต็อกกลับตามกฎ (เร็ว ๆ นี้)",
          en: "Stock push by your rules (coming soon)",
        },
        body: {
          th: "กฎส่งยอดคงเหลือกลับร้าน Shopee และ Lazada รายร้าน เช่น กันสต็อกไว้บางส่วน จะใช้ได้เมื่อแพลตฟอร์มอนุมัติการเชื่อมต่อ",
          en: "Per-shop rules for pushing available stock back to Shopee and Lazada — for example holding a buffer — will be available once the platforms approve the connection.",
        },
      },
      {
        title: {
          th: "แพ็ก ถ่ายวิดีโอ ส่งมอบ",
          en: "Pack, record, hand over",
        },
        body: {
          th: "สถานีแพ็กสแกนตรวจของ พิมพ์ใบปะหน้า อัดวิดีโอการแพ็กไว้เป็นหลักฐาน และสแกนส่งมอบให้ขนส่ง",
          en: "The pack station scans to verify, prints the label, records a packing video as proof and scans the courier handover.",
        },
      },
      {
        title: { th: "จองขนส่งในระบบ", en: "Book couriers in Tonbab" },
        body: {
          th: "จอง Flash Express และ DHL eCommerce จากออเดอร์ด้วยที่อยู่ไทยแบบมีโครงสร้าง และแจ้งลูกค้าทาง LINE เมื่อส่งของ",
          en: "Book Flash Express and DHL eCommerce from the order with a structured Thai address, and message the customer on LINE when it ships.",
        },
      },
      {
        title: {
          th: "เงินโอนตรงกับบัญชี",
          en: "Payouts that reconcile",
        },
        body: {
          th: "จับคู่เงินโอนจากมาร์เก็ตเพลสและเงิน COD กับรายการเงินเข้าธนาคาร แล้วลงบัญชีพร้อมค่าธรรมเนียมและภาษีซื้อ",
          en: "Match marketplace payouts and COD remittances to bank deposits, then post them to the ledger with fees and input VAT.",
        },
      },
      {
        title: {
          th: "เว็บไซต์ร้านค้าของคุณเอง (Khao Pad)",
          en: "Your own web store (Khao Pad)",
        },
        body: {
          th: "ร้านที่ใช้เว็บ Khao Pad ออเดอร์และการคืนเงินเข้า Tonbab เอง สต็อกและเลขพัสดุส่งกลับไปที่เว็บ ยอดขายเว็บลงบัญชีเป็นใบสำคัญรายวันพร้อม VAT ขาย และ VAT ของการคืนเงินลงวันที่คืนจริง",
          en: "For stores on Khao Pad, orders and refunds flow into Tonbab, stock and tracking numbers go back to the site, and web sales post as one daily voucher with output VAT. Refund VAT books on the day of the refund.",
        },
      },
    ],
    plan: {
      th: "Shopify, LINE SHOPPING และ Khao Pad รวมอยู่ในทุกแพ็กเกจ ทุกแบรนด์ได้ทุกช่องทางขายและมีร้านค้าได้ไม่จำกัด (แบรนด์เพิ่ม ฿5,000/ปี) Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้",
      en: "Shopify, LINE SHOPPING and Khao Pad are included on every plan: every brand gets every sales channel with unlimited stores (extra brand ฿5,000/yr). Shopee, Lazada and TikTok Shop are coming soon.",
    },
    faq: [
      {
        q: {
          th: "Tonbab ส่งยอดสต็อกกลับไป Shopee/Lazada ได้หรือยัง?",
          en: "Does Tonbab push stock back to Shopee/Lazada?",
        },
        a: {
          th: "ยังใช้ไม่ได้ การเชื่อมต่อ Shopee และ Lazada ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม ส่วน Shopify และ LINE SHOPPING ตอนนี้เป็นการดึงออเดอร์เข้ามา",
          en: "Not yet. The Shopee and Lazada connections are coming soon, awaiting platform approval. Shopify and LINE SHOPPING currently bring orders in.",
        },
      },
      {
        q: {
          th: "รองรับ TikTok Shop ไหม?",
          en: "Do you support TikTok Shop?",
        },
        a: {
          th: "ยังใช้ไม่ได้ ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม",
          en: "Not yet. It is coming soon, awaiting platform approval.",
        },
      },
      {
        q: {
          th: "ตอบแชทลูกค้าใน Shopee/Lazada ได้ไหม?",
          en: "Can I answer Shopee/Lazada chats?",
        },
        a: {
          th: "แชท Shopee ยังทำไม่ได้ เพราะ Shopee ปิด API แชทสำหรับแอปภายนอก ส่วนแชท Lazada ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม",
          en: "Not Shopee: Shopee has closed its chat API to third-party apps. Lazada chat is coming soon, awaiting platform approval.",
        },
      },
      {
        q: {
          th: "จองขนส่งเจ้าไหนได้บ้าง?",
          en: "Which couriers can I book?",
        },
        a: {
          th: "วันนี้จอง Flash Express และ DHL eCommerce ได้จาก Tonbab",
          en: "Today you can book Flash Express and DHL eCommerce from Tonbab.",
        },
      },
    ],
    related: ["omnichannel-chat", "kiosk", "inventory"],
    modules: ["commerce"],
  },
  {
    key: "omnichannel-chat",
    module: "commerce",
    keyword: {
      th: "รวมแชท LINE OA Facebook Instagram",
      en: "Shared inbox for LINE OA, Messenger and Instagram",
    },
    seoTitle: {
      th: "รวมแชท LINE OA Facebook Instagram ในกล่องเดียว | Tonbab",
      en: "One Inbox for LINE OA, Messenger and Instagram | Tonbab",
    },
    metaDescription: {
      th: "ตอบแชทลูกค้าจาก LINE OA, Messenger และ Instagram ในกล่องเดียว มอบหมายคนดูแล โน้ตภายใน ข้อความตอบกลับสำเร็จรูป ตอบอัตโนมัติ LINE และจัดการ Rich menu เห็นออเดอร์ลูกค้าข้างแชท",
      en: "Answer LINE OA, Messenger and Instagram chats in one inbox — assignment, internal notes, saved replies, LINE auto-reply and rich menus — with the customer's orders beside the chat.",
    },
    eyebrow: {
      th: "Commerce · กล่องแชทรวม",
      en: "Commerce · Shared chat inbox",
    },
    h1: {
      th: "ทุกแชทลูกค้า ตอบจากที่เดียว",
      en: "Every customer chat, answered from one place",
    },
    lede: {
      th: "ทีมขายและแอดมินเห็นแชทเดียวกัน รู้ว่าใครดูแลอยู่ ตอบด้วยข้อความสำเร็จรูป และเห็นออเดอร์กับข้อมูลลูกค้าข้างบทสนทนา",
      en: "Sales and admins share one inbox, see who owns each chat, reply with saved answers and have the customer's orders right beside the conversation.",
    },
    answer: {
      th: "กล่องแชทรวมของ Tonbab รับข้อความจาก LINE OA, Facebook Messenger และ Instagram DM มาไว้ที่เดียว มอบหมายแชทให้พนักงาน เขียนโน้ตภายใน ติดตามเป็นเรื่องแบบง่าย ใช้ข้อความตอบกลับสำเร็จรูปพร้อมไฟล์แนบ ตั้งข้อความตอบอัตโนมัติและ Rich menu ของ LINE OA และสร้างลีด CRM จากแชทใหม่ให้อัตโนมัติ ใช้ได้ทั้งบนมือถือและคอมพิวเตอร์ เปิดได้จากปุ่มแชทลอยในทุกหน้า",
      en: "Tonbab's shared inbox brings LINE OA, Facebook Messenger and Instagram DMs into one place. Assign chats to staff, keep internal notes, track light tickets, answer with saved replies (files included), set LINE OA auto-replies and rich menus, and have new chats create CRM leads automatically. It works on phones and desktops and opens from a floating chat button on every page.",
    },
    visual: "chat",
    highlights: [
      {
        title: { th: "ทุกช่องทางในกล่องเดียว", en: "Every channel, one inbox" },
        body: {
          th: "LINE OA (หลายบัญชีได้) Messenger และ Instagram ตอบกลับได้จาก Tonbab พร้อมตัวจับเวลาหน้าต่าง 24 ชั่วโมงของแพลตฟอร์ม",
          en: "LINE OA (several accounts), Messenger and Instagram, answered from Tonbab, with a timer for the platforms' 24-hour reply window.",
        },
      },
      {
        title: { th: "มอบหมายและโน้ตภายใน", en: "Assignment and notes" },
        body: {
          th: "กำหนดคนดูแลแต่ละแชท เขียนโน้ตที่ลูกค้าไม่เห็น และปิดเรื่องเมื่อจัดการเสร็จ ไม่มีแชทตกหล่น",
          en: "Assign an owner per chat, write notes the customer never sees, and close the thread when it's done — nothing falls through.",
        },
      },
      {
        title: { th: "ข้อความตอบกลับสำเร็จรูป", en: "Saved replies" },
        body: {
          th: "คลังคำตอบพร้อมคีย์ลัด หมวดหมู่ ไฟล์แนบ การอนุมัติก่อนใช้ และสถิติการใช้งาน มีชุดเริ่มต้นภาษาไทยให้ทันที",
          en: "A library of answers with shortcuts, categories, attachments, approval before use and usage stats — with Thai starter replies included.",
        },
      },
      {
        title: { th: "ตอบอัตโนมัติ LINE OA", en: "LINE OA auto-reply" },
        body: {
          th: "ข้อความทักทาย กฎคำค้นที่เข้าใจภาษาไทย ข้อความนอกเวลาทำการ และส่งต่อให้คนตอบเมื่อลูกค้าต้องการ",
          en: "Greetings, Thai-aware keyword rules, an away message, and a hand-over to a person when the customer needs one.",
        },
      },
      {
        title: { th: "จัดการ Rich menu", en: "Rich menu manager" },
        body: {
          th: "ออกแบบ Rich menu ของ LINE OA แบบหลายแท็บ แสดงตามกลุ่มลูกค้า และดูสถิติการกด",
          en: "Build multi-tab LINE OA rich menus, show different menus to different customers and see tap analytics.",
        },
      },
      {
        title: { th: "แชทกลายเป็นลีด", en: "Chats become leads" },
        body: {
          th: "แชทใหม่จาก LINE OA หรือเพจ Facebook/Instagram สร้างลีดใน CRM ให้เอง พร้อมบอกว่าลูกค้าทักมาทางบัญชีไหน และให้ AI อ่านแชทช่วยกรอกเบอร์ บริษัท และจังหวัด",
          en: "New LINE OA or Facebook/Instagram chats create CRM leads automatically, tagged with the account the customer wrote to — and AI can read the chat to fill phone, company and province.",
        },
      },
      {
        title: { th: "ไล่ตอบแชทได้เร็วขึ้น", en: "Faster to work through" },
        body: {
          th: "แท็บ ของฉัน / ยังไม่มอบหมาย / ทั้งหมด พร้อมจำนวน รายการแชทกระชับ แถบข้อมูลลูกค้าด้านขวา (ออเดอร์ CRM แชทเก่า) และคีย์ลัด เช่น J/K เลื่อนแชท R ตอบ N เขียนโน้ต",
          en: "Mine / Unassigned / All tabs with counts, a compact list, a details rail with the customer's orders, CRM record and past chats, and shortcuts such as J/K to move, R to reply and N for a note.",
        },
      },
      {
        title: {
          th: "เห็นรูปและไฟล์ที่ลูกค้าส่ง",
          en: "See the photos and files customers send",
        },
        body: {
          th: "รูป วิดีโอ เสียง และไฟล์จาก LINE เก็บไว้ในระบบและเปิดดูในแชทได้ พร้อมรูปโปรไฟล์ LINE ของลูกค้าและสมาชิกในกลุ่ม จำได้ทันทีว่าคุยกับใคร",
          en: "Images, videos, voice and files sent on LINE are stored and open right in the chat, with the customer's LINE profile picture (group members too), so you know who you're talking to.",
        },
      },
    ],
    plan: {
      th: "แชท LINE OA, Messenger และ Instagram เป็นส่วนหนึ่งของ Commerce ในทุกแพ็กเกจ แชท Lazada และ TikTok Shop ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม ฟีเจอร์ AI ใช้เครดิต AI รายเดือนของแพ็กเกจ",
      en: "LINE OA, Messenger and Instagram chat are part of Commerce on every plan. Lazada and TikTok Shop chat are coming soon, awaiting platform approval. AI features use the plan's monthly AI credits.",
    },
    faq: [
      {
        q: {
          th: "เชื่อม LINE OA หลายบัญชีได้ไหม?",
          en: "Can I connect several LINE OA accounts?",
        },
        a: {
          th: "ได้ แต่ละแชทแสดงว่ามาจากบัญชีไหน และลีดที่สร้างจากแชทก็บันทึกบัญชีต้นทางไว้ด้วย",
          en: "Yes. Each chat shows which account it came from, and leads created from chats record the source account too.",
        },
      },
      {
        q: {
          th: "ทักลูกค้าก่อนได้ไหม?",
          en: "Can we message customers first?",
        },
        a: {
          th: "ตามกฎของแพลตฟอร์ม เช่น หน้าต่าง 24 ชั่วโมงของ Meta ระบบแสดงเวลาที่เหลือ และไม่แสดงว่าส่งสำเร็จถ้าแพลตฟอร์มไม่ยอมให้ส่ง",
          en: "Within each platform's rules, such as Meta's 24-hour window. Tonbab shows the time left and never marks a message as sent when the platform refuses it.",
        },
      },
      {
        q: {
          th: "ผูกแชทกับลูกค้าที่มีอยู่แล้วใน CRM ได้ไหม?",
          en: "Can I link a chat to an existing CRM customer?",
        },
        a: {
          th: "ได้ ค้นหาลีด บริษัท ผู้ติดต่อ หรือลูกค้าที่มีอยู่แล้วแล้วผูกกับแชทได้ และเห็นประวัติลีด ดีล และการซื้อข้างบทสนทนาตามสิทธิ์ของคุณ แชทใหม่ยังสร้างลีดให้อัตโนมัติด้วย",
          en: "Yes. Search existing leads, companies, contacts or customers and link one to the chat, then see its lead, deal and purchase history beside the conversation, within your permissions. New chats still create leads automatically.",
        },
      },
      {
        q: {
          th: "แชท TikTok ล่ะ?",
          en: "What about TikTok chat?",
        },
        a: {
          th: "ยังใช้ไม่ได้ ใกล้เปิดให้ใช้ โดยรออนุมัติจากแพลตฟอร์ม",
          en: "Not yet. It is coming soon, awaiting platform approval.",
        },
      },
    ],
    related: ["sales-channels", "members-loyalty", "crm-lead-campaigns"],
    modules: ["commerce", "crm"],
  },
  {
    key: "members-loyalty",
    module: "commerce",
    keyword: {
      th: "ระบบสมาชิกร้านค้า",
      en: "Customer membership system",
    },
    seoTitle: {
      th: "ระบบสมาชิกร้านค้า สมัครผ่าน LINE บัตรสมาชิก QR แคมเปญ | Tonbab",
      en: "Customer Membership for Thai Shops — LINE Sign-up, Member Card, Campaign QR | Tonbab",
    },
    metaDescription: {
      th: "ให้ลูกค้าสมัครสมาชิกด้วย LINE หรืออีเมล ได้บัตรสมาชิกพร้อมเลขสมาชิก สแกนที่ POS ทำแคมเปญ QR วัดผลถึงออเดอร์แรก แบบฟอร์มรับรูปและไฟล์ และรวมลูกค้าซ้ำ",
      en: "Customers join with LINE or email and get a member card with a member number, scanned at the POS. Run campaign QR codes measured to the first order, build forms with photo and file upload, and merge duplicate customers.",
    },
    eyebrow: {
      th: "Commerce · สมาชิกและแคมเปญ",
      en: "Commerce · Members and campaigns",
    },
    h1: {
      th: "สมาชิกร้านค้า ที่ต่อกับ POS และออเดอร์จริง",
      en: "A membership programme wired to your POS and orders",
    },
    lede: {
      th: "ลูกค้าสมัครด้วย LINE หรืออีเมลในไม่กี่วินาที ร้านรู้ว่าใครซื้ออะไร มาจากแคมเปญไหน และคุยต่อได้ทาง LINE",
      en: "Customers join with LINE or email in seconds, and you know who bought what, which campaign brought them in, and can keep talking on LINE.",
    },
    answer: {
      th: "ระบบสมาชิกของ Tonbab ให้ลูกค้าสมัครผ่านหน้าสมาชิกของร้าน (/m/ชื่อร้าน) ด้วย LINE หรือรหัสทางอีเมล พร้อมความยินยอมตาม PDPA ได้บัตรสมาชิกดิจิทัลพร้อมเลขสมาชิกที่มีเลขตรวจสอบ พนักงานสแกนหรือค้นด้วยเบอร์โทรที่ POS ร้านทำแคมเปญด้วยลิงก์และโปสเตอร์ QR ที่วัดผลถึงออเดอร์แรก สร้างแบบฟอร์มที่รับรูป วิดีโอ และไฟล์ ดูสถิติการตลาด และรวมข้อมูลลูกค้าซ้ำโดยมี AI ช่วยแนะนำ นอกจากนี้ยังมีแต้มสะสม ของรางวัลและคูปอง ระดับสมาชิก และโปรแกรมชวนเพื่อน",
      en: "Tonbab Members gives your shop a member page (/m/your-shop) where customers join with LINE or an emailed code, with PDPA consent. They get a digital member card with a check-digit member number that staff scan, or look up by phone, at the POS. Run campaigns with tracked links and QR posters measured to the first order, build forms that accept photos, videos and files, read marketing analytics, and merge duplicate customers with AI suggestions. It also has points, rewards and coupons, member tiers and referrals.",
    },
    visual: "members",
    highlights: [
      {
        title: {
          th: "สมัครด้วย LINE หรืออีเมล",
          en: "Join with LINE or email",
        },
        body: {
          th: "หน้าสมาชิกของร้านเอง ลูกค้าเข้าด้วย LINE หรือรหัส 6 หลักทางอีเมล ไม่ต้องจำรหัสผ่าน เก็บความยินยอมแยกเรื่องติดต่อและการตลาด",
          en: "Your own member page: customers sign in with LINE or a 6-digit email code — no password — with separate contact and marketing consent.",
        },
      },
      {
        title: { th: "บัตรสมาชิกและเลขสมาชิก", en: "Member card and number" },
        body: {
          th: "บัตรดิจิทัลพร้อม QR เลขสมาชิกมีรหัสประเทศและเลขตรวจสอบ เลขเดิมยังอยู่แม้รวมข้อมูลลูกค้าซ้ำ",
          en: "A digital card with a QR code; the member number carries a country prefix and check digit, and survives a duplicate merge.",
        },
      },
      {
        title: {
          th: "แต้ม ของรางวัล และระดับสมาชิก",
          en: "Points, rewards and tiers",
        },
        body: {
          th: "ตั้งกติกาสะสมแต้ม แลกของรางวัลและคูปอง แบ่งระดับสมาชิก และให้สมาชิกชวนเพื่อนได้",
          en: "Set how points are earned, offer rewards and coupons, group members into tiers and let them refer friends.",
        },
      },
      {
        title: { th: "สแกนที่ POS", en: "Scan at the POS" },
        body: {
          th: "แคชเชียร์สแกนบัตรหรือค้นด้วยเบอร์โทร ยอดขายผูกกับสมาชิกทันที และชวนลูกค้าที่ยังไม่เป็นสมาชิกให้สมัครได้",
          en: "Cashiers scan the card or search by phone so the sale is tied to the member, and can invite non-members to join.",
        },
      },
      {
        title: { th: "แคมเปญ QR วัดผลได้", en: "Campaign QR you can measure" },
        body: {
          th: "สร้างลิงก์ติดตามและโปสเตอร์ QR ขนาด A4/A5 ต่อแคมเปญ เห็นตั้งแต่สแกน สมัคร จนถึงออเดอร์แรก",
          en: "Tracked links and A4/A5 QR posters per campaign, followed from scan to sign-up to first order.",
        },
      },
      {
        title: {
          th: "แบบฟอร์มรับรูปและไฟล์",
          en: "Forms with photo and file upload",
        },
        body: {
          th: "สร้างแบบฟอร์มสำหรับสมาชิก เช่น ลงทะเบียนรับประกันหรือส่งรีวิว รับรูป วิดีโอ และเอกสารได้",
          en: "Build member forms — warranty registration, review submissions — that accept photos, videos and documents.",
        },
      },
      {
        title: {
          th: "ลูกค้าคนเดียว ไม่ซ้ำ",
          en: "One customer, no duplicates",
        },
        body: {
          th: "ทำความสะอาดเบอร์โทร หาลูกค้าซ้ำโดยมี AI ช่วยแนะนำ รวมข้อมูลพร้อมย้ายความยินยอมและประวัติ และให้พนักงานยืนยันเมื่อเบอร์สมัครตรงกับลูกค้าเดิม",
          en: "Clean phone numbers, find duplicates with AI suggestions, merge with consents and history moved, and have staff confirm when a sign-up matches an existing customer.",
        },
      },
      {
        title: {
          th: "รวมและชวนเป็นสมาชิกจากรายชื่อ",
          en: "Merge and invite from the list",
        },
        body: {
          th: "เลือกสองรายชื่อแล้วรวมได้ทันที ค้นลูกค้าคนไหนก็ได้มารวม แม้ชื่อไม่ตรงกันหรือเป็นชื่อในแชท ประวัติ ความยินยอม และเลขสมาชิกเดิมยังอยู่ครบ และส่งลิงก์หรือ QR ชวนลูกค้าที่ยังไม่เป็นสมาชิกได้ ระบบไม่ส่งเองจนกว่าคุณกดส่ง",
          en: "Select two records and merge them, or search any customer to merge, even with a different or chat name. History, consents and the member number are kept. Invite non-members with a link or QR; nothing is sent until you send it.",
        },
      },
    ],
    plan: {
      th: "สะสมแต้มและบัตรสมาชิกมีในทุกแพ็กเกจ ตามจำนวนสมาชิกของแพ็กเกจ (500 / 5,000 / 50,000 / ตามตกลง) Standard เพิ่มระดับสมาชิก คูปอง และแนะนำเพื่อน ส่วน Business เพิ่มเส้นทางลูกค้าอัตโนมัติ กลุ่มลูกค้า และบรอดแคสต์ ฟีเจอร์ AI ใช้เครดิต AI รายเดือน",
      en: "Points and member cards are on every plan, within the plan's member count (500 / 5,000 / 50,000 / as agreed). Standard adds tiers, coupons and referrals; Business adds journeys, segments and broadcasts. AI suggestions use the monthly AI credits.",
    },
    faq: [
      {
        q: {
          th: "มีระบบสะสมแต้มและแลกของรางวัลไหม?",
          en: "Are there points and rewards?",
        },
        a: {
          th: "มี สมาชิกสะสมแต้ม แลกของรางวัลและคูปอง มีระดับสมาชิก และโปรแกรมชวนเพื่อน ตั้งค่าได้ใน Commerce",
          en: "Yes. Members earn points, redeem rewards and coupons, move up tiers and refer friends. You set it up in Commerce.",
        },
      },
      {
        q: {
          th: "ลูกค้าต้องโหลดแอปไหม?",
          en: "Do customers need to install an app?",
        },
        a: {
          th: "ไม่ต้อง หน้าสมาชิกเปิดในเบราว์เซอร์หรือใน LINE ได้ทันที",
          en: "No. The member page opens in the browser or inside LINE.",
        },
      },
      {
        q: {
          th: "ข้อมูลสมาชิกเป็นไปตาม PDPA ไหม?",
          en: "Does it handle PDPA consent?",
        },
        a: {
          th: "ระบบเก็บความยินยอมแยกเรื่องการติดต่อและการตลาด พร้อมหน้าข้อกำหนดและนโยบายความเป็นส่วนตัวของร้าน และย้ายความยินยอมไปด้วยเมื่อรวมลูกค้าซ้ำ",
          en: "It records contact and marketing consent separately, shows your shop's terms and privacy pages, and carries consents over when duplicates are merged.",
        },
      },
    ],
    related: ["pos", "omnichannel-chat", "crm-lead-campaigns"],
    modules: ["commerce"],
  },
  {
    key: "crm-lead-campaigns",
    module: "crm",
    keyword: {
      th: "แคมเปญลีดด้วย QR",
      en: "QR lead capture",
    },
    seoTitle: {
      th: "เก็บลีดด้วย QR ต่อเซลส์ ส่งเข้า CRM อัตโนมัติ ดูฟันเนล | Tonbab",
      en: "QR Lead Campaigns — Per-Rep QR, Auto-Routed Leads, Funnel | Tonbab",
    },
    metaDescription: {
      th: "สร้างแคมเปญเก็บลีดด้วยลิงก์และ QR ต่อเซลส์ ลูกค้ากรอกชื่อและเบอร์ ลีดเข้า CRM และส่งต่อให้เซลส์ตามเขตการขาย สแกนนามบัตรด้วย AI ดูฟันเนลจากสแกนถึงยอดปิด",
      en: "Run lead campaigns with links and per-rep QR codes. Visitors leave a name and phone, leads land in the CRM routed by territory, AI scans business cards, and a funnel runs from scan to won value.",
    },
    eyebrow: { th: "CRM · ลีดและแคมเปญ", en: "CRM · Leads and campaigns" },
    h1: {
      th: "จากบูธงานแฟร์ ถึงดีลที่ปิดได้ — วัดผลได้ทุกขั้น",
      en: "From trade-show booth to won deal — measured at every step",
    },
    lede: {
      th: "ลูกค้าสแกน QR กรอกชื่อและเบอร์ ลีดเข้า CRM ถึงมือเซลส์ที่ถูกคนทันที และผู้จัดการเห็นว่าแคมเปญไหนได้ยอดจริง",
      en: "A visitor scans a QR code and leaves a name and phone; the lead reaches the right salesperson in the CRM, and managers see which campaign actually sold.",
    },
    answer: {
      th: "แคมเปญลีดของ Tonbab CRM สร้างหน้าเก็บลีดสาธารณะที่เปิดจากลิงก์หรือ QR ลูกค้ากรอกชื่อและเบอร์โทร (บริษัท อีเมล และจังหวัดไม่บังคับ) พร้อมความยินยอม ไม่ต้องล็อกอิน เซลส์แต่ละคนมี QR ของตัวเองพิมพ์เป็นโปสเตอร์ A4/A5 ได้ ลีดถูกส่งต่ออัตโนมัติให้เจ้าของลูกค้าเดิม เจ้าของ QR หรือเซลส์ประจำเขตจังหวัด และฟันเนลแสดงตั้งแต่สแกน ลีด ลีดที่ผ่านการคัด ดีล จนถึงมูลค่าที่ปิดได้",
      en: "Tonbab CRM lead campaigns create a public lead page opened from a link or QR code. Visitors enter a name and phone (company, email and province optional) with consent — no login. Each salesperson can have their own QR, printable as A4/A5 posters. Leads route automatically to the existing account owner, the QR's owner or the province's territory rep, and a funnel shows scans, leads, qualified leads, deals and won value.",
    },
    visual: "leads",
    highlights: [
      {
        title: { th: "QR ต่อเซลส์", en: "A QR per salesperson" },
        body: {
          th: "แต่ละลิงก์มี QR ของตัวเอง ตั้งเป็น QR ประจำตัวเซลส์ได้ ดาวน์โหลด PNG/SVG หรือโปสเตอร์ A4/A5",
          en: "Every link has its own QR, can be set as a salesperson's QR, and downloads as PNG/SVG or an A4/A5 poster.",
        },
      },
      {
        title: { th: "กรอกง่าย ไม่ต้องล็อกอิน", en: "Short form, no login" },
        body: {
          th: "บังคับแค่ชื่อและเบอร์โทร ที่เหลือไม่บังคับ มีช่องยินยอมการติดต่อและการตลาดแยกกัน",
          en: "Only name and phone are required; the rest is optional, with separate contact and marketing consent.",
        },
      },
      {
        title: { th: "ส่งลีดถึงคนที่ใช่", en: "Leads reach the right rep" },
        body: {
          th: "ลีดไปหาเจ้าของลูกค้าเดิมก่อน ตามด้วยเจ้าของ QR เซลส์ประจำเขตจังหวัด หรือผู้รับผิดชอบหลัก ลีดสแปมถูกพักไว้ ไม่ถูกลบทิ้ง",
          en: "Leads go to the existing owner first, then the QR's owner, the province's territory rep or the default owner. Spam is held for review, never silently dropped.",
        },
      },
      {
        title: { th: "ฟันเนลถึงยอดปิด", en: "A funnel to won value" },
        body: {
          th: "สแกน → ลีด → ผ่านการคัด → ดีล → มูลค่าที่ปิดได้ แยกตามแคมเปญและตามลิงก์",
          en: "Scans → leads → qualified → deals → won value, per campaign and per link.",
        },
      },
      {
        title: { th: "สแกนนามบัตรด้วย AI", en: "AI business card scan" },
        body: {
          th: "ถ่ายนามบัตรหรือภาพหน้าจอแชท AI กรอกชื่อ บริษัท เบอร์ และอีเมลให้ ตรวจแล้วค่อยบันทึก ครั้งละ 1 เครดิต",
          en: "Snap a business card or a chat screenshot and AI fills name, company, phone and email for you to check before saving — 1 credit each.",
        },
      },
      {
        title: {
          th: "เขตการขายและการส่งต่องาน",
          en: "Territories and hand-over",
        },
        body: {
          th: "แบ่งเขตตามภาค จังหวัด อำเภอ หรือลูกค้าต่างประเทศ ลูกค้าทุกรายมีเซลส์ดูแลเสมอ เมื่อเซลส์ย้ายงาน โอนเขตและลูกค้าได้ในครั้งเดียว (Business ขึ้นไป หรือส่วนเสริมชุดทีมขายสำหรับ Standard)",
          en: "Territories by region, province, district or overseas customers; every customer always has a salesperson, and a hand-over moves territories and accounts in one go (Business and up, or the sales team pack add-on on Standard).",
        },
      },
    ],
    plan: {
      th: "แคมเปญลีดอยู่ใน CRM ทุกแพ็กเกจ (จำนวนลูกค้าตามขนาดแพ็กเกจ) ส่วนเขตการขายอยู่ใน Business ขึ้นไป การสแกนนามบัตรใช้เครดิต AI รายเดือน",
      en: "Lead campaigns are in CRM on every plan (customer counts follow the plan size); territories are on Business and up. Card scans use the monthly AI credits.",
    },
    faq: [
      {
        q: {
          th: "ลูกค้าต้องล็อกอิน LINE หรืออีเมลไหม?",
          en: "Do visitors need to log in with LINE or email?",
        },
        a: {
          th: "ไม่ต้อง กรอกชื่อและเบอร์โทรก็ส่งได้เลย ลดคนที่ทิ้งฟอร์มกลางทาง",
          en: "No. A name and phone number are enough, so fewer people abandon the form.",
        },
      },
      {
        q: {
          th: "ถ้าลูกค้าเป็นลูกค้าเดิมอยู่แล้วล่ะ?",
          en: "What if the visitor is already a customer?",
        },
        a: {
          th: "ลีดจะไปหาเซลส์ที่ดูแลลูกค้ารายนั้นอยู่ก่อน ไม่ไปหาเจ้าของ QR ทีมขายจึงไม่แย่งลูกค้ากัน",
          en: "The lead goes to the salesperson who already owns that customer before the QR's owner, so reps don't fight over accounts.",
        },
      },
      {
        q: {
          th: "ต่างจากแคมเปญสมาชิกใน Commerce อย่างไร?",
          en: "How is this different from member campaigns in Commerce?",
        },
        a: {
          th: "แคมเปญลีดใช้กับงานขาย B2B ผลลัพธ์คือลีดและดีลใน CRM ส่วนแคมเปญสมาชิกใช้กับลูกค้าหน้าร้าน ผลลัพธ์คือสมาชิกและออเดอร์",
          en: "Lead campaigns serve B2B selling and produce CRM leads and deals; member campaigns serve retail customers and produce members and orders.",
        },
      },
    ],
    related: ["egp-tender-leads", "omnichannel-chat", "members-loyalty"],
    modules: ["crm"],
  },
  {
    key: "egp-tender-leads",
    module: "crm",
    keyword: {
      th: "งานประมูลภาครัฐ e-GP",
      en: "Thai government tender (e-GP) leads",
    },
    seoTitle: {
      th: "ติดตามงานประมูลภาครัฐ e-GP ทุกวัน เข้า CRM อัตโนมัติ | Tonbab",
      en: "Thai e-GP Government Tender Leads, Daily in Your CRM | Tonbab",
    },
    metaDescription: {
      th: "เลือกหน่วยงานและคำค้น ระบบอ่านประกาศจัดซื้อจัดจ้างภาครัฐ e-GP ของกรมบัญชีกลางทุกวัน ไฮไลต์งานที่ตรงกับธุรกิจ กดเดียวสร้างดีลใน CRM พร้อมสรุปทางอีเมลวันละครั้ง",
      en: "Tonbab reads Thai e-GP procurement announcements daily for your agencies and keywords, highlights matches, turns one into a CRM deal in a click and emails a digest.",
    },
    eyebrow: { th: "CRM · งานประมูลภาครัฐ", en: "CRM · Government tenders" },
    h1: {
      th: "งานประมูล e-GP เข้ามาให้ทุกเช้า",
      en: "e-GP tenders in your pipeline every morning",
    },
    lede: {
      th: "สำหรับธุรกิจที่ขายให้ภาครัฐ ไม่ต้องเปิดเว็บไซต์ e-GP ไล่ดูเองทุกวันอีกต่อไป",
      en: "For businesses that sell to government — no more checking the e-GP site by hand every day.",
    },
    answer: {
      th: "ฟีเจอร์งานประมูล e-GP ของ Tonbab อ่านประกาศจัดซื้อจัดจ้างจากระบบ e-GP ของกรมบัญชีกลางทุกวันตามหน่วยงานที่เลือก ไฮไลต์ประกาศที่ตรงคำค้นของบริษัท แสดงประกาศที่ไม่ตรงด้วยเพื่อหาคำค้นที่ลืมใส่ กดเดียวสร้างดีลใน CRM และส่งสรุปทางอีเมลวันละครั้ง",
      en: "Tonbab's e-GP feature reads procurement announcements from the Comptroller General's Department e-GP system every day for the agencies you choose, highlights those matching your keywords, still shows non-matches so you can spot missing keywords, creates a CRM deal in one click and emails one daily digest.",
    },
    visual: "egp",
    highlights: [
      {
        title: {
          th: "เลือกหน่วยงานและคำค้น",
          en: "Choose agencies and keywords",
        },
        body: {
          th: "ตั้งหน่วยงานที่สนใจและคำค้นของบริษัทครั้งเดียว ระบบทำงานทุกวัน",
          en: "Set the agencies and your keywords once; it runs every day.",
        },
      },
      {
        title: { th: "ไฮไลต์ที่ตรงงาน", en: "Matches highlighted" },
        body: {
          th: "ประกาศที่ตรงคำค้นถูกเน้น ประกาศอื่นยังดูได้ ไม่พลาดคำที่ลืมใส่",
          en: "Matches stand out; the rest stay visible so you never miss a forgotten keyword.",
        },
      },
      {
        title: { th: "กดเดียวเข้าไปป์ไลน์", en: "One click to the pipeline" },
        body: {
          th: "เปลี่ยนประกาศเป็นดีลใน CRM พร้อมหน่วยงานและลิงก์ประกาศ",
          en: "Turn an announcement into a CRM deal with the agency and link attached.",
        },
      },
      {
        title: { th: "สรุปวันละครั้ง", en: "One digest a day" },
        body: {
          th: "อีเมลสรุปวันละครั้ง ไม่แจ้งเตือนรบกวนทีละประกาศ",
          en: "A single daily email instead of a ping per announcement.",
        },
      },
    ],
    plan: {
      th: "งานประมูล e-GP มีในแพ็กเกจ Business และ Enterprise ส่วน Standard ซื้อเป็นบริการเสริมได้",
      en: "e-GP tender leads come with Business and Enterprise, and are an add-on for Standard.",
    },
    faq: [
      {
        q: { th: "ข้อมูลมาจากไหน?", en: "Where does the data come from?" },
        a: {
          th: "จากประกาศสาธารณะในระบบ e-GP ของกรมบัญชีกลาง",
          en: "From the public announcements in the Comptroller General's Department e-GP system.",
        },
      },
    ],
    related: ["crm-lead-campaigns", "mobile", "security"],
    modules: ["crm"],
  },
  {
    key: "line",
    module: "people",
    keyword: {
      th: "ใช้ระบบ ERP ผ่าน LINE",
      en: "Use your ERP from LINE",
    },
    seoTitle: {
      th: "ใช้ Tonbab ผ่าน LINE เมนูตามหน้าที่ อนุมัติ ลางาน เช็กสต็อก | Tonbab",
      en: "Tonbab on LINE: A Menu per Role, Approvals, Leave, Stock | Tonbab",
    },
    metaDescription: {
      th: "เชื่อมบัญชีกับ LINE @tonbab แล้วได้เมนูตามหน้าที่ ดูงานของฉันและรออนุมัติ ลางาน เช็กสต็อกในแชต และส่งรูปบิลเพื่อเบิกค่าใช้จ่าย",
      en: "Link your account to @tonbab on LINE for a menu that fits your role: see your work and approvals, request leave, check stock in chat and send bill photos to claim.",
    },
    eyebrow: {
      th: "ทั้งระบบ · ใช้ผ่าน LINE",
      en: "Platform · On LINE",
    },
    h1: {
      th: "เมนู LINE ตามหน้าที่ของแต่ละคน",
      en: "A LINE menu for each role, linked in one tap",
    },
    lede: {
      th: "เจ้าของและทีมดูงาน รออนุมัติ ลางาน และเช็กสต็อกได้ในแชต @tonbab และส่งรูปบิลเข้ามาเบิกได้",
      en: "Owners and staff see their work and approvals, request leave and check stock in the @tonbab chat, and send bill photos to claim.",
    },
    answer: {
      th: "Tonbab ใช้ผ่าน LINE ได้ด้วยบัญชีทางการ @tonbab เชื่อมบัญชีใน LINE แล้วเลือกบริษัท เมนูด้านล่างแชตจะเปลี่ยนตามหน้าที่และสิทธิ์ของคุณ งานของฉัน รออนุมัติ ลางาน และเช็กสต็อกตอบในแชต ปุ่มอื่นเปิดหน้าใน Tonbab และส่งรูปหรือ PDF บิลเพื่อไปตรวจและส่งเบิกได้",
      en: "Tonbab works on LINE through the official account @tonbab. Link your account inside LINE and pick your companies, and the menu under the chat changes to fit your role and permissions. My work, approvals, leave and stock answer in the chat, other tiles open the page in Tonbab, and a bill photo or PDF can be sent in to check and claim.",
    },
    visual: "line",
    ai: true,
    highlights: [
      {
        title: { th: "เมนูตามหน้าที่", en: "A menu per role" },
        body: {
          th: "เจ้าของกิจการ ฝ่ายขาย บัญชี จัดซื้อ คลังสินค้า ผลิต บุคคล หน้าร้าน และพนักงาน มีเมนูของตัวเองพร้อมแท็บ แสดงตามสิทธิ์",
          en: "Owner, sales, accounting, purchasing, warehouse, production, HR, shop and staff each have a menu with tabs, shown by permission.",
        },
      },
      {
        title: { th: "เชื่อมในแตะเดียว", en: "Link in one tap" },
        body: {
          th: "กดเชื่อมใน LINE ยืนยันบัญชี เลือกบริษัท แล้วเมนูจะเปลี่ยนตามหน้าที่ของคุณ",
          en: "Tap to link inside LINE, confirm your account, pick your companies, and the menu switches to your role.",
        },
      },
      {
        title: { th: "ตอบในแชต", en: "Answers in the chat" },
        body: {
          th: "งานของฉัน รออนุมัติ ลางาน และเช็กสต็อก ตอบเป็นการ์ดอ่านง่ายในแชต",
          en: "My work, approvals, leave and stock come back as clear cards in the chat.",
        },
      },
      {
        title: { th: "ส่งรูปบิลเพื่อเบิก", en: "Send a bill to claim" },
        body: {
          th: "ส่งรูปหรือ PDF ในแชต แล้วกดลิงก์เพื่อตรวจและส่งเบิก ให้ Tonbab AI อ่านได้ ใช้ 1 เครดิต AI",
          en: "Send a photo or PDF in the chat, open the link to check and submit it. Tonbab AI can read it for 1 AI credit.",
        },
      },
    ],
    statusRows: [
      {
        name: { th: "เชื่อมบัญชีใน LINE", en: "Link your account inside LINE" },
        group: { th: "LINE @tonbab", en: "LINE @tonbab" },
        state: "live",
      },
      {
        name: { th: "เมนูตามหน้าที่และสิทธิ์", en: "Menu by role and permission" },
        group: { th: "LINE @tonbab", en: "LINE @tonbab" },
        state: "live",
      },
      {
        name: {
          th: "งานของฉัน รออนุมัติ ลางาน เช็กสต็อก ในแชต",
          en: "My work, approvals, leave and stock in chat",
        },
        group: { th: "LINE @tonbab", en: "LINE @tonbab" },
        state: "live",
      },
      {
        name: { th: "ส่งรูปบิลเพื่อเบิกค่าใช้จ่าย", en: "Send a bill photo to claim" },
        group: { th: "LINE @tonbab", en: "LINE @tonbab" },
        state: "live",
      },
      {
        name: {
          th: "แตะเมนูแล้วเข้าสู่ระบบให้อัตโนมัติ",
          en: "Tap a menu tile and you're signed in automatically",
        },
        group: { th: "LINE @tonbab", en: "LINE @tonbab" },
        state: "live",
      },
    ],
    plan: {
      th: "ใช้ได้ทุกแพ็กเกจ การให้ Tonbab AI อ่านบิลใช้เครดิต AI รายเดือน",
      en: "Available on every plan. Reading a bill with Tonbab AI uses your monthly AI credits.",
    },
    faq: [
      {
        q: {
          th: "ต้องมี LINE OA ของบริษัทเองไหม?",
          en: "Do we need our own LINE OA?",
        },
        a: {
          th: "ไม่ต้อง เมนูตามหน้าที่อยู่บนบัญชีทางการ @tonbab เพิ่มเพื่อนแล้วเชื่อมบัญชีได้เลย",
          en: "No. The role menus are on the official @tonbab account. Add it as a friend and link your account.",
        },
      },
      {
        q: {
          th: "คนอื่นเห็นข้อมูลที่ไม่ควรเห็นไหม?",
          en: "Can people see things they should not?",
        },
        a: {
          th: "คำตอบและปุ่มแสดงตามสิทธิ์ของแต่ละคนใน Tonbab",
          en: "Answers and tiles follow each person's permissions in Tonbab.",
        },
      },
    ],
    related: ["ai-receipt-scan", "mobile", "omnichannel-chat"],
    modules: ["people", "accounting"],
  },
  {
    key: "mobile",
    module: "operation",
    keyword: { th: "แอป ERP บนมือถือ", en: "mobile ERP app" },
    seoTitle: {
      th: "แอป ERP บนมือถือ ติดตั้งได้ทั้ง iPhone และ Android | Tonbab",
      en: "Mobile ERP App for iPhone and Android | Tonbab",
    },
    metaDescription: {
      th: "ใช้ Tonbab บนมือถือและแท็บเล็ต: ติดตั้งจากเบราว์เซอร์ (PWA) บน iPhone และ Android และมีแอป Android สำหรับโหมดคีออสก์ อนุมัติใบขอซื้อ ใบลา และ OT ระหว่างเดินทาง",
      en: "Run Tonbab on phones and tablets: install it from the browser (PWA) on iPhone and Android, with an Android app for kiosk mode. Approve purchase requests, leave and OT on the go.",
    },
    eyebrow: { th: "แพลตฟอร์ม · มือถือ", en: "Platform · Mobile" },
    h1: {
      th: "ใช้ได้ทุกที่ ตั้งแต่โต๊ะผู้บริหารถึงหน้างาน",
      en: "Everywhere — from the manager's desk to the shop floor",
    },
    lede: {
      th: "หน้าจอเดียวกันบนคอมพิวเตอร์ มือถือ และแท็บเล็ต ไม่ต้องมีแอปแยกต่อแผนก",
      en: "The same screens on desktop, phone and tablet — no separate app per department.",
    },
    answer: {
      th: "Tonbab ใช้ได้บนคอมพิวเตอร์ มือถือ และแท็บเล็ต บน iPhone และ Android ติดตั้งเป็นแอปจากเบราว์เซอร์ได้ (PWA) และมีแอป Android สำหรับเครื่องที่ใช้โหมดคีออสก์ ผู้บริหารอนุมัติใบขอซื้อ ใบลา และ OT จากมือถือพร้อมอีเมลแจ้งเตือน",
      en: "Tonbab works on desktop, phone and tablet. On iPhone and Android, install it from the browser as a web app (PWA); there is also an Android app for kiosk-mode devices. Managers approve purchase requests, leave and OT from their phone with email notifications.",
    },
    visual: "mobile",
    highlights: [
      {
        title: { th: "PWA ติดตั้งได้", en: "Installable PWA" },
        body: {
          th: "เพิ่มลงหน้าจอ iPhone และ Android ได้ทันที ไม่ต้องผ่าน App Store",
          en: "Add it to the home screen on iPhone and Android instantly.",
        },
      },
      {
        title: { th: "แอป Android", en: "Android app" },
        body: {
          th: "แอป Tonbab บน Android ใช้ได้ทั้งพนักงานทั่วไปและโหมดคีออสก์",
          en: "The Tonbab Android app serves everyday staff and kiosk mode.",
        },
      },
      {
        title: { th: "อนุมัติระหว่างเดินทาง", en: "Approve on the go" },
        body: {
          th: "ใบขอซื้อ ใบลา และ OT อนุมัติจากมือถือ พร้อมอีเมลแจ้งเตือน",
          en: "Purchase requests, leave and OT approved from a phone, with email alerts.",
        },
      },
      {
        title: { th: "เซลส์ภาคสนาม", en: "Field sales" },
        body: {
          th: "แผนเยี่ยมลูกค้า เช็คอินด้วยรูปและ GPS จากมือถือ",
          en: "Visit plans and check-ins with photo and GPS from a phone.",
        },
      },
    ],
    plan: { th: "ทุกแพ็กเกจ", en: "Every plan." },
    faq: [
      {
        q: { th: "ต้องดาวน์โหลดแอปไหม?", en: "Do I have to download an app?" },
        a: {
          th: "ไม่จำเป็น ใช้ผ่านเบราว์เซอร์หรือติดตั้งเป็น PWA ได้ แอป Android มีไว้สำหรับคนที่ต้องการโหมดคีออสก์หรือแอปแบบเนทีฟ",
          en: "No. Use the browser or install the PWA; the Android app is there for kiosk mode or a native app.",
        },
      },
    ],
    related: ["kiosk", "pos", "security"],
    modules: ["operation", "people", "crm"],
  },
  {
    key: "security",
    module: "operation",
    keyword: { th: "ความปลอดภัยข้อมูล ERP", en: "ERP data security" },
    seoTitle: {
      th: "ความปลอดภัยข้อมูล: แยกข้อมูลรายบริษัท สิทธิ์ระดับฟิลด์ SSO | Tonbab",
      en: "Security: Row-Level Tenant Isolation, Field Permissions, SSO | Tonbab",
    },
    metaDescription: {
      th: "ความปลอดภัยที่บังคับในฐานข้อมูล: Row-Level Security แยกข้อมูลทุกบริษัท บทบาทและสิทธิ์ สิทธิ์ข้อมูลอ่อนไหวอย่างเงินเดือนและบัตรประชาชน SSO และประวัติการแก้ไข",
      en: "Security enforced in the database: row-level tenant isolation on every table, roles and permissions, field-level tiers for salary and ID data, SSO and an edit history.",
    },
    eyebrow: { th: "แพลตฟอร์ม · ความปลอดภัย", en: "Platform · Security" },
    h1: {
      th: "ข้อมูลของคุณ เห็นได้เฉพาะคนที่ควรเห็น",
      en: "Your data, seen only by the people who should see it",
    },
    lede: {
      th: "ความปลอดภัยถูกบังคับที่ฐานข้อมูล ไม่ใช่แค่ซ่อนปุ่มในหน้าจอ",
      en: "Security is enforced in the database, not just by hiding buttons.",
    },
    answer: {
      th: "Tonbab แยกข้อมูลแต่ละบริษัทด้วย Row-Level Security ที่ระดับฐานข้อมูลในทุกตาราง กำหนดบทบาทและสิทธิ์ได้ ข้อมูลอ่อนไหวอย่างเงินเดือน บัตรประชาชน และบัญชีธนาคารมีสิทธิ์แยกชั้น รองรับ SSO ด้วยบัญชี Microsoft ขององค์กร และบันทึกประวัติว่าใครแก้อะไร เมื่อไร",
      en: "Tonbab isolates every company's data with database-level row-level security on every table. Roles and permissions are configurable, sensitive fields such as salary, ID card and bank details have their own permission tiers, organisation Microsoft accounts can sign in with SSO, and edits are recorded with who, what and when.",
    },
    visual: "security",
    highlights: [
      {
        title: { th: "แยกข้อมูลรายบริษัท", en: "Tenant isolation" },
        body: {
          th: "ทุกตารางบังคับแยกข้อมูลแต่ละบริษัทด้วย Row-Level Security",
          en: "Every table enforces per-company isolation with row-level security.",
        },
      },
      {
        title: { th: "บทบาทและสิทธิ์", en: "Roles and permissions" },
        body: {
          th: "กำหนดว่าใครเห็นหรือแก้อะไรได้ตามบทบาท (ทุกแพ็กเกจ)",
          en: "Decide who can see or change what, by role (every plan).",
        },
      },
      {
        title: { th: "สิทธิ์ระดับฟิลด์", en: "Field-level tiers" },
        body: {
          th: "เงินเดือน บัตรประชาชน บัญชีธนาคาร เห็นเฉพาะผู้ได้รับสิทธิ์",
          en: "Salary, ID card and bank details visible only to permitted roles.",
        },
      },
      {
        title: { th: "SSO บัญชีองค์กร", en: "Organisation SSO" },
        body: {
          th: "เข้าระบบด้วยบัญชี Microsoft ขององค์กร (Business ขึ้นไป) ส่วนยืนยันตัวตน 2 ขั้นและการบังคับใช้ทั้งบริษัทมีในทุกแพ็กเกจ",
          en: "Sign in with your organisation's Microsoft account (Business and up). Two-factor sign-in, and requiring it for everyone, is on every plan.",
        },
      },
      {
        title: { th: "ประวัติการแก้ไข", en: "Edit history" },
        body: {
          th: "เอกสารสำคัญบันทึกว่าใครทำอะไร เมื่อไร และแก้อะไรไป",
          en: "Key documents record who did what, when and what changed.",
        },
      },
      {
        title: {
          th: "หลายบริษัทในบัญชีเดียว",
          en: "Several companies, one login",
        },
        body: {
          th: "สลับบริษัทในคลิกเดียว ข้อมูลแยกกันเด็ดขาด (เต็มรูปแบบใน Enterprise)",
          en: "Switch company in one click with strict separation (full multi-company on Enterprise).",
        },
      },
    ],
    plan: {
      th: "การแยกข้อมูลรายบริษัทใช้กับทุกแพ็กเกจ",
      en: "Tenant isolation applies to every plan.",
    },
    faq: [
      {
        q: { th: "ข้อมูลเก็บที่ไหน?", en: "Where is data stored?" },
        a: {
          th: "บนโครงสร้างคลาวด์ที่เข้ารหัสข้อมูลขณะจัดเก็บ ติดต่อทีมขายเพื่อขอรายละเอียดด้านความปลอดภัยเพิ่มเติม",
          en: "On managed cloud infrastructure with encryption at rest. Ask our sales team for a detailed security overview.",
        },
      },
    ],
    related: ["payroll", "mobile", "thai-tax"],
    modules: ["operation", "people"],
  },
];

/**
 * Requested /features/* URLs that already have a canonical home elsewhere —
 * 301 there instead of publishing duplicate content.
 */
export const FEATURE_REDIRECTS: Record<string, string> = {
  accounting: "/modules/accounting",
  crm: "/modules/crm",
  "api-mcp": "/developers",
  api: "/developers",
  mcp: "/developers",
  "field-sales": "/modules/crm",
};

export function getFeature(key: string): FeatureContent | undefined {
  return features.find((f) => f.key === key);
}
