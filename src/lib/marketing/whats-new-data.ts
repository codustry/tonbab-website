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

export interface Release {
  /** ISO date of the release note. */
  date: string;
  title: Bi;
  summary: Bi;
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
