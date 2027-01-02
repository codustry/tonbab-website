/**
 * /whats-new — product changelog, newest release first. Bilingual pairs
 * inline (same pattern as features-data.ts).
 *
 * HONESTY RULES (CLAUDE.md): list only what is merged in codustry/tonbab
 * main, in plain words. No unbuilt plans, no invented numbers. Each entry
 * names the app PRs it was checked against.
 */
import type { Bi } from "./compare-data";
import type { SuiteKey } from "./suite-data";

export interface ReleaseItem {
  /** Module colour and label; "platform" = the whole app. */
  module: SuiteKey | "compliance";
  title: Bi;
  body: Bi;
  /** Locale-less path to read more. */
  href?: string;
  /** Invite-only early access. */
  earlyAccess?: boolean;
}

export interface ReleaseImage {
  /** Real screenshots in static/whats-new. */
  src: string;
  width: number;
  height: number;
  alt: Bi;
  /** "phone" = tall phone screenshot; "menu" = one role's LINE menu. */
  kind: "phone" | "menu";
  /** Shown under a menu: whose menu it is. */
  caption?: Bi;
}

export interface Release {
  /** ISO date of the release note. */
  date: string;
  title: Bi;
  summary: Bi;
  images?: ReleaseImage[];
  items: ReleaseItem[];
}

export const MODULE_LABEL: Record<ReleaseItem["module"], Bi> = {
  operation: { th: "Operation", en: "Operation" },
  people: { th: "People", en: "People" },
  commerce: { th: "Commerce", en: "Commerce" },
  crm: { th: "CRM", en: "CRM" },
  service: { th: "เวิร์กช็อป", en: "Workshop" },
  docs: { th: "Docs", en: "Docs" },
  accounting: { th: "บัญชี", en: "Accounting" },
  platform: { th: "ทั้งระบบ", en: "Platform" },
  compliance: { th: "มาตรฐาน", en: "Compliance" },
};

export const releases: Release[] = [
  {
    // codustry/tonbab #2566, #2568, #2572, #2574, #2580 (and #2487 for the
    // bill photo). Screenshots: owner-approved phone captures of our own
    // workspace (company name blurred on the linked screen). Keep the one "coming soon"
    // line until auto sign-in from a menu tile is merged in the app.
    date: "2027-01-02",
    title: {
      th: "ใช้ Tonbab ใน LINE ได้มากขึ้น",
      en: "Do more of your work in Tonbab from LINE",
    },
    summary: {
      th: "เชื่อมบัญชี Tonbab กับ LINE ทางการ @tonbab แล้วได้เมนูตามงานของแต่ละคนครับ ถามเรื่องงาน การอนุมัติ การลา และสต็อกได้ในแชต",
      en: "Link your Tonbab account to our official LINE account, @tonbab, and get a menu for your job. Ask about your work, approvals, leave and stock right in the chat.",
    },
    images: [
      {
        kind: "phone",
        src: "/whats-new/line-chat-my-work.webp",
        width: 780,
        height: 1523,
        alt: {
          th: "แชต @tonbab บนมือถือ การ์ดงานของฉันตอบในแชต เหนือเมนูของเจ้าของกิจการ",
          en: "The @tonbab chat on a phone: a My work card answered in the chat, above the owner menu",
        },
      },
      {
        kind: "phone",
        src: "/whats-new/line-chat-scan-bill.webp",
        width: 780,
        height: 1523,
        alt: {
          th: "แชต @tonbab ชวนถ่ายรูปหรือเลือกรูปบิลส่งในแชต เหนือเมนูบัญชี",
          en: "The @tonbab chat asking for a bill photo, with camera and gallery buttons above the accounting menu",
        },
      },
      {
        kind: "phone",
        src: "/whats-new/line-linked-phone.webp",
        width: 780,
        height: 799,
        alt: {
          th: "หน้าจอใน LINE ยืนยันว่าเชื่อมบัญชีแล้ว และเมนูจะเปลี่ยนตามงานของคุณ",
          en: "A screen inside LINE confirming the account is linked and the menu will change to match your job",
        },
      },
      {
        kind: "menu",
        src: "/whats-new/line-menu-owner.webp",
        width: 1000,
        height: 673,
        caption: { th: "เจ้าของกิจการ", en: "Owner" },
        alt: {
          th: "เมนูเจ้าของกิจการ แท็บภาพรวม: ยอดขายวันนี้ เงินเข้าออก ลูกหนี้ค้าง เจ้าหนี้ครบกำหนด สต็อกต่ำ และตารางผลิต",
          en: "Owner menu, Overview tab: today's sales, cash in and out, receivables, bills due, low stock and production schedule",
        },
      },
      {
        kind: "menu",
        src: "/whats-new/line-menu-sales.webp",
        width: 1000,
        height: 673,
        caption: { th: "ฝ่ายขาย", en: "Sales" },
        alt: {
          th: "เมนูฝ่ายขาย: งานของฉัน ลูกค้าวันนี้ เช็กอินเยี่ยมลูกค้า บันทึกเสียง และเพิ่มผู้ติดต่อ",
          en: "Sales menu: my work, today's customers, visit check-in, voice note and add contact",
        },
      },
      {
        kind: "menu",
        src: "/whats-new/line-menu-warehouse.webp",
        width: 1000,
        height: 673,
        caption: { th: "คลังสินค้า", en: "Warehouse" },
        alt: {
          th: "เมนูคลังสินค้า: ใบรับของ จัดส่งและแพ็ก เช็กสต็อก ตรวจนับ และโอนย้าย",
          en: "Warehouse menu: goods receipts, ship and pack, check stock, stock count and transfers",
        },
      },
      {
        kind: "menu",
        src: "/whats-new/line-menu-accounting.webp",
        width: 1000,
        height: 673,
        caption: { th: "บัญชี", en: "Accounting" },
        alt: {
          th: "เมนูบัญชี: ภาษีใกล้ครบกำหนด ลูกหนี้ค้าง เจ้าหนี้ครบกำหนด 50 ทวิ ใบเสนอราคา และผู้ขาย",
          en: "Accounting menu: tax due soon, receivables, bills due, withholding certificates, quotations and suppliers",
        },
      },
    ],
    items: [
      {
        module: "platform",
        title: {
          th: "เมนู LINE ตามงานของแต่ละคน",
          en: "A LINE menu for each job",
        },
        body: {
          th: "เจ้าของกิจการ ฝ่ายขาย บัญชี จัดซื้อ คลังสินค้า ผลิต บุคคล หน้าร้าน และพนักงาน ได้เมนูของตัวเองพร้อมแท็บ ตามสิทธิ์ที่มี ปุ่ม รออนุมัติ งานของฉัน ลางาน และเช็กสต็อก ตอบในแชตได้ทันที ปุ่มอื่นเปิดหน้าที่ต้องใช้ให้",
          en: "Owners, sales, accounting, purchasing, warehouse, production, HR, shop and staff each get their own menu with tabs, based on their permissions. Approvals, My work, Leave and Check stock answer in the chat. Other tiles open the right page.",
        },
      },
      {
        module: "platform",
        title: {
          th: "เชื่อม Tonbab กับ LINE ได้ในแตะเดียว",
          en: "Link Tonbab to LINE in one tap",
        },
        body: {
          th: "กดเชื่อมบัญชีใน LINE ยืนยันบัญชี เลือกบริษัท แล้วเสร็จ เมนูจะเปลี่ยนตามบทบาทของคุณ เร็ว ๆ นี้ แตะปุ่มในเมนูแล้วเข้าสู่ระบบให้อัตโนมัติครับ",
          en: "Tap to link inside LINE, confirm your account, pick your companies and you are done. The menu switches to your role. Coming soon: tapping a menu tile signs you in automatically.",
        },
      },
      {
        module: "platform",
        title: {
          th: "การ์ดคำตอบแบบใหม่",
          en: "New reply cards",
        },
        body: {
          th: "คำตอบในแชตเป็นการ์ดที่อ่านง่าย มีหัวการ์ดบอกเรื่องและสถานะ รายละเอียดเป็นแถว และปุ่มกว้างกดง่าย",
          en: "Answers in the chat are now clear cards: a header with the topic and status, details in rows and wide buttons that are easy to tap.",
        },
      },
      {
        module: "people",
        title: {
          th: "ส่งรูปบิลทาง LINE เพื่อเบิกค่าใช้จ่าย",
          en: "Send a bill photo on LINE to claim it",
        },
        body: {
          th: "ส่งรูปหรือ PDF ใบเสร็จในแชต แล้วกดลิงก์เพื่อตรวจสอบและส่งเบิก ให้ Tonbab AI อ่านข้อมูลได้ (ใช้ 1 เครดิต AI) ระบบไม่บันทึกจนกว่าคุณจะกดส่ง",
          en: "Send a receipt photo or PDF in the chat, then open the link to check and submit it. Tonbab AI can read it for you (1 AI credit). Nothing is saved until you submit.",
        },
      },
    ],
  },
  {
    // codustry/tonbab #2557 (#2183): full tax invoice requests by QR. Merge this
    // site entry only after #2557 is merged in the app (honesty rule above).
    date: "2027-01-02",
    title: {
      th: "ลูกค้าขอใบกำกับภาษีเต็มรูปเองผ่าน QR",
      en: "Customers request a full tax invoice by QR",
    },
    summary: {
      th: "ลูกค้าสแกน QR บนใบเสร็จเพื่อขอใบกำกับภาษีเต็มรูป เลือกรับทางอีเมล ไปรษณีย์ หรือรับเองที่ร้าน และฝ่ายบัญชีอนุมัติและส่งจากกล่องคำขอ",
      en: "Customers scan the QR on their receipt to ask for a full tax invoice and choose email, post or pickup. Accounting approves and delivers from one inbox.",
    },
    items: [
      {
        module: "commerce",
        title: {
          th: "คำขอใบกำกับภาษีเต็มรูปจาก QR บนใบเสร็จ",
          en: "Full tax invoice requests from the receipt QR",
        },
        body: {
          th: "ไม่ต้องเข้าสู่ระบบ นิติบุคคลกรอกเลขผู้เสียภาษี 13 หลักที่ระบบตรวจให้ บุคคลธรรมดาไม่ต้องกรอกเลขก็ได้ เลือกรับเป็น PDF ทางอีเมล ส่งตัวจริงทางไปรษณีย์ หรือรับเองที่ร้าน แล้วดูสถานะและเลขพัสดุได้ในหน้าเดิม",
          en: "No login needed. Companies enter a checked 13-digit tax ID; individuals may leave it out. The customer picks a PDF by email, the paper invoice by post, or pickup, then follows the status and tracking number on the same page.",
        },
        href: "/docs/commerce/full-tax-invoice-requests",
      },
      {
        module: "accounting",
        title: {
          th: "กล่องคำขอสำหรับฝ่ายบัญชี",
          en: "An inbox for accounting",
        },
        body: {
          th: "ฝ่ายบัญชีเป็นผู้อนุมัติ ได้ใบกำกับภาษีเต็มรูปด้วยเลขที่ถัดไป หนึ่งใบต่อคำสั่งซื้อ ลงวันที่ตามวันที่ขายเดิมและระบุเลขที่ใบอย่างย่อที่ออกแทน ภาษียังอยู่ในเดือนที่ขาย ถ้ายื่น ภ.พ.30 ของเดือนนั้นแล้วต้องติ๊กยืนยันก่อน ส่ง PDF ทางอีเมลหรือบันทึกเลขพัสดุได้ในหน้าเดียว อนุมัติอัตโนมัติปิดไว้เป็นค่าเริ่มต้น",
          en: "Accounting approves. The full tax invoice takes your next number, one per order, is dated on the original sale date and names the abbreviated invoice it replaces. The VAT stays in the sale month; if that month's PP.30 is filed, a confirmation comes first. Email the PDF or record the tracking number from the same page. Auto-approve is off by default.",
        },
        href: "/docs/commerce/full-tax-invoice-requests",
      },
    ],
  },
  {
    // codustry/tonbab PRs merged 31 Dec 2026 – 1 Jan 2027: #1925 (document
    // numbering; prod switch date set to 2027-01-01 by the owner), #2521
    // (Compliance P2-1), #2526 (Compliance P2-0), #2523 (Docs speed), #2518
    // (export E11) and #2519 (export E6b + E8). Plan split (owner 1 Jan 2027):
    // import on every plan, export Business+ (plans.ts `export`). #2299 (PR/PO/
    // GR/WO view permissions) is in the roles guide only, by design.
    date: "2027-01-01",
    title: {
      th: "อัปเดตวันขึ้นปีใหม่ 1 มกราคม 2570",
      en: "New Year's Day update, 1 January 2027",
    },
    summary: {
      th: "เลขที่เอกสารแบบใหม่ รหัสนำหน้า + ปี + เดือน + เลขรัน บริบทองค์กร ใบรับรองและใบอนุญาต และเอกสาร PDF จากภายนอกในมาตรฐานและการตรวจประเมิน หนังสือรับรองถิ่นกำเนิดและค่าใช้จ่ายส่งออก งานนำเข้าใช้ได้ทุกแพ็กเกจ และ Docs เปิดเร็วขึ้น",
      en: "The new document numbers (prefix + year + month + running number), the context register, certificates and licences and outside PDFs in Compliance & Audits, export certificates of origin and costs, importing on every plan, and a faster Docs module.",
    },
    items: [
      {
        module: "platform",
        title: {
          th: "เลขที่เอกสารแบบใหม่ตั้งแต่ 1 มกราคม 2570",
          en: "New document numbers from 1 January 2027",
        },
        body: {
          th: "เลขที่เอกสารแบบรันทุกประเภทเป็น รหัสนำหน้า + ปี + เดือน + เลขรัน เช่น PO2027010001 เริ่มนับใหม่ทุกเดือนตามวันที่ของเอกสาร เอกสารเก่าใช้เลขเดิม บริษัทเปลี่ยนรหัสนำหน้าและจำนวนหลักได้ที่ ตั้งค่า › เลขที่เอกสาร สำหรับนักบัญชี: ไม่มีเลขที่เดิมเปลี่ยน ใบกำกับภาษีอย่างย่อจาก POS ใช้เลขของแต่ละเครื่องเหมือนเดิม และควรบันทึกสั้น ๆ ในแฟ้ม VAT ว่าเปลี่ยนรูปแบบเมื่อ 1 มกราคม 2570",
          en: "Every running document number is now prefix + year + month + running number, such as PO2027010001, starting again each month from the document's own date. Older documents keep their numbers. Companies can change prefixes and digits in Settings › Document numbers. For accountants: no existing number changes, POS short tax invoices keep their per-register numbers, and a one-line note in your VAT file about the 1 January 2027 change is enough.",
        },
        href: "/docs/getting-started/document-numbers",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "บริบทองค์กรและระบบบริหารงานแบบบูรณาการ",
          en: "Context register and one integrated system",
        },
        body: {
          th: "SWOT ประเด็นภายในและภายนอก และผู้มีส่วนได้ส่วนเสีย (4.1 และ 4.2) ในทะเบียนเดียวที่ทุกมาตรฐานใช้ร่วมกัน ตั้งชื่อระบบบริหารงานของบริษัท หลักฐานแนบครั้งเดียวนับได้หลายมาตรฐาน การตรวจครั้งเดียวครอบคลุมหลายมาตรฐาน และ ISO 45001 14001 27001 ขึ้นว่าเร็ว ๆ นี้",
          en: "SWOT, internal and external issues and interested parties (4.1 and 4.2) in one register every standard shares, your own management system name, evidence that counts for several standards, one audit across several standards, and ISO 45001, 14001 and 27001 shown as coming soon.",
        },
        href: "/docs/compliance/context-and-ims",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "ใบรับรองและใบอนุญาต มอก. อย. ฮาลาล",
          en: "Certificates and licences: TIS, Thai FDA, Halal",
        },
        body: {
          th: "เก็บใบอนุญาต มอก. อย. ฮาลาล อุตสาหกรรมสีเขียว และ Thailand Trust Mark พร้อมผู้รับผิดชอบและเตือนก่อนหมดอายุ ไม่นับเป็นมาตรฐานของแพ็กเกจ การเตือนของมาตรฐานเป็นไปตามแพ็กเกจของบริษัท",
          en: "Keep TIS, Thai FDA, Halal, Green Industry and Thailand Trust Mark licences with a person responsible and a reminder before each expires. They never count as a standard on your plan. Compliance reminders now follow your plan.",
        },
        href: "/docs/compliance/certificates-and-licences",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "PDF จากภายนอก ความคิดเห็นจากผู้ตรวจ และ CAR ในหน้าที่ปรึกษา",
          en: "Outside PDFs, auditor comments and CARs for consultants",
        },
        body: {
          th: "อัปโหลด PDF ของเอกสารภายนอกหรือจากระบบเดิมเป็นเอกสารควบคุม พิมพ์พร้อมลายน้ำ EXTERNAL ผู้ตรวจจากหน่วยรับรองเขียนความคิดเห็นในลิงก์ผู้ตรวจและบริษัทตอบในแอป หน้าลูกค้าที่ปรึกษาแสดง CAR ที่เปิดอยู่และเลยกำหนด และวันที่ในฟอร์มการตรวจเป็นปี พ.ศ.",
          en: "Upload an outside or older PDF as a controlled document; prints carry an EXTERNAL watermark. Certification body auditors comment in their portal link and you reply in the app. The consulting clients dashboard shows open and overdue CARs, and audit forms use Thai Buddhist-year dates.",
        },
        href: "/docs/compliance/print-read-and-acknowledge",
      },
      {
        module: "operation",
        title: {
          th: "หนังสือรับรองถิ่นกำเนิดขาออก ค่าใช้จ่ายส่งออก และชุดหลักฐาน VAT 0%",
          en: "Export certificates of origin, export costs and the 0% VAT evidence pack",
        },
        body: {
          th: "ทะเบียน CO ขาออกพร้อมแบบฟอร์มที่แนะนำตามประเทศ ข้อมูลสำหรับกรอก DFT SMART C/O ผลตรวจถิ่นกำเนิดและการประมาณ RVC ค่าใช้จ่ายตาม Incoterm และกำไรขั้นต้นต่อชิปเมนต์ และชุดหลักฐานการส่งออกเป็น PDF หรือ ZIP (Business ขึ้นไป) หน้ายอดขายส่งออก 0% พร้อมเลขที่ใบขนใช้ได้ทุกแพ็กเกจ",
          en: "An export CO register with suggested forms per country, the data for DFT SMART C/O, origin approvals and an RVC estimate, charges by Incoterm with the margin per shipment, and an evidence pack as PDF or ZIP (Business and up). The Export sales at 0% page with ใบขน numbers is on every plan.",
        },
        href: "/docs/trade/export-overview",
      },
      {
        module: "operation",
        title: {
          th: "งานนำเข้าใช้ได้ทุกแพ็กเกจ งานส่งออกใน Business ขึ้นไป",
          en: "Importing on every plan, exporting on Business and up",
        },
        body: {
          th: "ใบสั่งซื้อและชิปเมนต์นำเข้า ต้นทุนถึงคลัง ใบเสร็จศุลกากรและภาษี ทะเบียน CO ขาเข้า การขอคืนอากร และรายงานสิทธิ FTA ที่ไม่ได้ใช้ ใช้ได้ทุกแพ็กเกจ หน้าส่งออกอยู่ใน Business และ Enterprise ส่วน VAT 0% ช่องที่ 2 ของ ภ.พ.30 ใบแจ้งหนี้สกุลเงินต่างประเทศ และการติดตามเงินคืนภาษียังใช้ได้ทุกแพ็กเกจ",
          en: "Import POs and shipments, landed cost, the customs receipt and taxes, the import CO register, duty refunds and the missed FTA report are on every plan. Export pages are on Business and Enterprise, while 0% VAT, PP30 line 2, foreign-currency invoices and VAT refund tracking stay on every plan.",
        },
        href: "/pricing",
      },
      {
        module: "docs",
        title: {
          th: "Docs เปิดเร็วขึ้น",
          en: "A faster Docs module",
        },
        body: {
          th: "หน้า Docs และหน้าเอกสารโหลดข้อมูลด้วยการเรียกฐานข้อมูลน้อยลงมาก จึงเปิดเร็วขึ้น โดยสิทธิ์การเข้าถึงเหมือนเดิม",
          en: "Docs and its pages now load with far fewer database round trips, so they open faster. Who can see what is unchanged.",
        },
      },
    ],
  },
  {
    // codustry/tonbab PRs merged 30–31 Dec 2026: #2477/#2482/#2483/#2485
    // (Compliance C3/C4/C7/C6), #2511 (C5 findings/CAR), #2478/#2474/#2512
    // (export E1/E3/E2), #2515 (E5 shipments), #2514 (POS PR5), #2443/#2479 (outside providers), #2489 (E7 VAT
    // refunds; E6 is rules only, no screen yet), #2507/#2508/#2510/#2513 (POS
    // sell-from), #2501/#2502 (org structure, org chart, photos), #2488
    // (QW1/QW3), #2490 (QW2/QW4). Left out on purpose: LINE sign-in #2500
    // (provider not switched on yet), LINE OA file-to-expense #2487 (needs
    // the webhook cut-over), E4 #2480 (no screen yet).
    date: "2026-12-31",
    title: {
      th: "อัปเดตวันสิ้นปี 31 ธันวาคม 2569",
      en: "New Year's Eve update, 31 December 2026",
    },
    summary: {
      th: "มาตรฐานและการตรวจประเมินครบขึ้น (พิมพ์ PDF รับทราบ หลักฐาน การตรวจ ปฏิทิน ข้อบกพร่องและ CAR ชุดเอกสารเริ่มต้น และลิงก์ให้ผู้ตรวจภายนอก) งานส่งออกครบตั้งแต่ Proforma, Commercial Invoice, Packing List จนถึงชิปเมนต์ขาออก ติดตามเงินคืน VAT POS ขายจากหลายคลัง สำนักงานบัญชีและที่ปรึกษา ISO และผังองค์กรแบบมีรูป",
      en: "A fuller Compliance & Audits (PDF, acknowledgements, evidence, audits, calendar, findings and CARs, starter set and a link for outside auditors), export invoices, packing lists and shipments, VAT refund tracking, POS selling from several warehouses, accounting offices and ISO consultant firms, and an org chart with photos.",
    },
    items: [
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "เอกสารควบคุม: พิมพ์ PDF และกดรับทราบ",
          en: "Controlled documents: PDF and acknowledgements",
        },
        body: {
          th: "พิมพ์เป็น PDF ภาษาไทยพร้อมหัวกระดาษควบคุม ใบอนุมัติ ตราประเภทสำเนา และ QR ตรวจฉบับล่าสุด แจกจ่ายให้แผนกหรือบุคคล ให้กดรับทราบหลังอ่านจบ เรียกเก็บฉบับเก่า และเตือนก่อนครบกำหนดทบทวน",
          en: "Thai PDFs with a control header, approval sheet, copy stamp and a QR that checks the current revision. Hand documents out to departments or people, collect acknowledgements, call back old copies and get review reminders.",
        },
        href: "/docs/compliance/print-read-and-acknowledge",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "หลักฐาน ทะเบียนการตรวจ และปฏิทินมาตรฐาน",
          en: "Evidence, audits register and calendar",
        },
        body: {
          th: "ผูกบันทึกใน Tonbab ไฟล์ หรือลิงก์เป็นหลักฐานของแต่ละข้อ ดูข้อที่ยังขาดบันทึก เก็บการตรวจภายในและการตรวจของหน่วยรับรองไว้ในทะเบียนเดียว และปฏิทินรวมวันหมดอายุใบรับรอง วันตรวจ และวันทบทวน",
          en: "Link Tonbab records, files or links as evidence for each clause, see which clauses still lack records, keep internal and certification body audits in one register, and see certificate dates, audits and reviews on one calendar.",
        },
        href: "/docs/compliance/evidence-audits-calendar",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "ชุดเอกสารเริ่มต้น ISO 9001 และชุด ISO/IEC 29110",
          en: "ISO 9001 starter set and ISO/IEC 29110",
        },
        body: {
          th: "คู่มือคุณภาพ ขั้นตอนการปฏิบัติงาน 8 เรื่อง และแบบฟอร์มราว 40 แบบ ติดตั้งเป็นฉบับร่างพร้อมรหัสของบริษัท แม่แบบ CAR การตรวจ และ PDPA สำหรับ Docs และชุด ISO/IEC 29110 สำหรับทีมซอฟต์แวร์ขนาดเล็ก (รอผู้เชี่ยวชาญตรวจทาน)",
          en: "A quality manual, 8 procedures and about 40 forms installed as drafts with your own codes, CAR, audit and PDPA templates for Docs, and an ISO/IEC 29110 pack for small software teams (awaiting expert review).",
        },
        href: "/docs/compliance/iso-9001-starter-set",
      },
      {
        module: "compliance",
        title: {
          th: "ลิงก์ให้ผู้สอบบัญชีและผู้ตรวจ ISO",
          en: "A link for your CPA and ISO auditor",
        },
        body: {
          th: "ส่งลิงก์อ่านอย่างเดียวที่มีวันหมดอายุ ผู้ตรวจยืนยันอีเมลด้วยรหัส ทุกหน้ามีลายน้ำและบันทึกการเปิดดู ผู้สอบบัญชีดูงบทดลอง แยกประเภท งบการเงิน รายการ PBC และเสนอรายการปรับปรุงได้ (ไม่บันทึกบัญชีเอง) แพ็กเกจ Business ขึ้นไป ฝั่งผู้ตรวจ ISO ต้องเปิดมาตรฐานและการตรวจประเมิน",
          en: "Send a read-only, time-limited link. Auditors confirm their email with a code, and every page is watermarked and logged. Your CPA sees the trial balance, ledger, statements and PBC list, and can propose adjustments that are never posted by themselves. Business plan and up; the ISO auditor side needs Compliance & Audits.",
        },
        href: "/docs/compliance/outside-auditor-portal",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "ข้อบกพร่องและใบ CAR",
          en: "Findings and CARs",
        },
        body: {
          th: "ทะเบียน CAR เดียวสำหรับข้อบกพร่องจากการตรวจภายใน หน่วยรับรอง ใบ NCR ข้อร้องเรียน KPI ผู้ขาย และการสอบเทียบ ตอบด้วยการแก้ไขเบื้องต้น หาสาเหตุ (Why-Why หรือผังก้างปลา) แผนการแก้ไข ติดตามผลและปิด กำหนดตอบกลับตามระดับ เตือนก่อนครบกำหนด พิมพ์ใบ CAR ภาษาไทย และรายงานตอบกลับหน่วยรับรอง",
          en: "One CAR log for findings from internal and CB audits, NCRs, complaints, KPIs, suppliers and calibration. Answer with a correction, a root cause (5 Whys or fishbone) and an action plan, then verify and close. Deadlines by grade, reminders, a Thai CAR form and a response pack for your CB.",
        },
        href: "/docs/compliance/findings-and-car",
      },
      {
        module: "operation",
        title: {
          th: "เริ่มงานส่งออก: Packing List และฉลากหีบห่อ",
          en: "Export: packing lists and shipping marks",
        },
        body: {
          th: "รายการตั้งค่าก่อนส่งออกและตั้งค่างานส่งออก Packing List สร้างจากใบส่งของพร้อมล็อต น้ำหนัก และ CBM ตรวจเทียบใบแจ้งหนี้ พิมพ์ฉลากทุกกล่อง และติ๊กแพ็กบนมือถือ แพ็กเกจ Business ขึ้นไป หนังสือรับรองถิ่นกำเนิด (CO) ตามมาในรอบถัดไป",
          en: "An export set-up checklist and settings, packing lists built from delivery notes with lots, weights and CBM, checks against the invoice, a label for every carton and a packing screen for phones. Business plan and up; certificates of origin come next.",
        },
        href: "/docs/trade/export-overview",
      },
      {
        module: "accounting",
        title: {
          th: "Proforma และ Commercial Invoice สำหรับส่งออก",
          en: "Proforma and commercial invoices for export",
        },
        body: {
          th: "การ์ดข้อมูลส่งออกบนใบเสนอราคาและใบแจ้งหนี้: Incoterm ท่าเรือ ผู้รับสินค้า ผู้รับแจ้ง เงื่อนไขการชำระเงิน บัญชีรับโอน T/T และพิกัด HS ถิ่นกำเนิด น้ำหนักรายบรรทัด พิมพ์เป็นใบแจ้งหนี้เบื้องต้นหรือใบกำกับสินค้า ภาษาไทยหรืออังกฤษ พร้อมโลโก้บริษัท ระบบแนะนำ VAT 0% แต่ไม่เปลี่ยนจนกว่าคุณจะกด แพ็กเกจ Business ขึ้นไป",
          en: "An Export card on quotations and invoices: Incoterm, ports, consignee, notify party, payment terms, T/T bank details, and HS code, origin and weights per line. Print a proforma or a commercial invoice in English or Thai with your company logo. Tonbab suggests 0% VAT but changes nothing until you click. Business and up.",
        },
        href: "/docs/trade/export-invoices",
      },
      {
        module: "operation",
        title: {
          th: "ชิปเมนต์ขาออกและใบสั่งการขนส่ง (SI)",
          en: "Export shipments and shipping instructions",
        },
        body: {
          th: "บอร์ดงานส่งออกตามขั้นตอนพร้อมนับถอยหลังคัตออฟ หน้าชิปเมนต์มีการจอง ตู้คอนเทนเนอร์ ใบขนสินค้าขาออก รายการเอกสารที่ติ๊กให้เองเมื่อข้อมูลครบ และพิมพ์ใบสั่งการขนส่ง (SI) ภาษาไทยหรืออังกฤษส่งให้ชิปปิ้ง แพ็กเกจ Business ขึ้นไป",
          en: "A board of export shipments by stage with cut-off countdowns. Each shipment holds the booking, containers, the export declaration (ใบขน) and a document checklist that ticks itself when the data proves it. Print a shipping instruction (SI) in English or Thai for your forwarder. Business and up.",
        },
        href: "/docs/trade/export-shipments",
      },
      {
        module: "accounting",
        title: {
          th: "ติดตามเงินคืนภาษีมูลค่าเพิ่ม",
          en: "VAT refund tracking",
        },
        body: {
          th: "เดือนที่ขอคืน VAT เป็นเงินสดติดตามได้ตั้งแต่ยื่นจนได้เงิน วันที่คาดว่าจะได้รับตามสถานะผู้ส่งออก อายุรายการค้างรับ และบันทึกรับเงินพร้อมดอกเบี้ย ใช้ได้ทุกแพ็กเกจ",
          en: "Follow each cash VAT refund from filing to payment, with an expected date from your RD exporter status, ageing, and posting the money and interest when it arrives. On every plan.",
        },
        href: "/docs/accounting/vat-refunds",
      },
      {
        module: "commerce",
        title: {
          th: "POS ขายจากหลายคลัง",
          en: "POS sells from several warehouses",
        },
        body: {
          th: "ค่าเริ่มต้นคือขายจากทุกคลังภายใน ตั้งได้ทั้งระดับบริษัท ร้าน เครื่อง POS และอุปกรณ์ ว่าจะใช้คลังเดียว หลายคลังตามลำดับ หรือทุกคลัง ถ้าคลังแรกของไม่พอระบบแบ่งตัดให้ หน้าขายบอกว่าต้องหยิบของจากคลังไหน แตะตัวเลขสต็อกเพื่อดูสต็อกแยกตามคลังและขอโอนสินค้า หน้ารายการขายแสดง “ตัดสต็อกจาก” และหน้าปิดยอดแสดงสต็อกที่ขายออกตามคลัง",
          en: "Tills now sell from all internal warehouses by default. Set one warehouse, several in order, or all, for the company, a shop, a register or a device. Short items are split across warehouses. The Sell screen says where to pick each item, and tapping the stock number shows stock by warehouse with Request transfer. The sale shows “Issued from”, and Close day shows stock out by warehouse.",
        },
        href: "/docs/commerce/pos-sell-from-warehouses",
      },
      {
        module: "people",
        title: {
          th: "โครงสร้างองค์กร ผังองค์กรแบบมีรูป",
          en: "Organization structure and an org chart with photos",
        },
        body: {
          th: "ตั้งฝ่าย แผนก และหัวหน้าได้เองหรือเริ่มจากตัวอย่างตามประเภทธุรกิจ ผังองค์กรแบบการ์ดพร้อมรูป ค้นหาคนได้ ดูทีมบนมือถือ และเพิ่มหรือซ่อนรูปโปรไฟล์",
          en: "Set up divisions, departments and heads yourself or from an example set, then see a card org chart with photos, search anyone, browse teams on a phone, and add or hide a profile photo.",
        },
        href: "/docs/people/org-chart-and-photos",
      },
      {
        module: "platform",
        title: {
          th: "สำนักงานบัญชีและบริษัทที่ปรึกษา ISO",
          en: "Accounting offices and ISO consultant firms",
        },
        body: {
          th: "เชิญสำนักงานบัญชีหรือบริษัทที่ปรึกษา ISO เข้ามาทำงานในบริษัทของคุณ เลือกสิทธิ์ของทีมเขาเอง เห็นทุกการกระทำในประวัติการใช้งาน และยกเลิกสิทธิ์ได้ทันที ทีมของสำนักงานไม่นับเป็นผู้ใช้ของคุณ สำนักงานสร้างบัญชีสำนักงาน เพิ่มลูกค้า และมอบหมายทีมงานได้ฟรี ที่ปรึกษา ISO ต้องเปิดมาตรฐานและการตรวจประเมิน",
          en: "Invite an accounting office or ISO consultant firm to work in your company. You choose what their people can do, see every action in the activity log and can end access at once. Firm staff don't count as your users. Firms create their office, add clients and assign staff for free. ISO consultants need Compliance & Audits.",
        },
        href: "/docs/getting-started/outside-service-providers",
      },
      {
        module: "accounting",
        title: {
          th: "ไม่มีใบเสร็จก็มีเอกสารแทน",
          en: "Papers for missing receipts",
        },
        body: {
          th: "ทำใบรับรองแทนใบเสร็จรับเงินหรือใบสำคัญรับเงินจากบิลหรือใบเบิกได้เลย และปุ่มที่เคยกดไม่ได้ตอนข้อมูลไม่ครบ ตอนนี้บอกว่าขาดอะไรและพาไปเติม เช่น เพิ่มเลขผู้เสียภาษีของลูกค้า",
          en: "Make a receipt substitute certificate or a payee voucher straight from a bill or an expense claim. Buttons that used to be greyed out now say what's missing and take you there, such as adding the customer's tax ID.",
        },
        href: "/docs/accounting/missing-receipt-papers",
      },
      {
        module: "people",
        title: {
          th: "พูดเพื่อเบิกค่าใช้จ่าย",
          en: "Say an expense to claim it",
        },
        body: {
          th: "ในหน้าเบิกค่าใช้จ่ายของฉัน กด พูดเพื่อเบิก แล้วพูด เช่น ค่าแท็กซี่เมื่อวาน 250 บาท Tonbab AI กรอกจำนวนเงิน วันที่ และประเภทให้ ใช้ 2 เครดิต AI ระบบไม่บันทึกเองจนกว่าคุณจะส่งใบเบิก",
          en: "On My expenses, tap Say an expense and speak, for example “taxi yesterday, 250 baht”. Tonbab AI fills in the amount, date and category for 2 AI credits. Nothing is saved until you submit the claim.",
        },
      },
      {
        module: "platform",
        title: {
          th: "แพ็กเกจและการใช้งานในแถบเมนู",
          en: "Plan and usage in the sidebar",
        },
        body: {
          th: "คนที่ดูค่าบริการได้จะเห็นแพ็กเกจ วันทดลองใช้ที่เหลือ เครดิต AI ที่เหลือเดือนนี้ และขีดจำกัดที่ใกล้เต็ม ที่ด้านล่างของแถบเมนู กดเพื่อเปิดหน้าค่าบริการ",
          en: "People who can see billing get the plan, trial days left, Tonbab AI credits left this month and any limit close to full at the foot of the sidebar, linking to billing.",
        },
      },
    ],
  },
  {
    // codustry/tonbab PRs merged 28–30 Dec 2026: #2447/#2449 (import savings),
    // #2458 (document lines), #2459 (onboarding), #2463/#2465/#2466 (Docs),
    // #2475 (chat account label).
    date: "2026-12-30",
    title: {
      th: "อัปเดตส่งท้ายปี 28–30 ธันวาคม 2569",
      en: "Year-end update, 28–30 December 2026",
    },
    summary: {
      th: "ฐานข้อมูลใน Docs เก่งขึ้น เริ่มตั้งค่าบริษัทง่ายขึ้น แชทบอกว่ามาจากบัญชีไหน รายการในเอกสารกดไปดูสินค้าได้ และติดตามการขอคืนอากรนำเข้า",
      en: "Stronger Docs databases, easier company setup, an account label on every chat, document lines that link to products, and import duty refund tracking.",
    },
    items: [
      {
        module: "docs",
        title: {
          th: "ฐานข้อมูลใน Docs เก่งขึ้น",
          en: "Docs database upgrades",
        },
        body: {
          th: "เปิดแถวในแผงด้านข้าง มีคอลัมน์สถานะและเลขรหัสไม่ซ้ำ ยอดรวมท้ายคอลัมน์ การจัดกลุ่ม ตัวกรองแบบ และ/หรือ เทมเพลตแถว และเปลี่ยนชนิดคอลัมน์ได้ ผู้ช่วย AI ที่เชื่อมไว้สร้างฐานข้อมูลได้ด้วย",
          en: "Open a row in a side panel, add status and unique ID columns, column totals, grouping, AND/OR filters and row templates, and change a column's type. A connected AI assistant can build databases too.",
        },
        href: "/modules/docs",
      },
      {
        module: "platform",
        title: { th: "เริ่มใช้งานง่ายขึ้น", en: "Easier company setup" },
        body: {
          th: "หน้าตั้งค่าหน้าเดียว กรอกเลขผู้เสียภาษีแล้วดึงข้อมูลบริษัทให้ เลือกสร้างเอกสารใบแรกตามประเภทธุรกิจ และพนักงานขอเข้าร่วมบริษัทได้",
          en: "One setup home, company details filled from your tax ID, a first document picked to match your business, and staff can ask to join the company.",
        },
      },
      {
        module: "commerce",
        title: {
          th: "รู้ว่าแชทมาจากบัญชีไหน",
          en: "See which account a chat came from",
        },
        body: {
          th: "ทุกแชทในกล่องรวมแสดงชื่อบัญชีต้นทาง เหมาะกับร้านที่มีหลายบัญชีหรือหลายเพจ",
          en: "Each chat in the shared inbox shows the account it came from, for shops with several accounts or pages.",
        },
        href: "/features/omnichannel-chat",
      },
      {
        module: "accounting",
        title: {
          th: "รายการในเอกสารเชื่อมกับสินค้า",
          en: "Document lines link to products",
        },
        body: {
          th: "กดชื่อสินค้าบนรายการในเอกสารบัญชีเพื่อดูสินค้าและสต็อก พร้อมตารางรายการและยอดรวมที่อ่านง่ายขึ้น",
          en: "Click a product name on an accounting document line to see the product and its stock, with a cleaner line table and totals.",
        },
        href: "/modules/accounting",
      },
      {
        module: "operation",
        title: {
          th: "สิทธิประโยชน์นำเข้าและการขอคืนอากร",
          en: "Import savings and duty refunds",
        },
        body: {
          th: "บันทึกประเทศกำเนิดรายบรรทัด ทะเบียน C/O รายงานสิทธิ FTA ที่ไม่ได้ใช้ และติดตามการขอคืนอากรพร้อมกำหนดเวลา",
          en: "Origin on every line, a certificate-of-origin register, a report of FTA savings missed, and duty refund claims with their deadlines.",
        },
        href: "/modules/operation",
      },
    ],
  },
  {
    // codustry/tonbab PRs merged 25–27 Dec 2026: #2315–#2320 (Khao Pad),
    // #2322/#2326/#2327/#2328 (POS, payments), #2332/#2335/#2343 (chat),
    // #2338/#2342/#2348 (support chat), #2350 (members), #2352/#2356
    // (speed), #2360 (training), #2361 (quality), #2365 + #2379 (compliance).
    date: "2026-12-27",
    title: {
      th: "อัปเดตปลายเดือนธันวาคม 2569",
      en: "Late December 2026 update",
    },
    summary: {
      th: "โมดูลมาตรฐานและการตรวจประเมิน (early access) งานตรวจคุณภาพและใบ NCR ประวัติการฝึกอบรม กล่องแชทโฉมใหม่ เครื่องรูดบัตร Beam Bolt+ (เบต้า) และการเชื่อมเว็บไซต์ร้านค้า Khao Pad",
      en: "Compliance & Audits (early access), quality inspections and NCRs, training records, a redesigned chat inbox, the Beam Bolt+ card terminal (beta) and the Khao Pad web store connector.",
    },
    items: [
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "มาตรฐานและการตรวจประเมิน (Compliance & Audits)",
          en: "Compliance & Audits",
        },
        body: {
          th: "ข้อกำหนด ISO 9001 ครบทุกข้อพร้อมคำแนะนำภาษาไทย ทะเบียนใบรับรองพร้อมนับถอยหลังวันหมดอายุ Statement of Applicability ส่งออก Excel และเอกสารควบคุม (รันเลขเอกสาร ทบทวนและอนุมัติ Master List) ชุด PDPA เริ่มจากโครงหัวข้อ เปิดแบบเชิญสำหรับแพ็กเกจ Business และ Enterprise",
          en: "Every ISO 9001 requirement with Thai guidance, a certificate register with expiry countdowns, a Statement of Applicability you can export to Excel, and controlled documents (numbering, review and approval, Master List). The PDPA pack starts as an outline. Invite-only for Business and Enterprise plans.",
        },
        href: "/features/compliance-audits",
      },
      {
        module: "operation",
        title: {
          th: "ตรวจคุณภาพและใบ NCR",
          en: "Quality inspections and NCRs",
        },
        body: {
          th: "ของที่กักไว้ตอนรับของหรือรอ QC จากการผลิตกลายเป็นล็อตตรวจ ตัดสิน ผ่าน ไม่ผ่าน หรือแก้ไข พร้อมเหตุผล ของไม่ผ่านเปิดใบ NCR ให้เอง เลือกแก้ไข ทิ้ง คืนผู้ขาย หรือใช้ตามสภาพ และหน้าผู้ขายแสดงประวัติ NCR",
          en: "Goods held at receipt or waiting for QC after production become inspection lots. Accept, reject or rework with a reason; rejects open an NCR with rework, scrap, return to vendor or use as is, and supplier pages show their NCR history.",
        },
        href: "/features/quality-ncr",
      },
      {
        module: "people",
        title: {
          th: "ประวัติการฝึกอบรมและใบรับรอง",
          en: "Training and certification records",
        },
        body: {
          th: "บันทึกหลักสูตร ชั่วโมง ค่าใช้จ่าย และไฟล์ใบรับรองของพนักงาน แจ้งเตือนใบที่ใกล้หมดอายุล่วงหน้า 60 วัน และรายงานชั่วโมงอบรมรายปีต่อคน ส่งออก CSV ได้",
          en: "Record courses, hours, cost and certificate files per employee, get alerts 60 days before a certificate expires, and export a yearly training-hours report per employee to CSV.",
        },
        href: "/modules/people",
      },
      {
        module: "commerce",
        title: { th: "กล่องแชทโฉมใหม่", en: "Redesigned chat inbox" },
        body: {
          th: "แท็บ ของฉัน / ยังไม่มอบหมาย / ทั้งหมด รายการกระชับ แถบข้อมูลลูกค้าด้านขวา และคีย์ลัด รูปโปรไฟล์ LINE ขึ้นในแชท และพนักงานเปิดดูรูปและไฟล์ที่ลูกค้าส่งทาง LINE ได้",
          en: "Mine / Unassigned / All tabs, a compact list, a customer details rail and keyboard shortcuts. LINE profile pictures show in the inbox, and staff can open the images and files customers send on LINE.",
        },
        href: "/features/omnichannel-chat",
      },
      {
        module: "commerce",
        title: {
          th: "สมาชิก: รวม ค้นหา และชวนสมัคร",
          en: "Members: merge, search and invite",
        },
        body: {
          th: "เลือกสองรายชื่อแล้วรวมจากหน้ารายชื่อได้เลย ค้นลูกค้าคนไหนก็ได้มารวมแม้ชื่อไม่ตรงกัน และส่งลิงก์หรือ QR ชวนลูกค้าที่ยังไม่เป็นสมาชิก",
          en: "Merge two records straight from the members list, search any customer to merge even when the names differ, and invite non-members with a link or QR.",
        },
        href: "/features/members-loyalty",
      },
      {
        module: "commerce",
        title: {
          th: "POS: เครื่องรูดบัตร Beam Bolt+ (เบต้า)",
          en: "POS: Beam Bolt+ card terminal (Beta)",
        },
        body: {
          th: "จับคู่ Beam Bolt+ กับเครื่อง POS ยอดเงินส่งไปที่เครื่องรูดเอง ลูกค้าแตะบัตรหรือสแกน PromptPay แล้วบิลปิดเองทันที การรับบัตรผ่านเครื่องยังอยู่ในช่วงนำร่อง",
          en: "Pair a Beam Bolt+ with a register. The amount goes to the terminal, the customer taps a card or scans PromptPay, and the bill closes by itself. Card payments on the terminal are in a pilot.",
        },
        href: "/features/pos",
      },
      {
        module: "commerce",
        title: {
          th: "POS: VAT รายสินค้า และชื่อบน POS",
          en: "POS: per-product VAT and POS names",
        },
        body: {
          th: "ตั้งได้ทีละสินค้าว่าราคาขายรวม VAT หรือไม่ ตะกร้าเดียวมีทั้งสองแบบได้ และตั้งชื่อสั้นสำหรับหน้าจอขาย โดยใบกำกับภาษียังใช้ชื่อเต็ม",
          en: "Set per product whether the selling price includes VAT (one cart can mix both), and give products a short till name while tax invoices keep the full name.",
        },
        href: "/features/pos",
      },
      {
        module: "commerce",
        title: {
          th: "ชำระเงิน: เลือกผู้ให้บริการต่อวิธีชำระ และคัดลอกลิงก์",
          en: "Payments: gateway per method, copy the link",
        },
        body: {
          th: "เลือกได้ว่า PromptPay วิ่งผ่าน Beam หรือ SCB และบัตรผ่าน Beam หน้าจอ QR มีปุ่มคัดลอกหรือแชร์ลิงก์ชำระเงิน",
          en: "Choose Beam or SCB for PromptPay and Beam for cards. QR screens have a button to copy or share the payment link.",
        },
        href: "/features/pos",
      },
      {
        module: "commerce",
        title: {
          th: "เชื่อมเว็บไซต์ร้านค้า Khao Pad",
          en: "Khao Pad web store connector",
        },
        body: {
          th: "ออเดอร์และการคืนเงินจากเว็บ Khao Pad เข้า Tonbab เอง สต็อกและเลขพัสดุส่งกลับไปที่เว็บ ยอดขายเว็บลงบัญชีเป็นใบสำคัญรายวัน และ VAT ของการคืนเงินลงวันที่คืนจริง",
          en: "Orders and refunds from Khao Pad stores flow into Tonbab, stock and tracking numbers go back to the site, web sales post as a daily accounting voucher, and refund VAT books on the day of the refund.",
        },
        href: "/features/sales-channels",
      },
      {
        module: "platform",
        title: { th: "เปิดแอปเร็วขึ้น", en: "Faster to open" },
        body: {
          th: "หน้าเข้าสู่ระบบและทุกหน้าโหลดไฟล์น้อยลงตอนเปิดครั้งแรก โดยเฉพาะบนมือถือ",
          en: "The login page and every other page download less on first load, which helps most on phones.",
        },
      },
      {
        module: "platform",
        title: {
          th: "คุยกับทีม Tonbab ได้จากปุ่มแชท",
          en: "Chat with the Tonbab team",
        },
        body: {
          th: "ปุ่มแชทใหม่บนเว็บไซต์ tonbab.com และในแอป พิมพ์ถามได้เลย บนมือถือก็ใช้ง่าย และบอกเวลาที่ทีมจะตอบกลับ",
          en: "A new chat bubble on tonbab.com and in the app. Just type your question; it works well on phones and tells you when the team will reply.",
        },
      },
    ],
  },
];
