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
    // codustry/tonbab PRs merged 28–30 Dec 2026: #2394, #2402, #2406, #2408, #2412,
    // #2413, #2414, #2416, #2418, #2424, #2428, #2430, #2434, #2443, #2458 (accounting,
    // platform, people), #2390 + #2441 (compliance). Import items are in their own notes.
    date: "2026-12-30",
    title: {
      th: "อัปเดตส่งท้ายปี 2569",
      en: "Year-end 2026 update",
    },
    summary: {
      th: "ภาษีครบขึ้นในโมดูลบัญชี เมนูสร้างและปุ่มลัดคีย์บอร์ด พิมพ์วันที่แบบ พ.ศ. นักบัญชีภายนอกเข้าใช้ฟรี ขอลาได้จากทุกหน้า และ Tonbab AI ช่วยแนะนำ SoA",
      en: "More Thai tax in Accounting, a Create menu with keyboard shortcuts, Thai date typing, free outside-accountant seats, leave requests from anywhere, and Tonbab AI suggestions for the SoA.",
    },
    items: [
      {
        module: "accounting",
        title: {
          th: "ภ.พ.30 และไฟล์ยื่น ภ.ง.ด.3/53",
          en: "PP30 settlement and PND3/53 e-Filing file",
        },
        body: {
          th: "บันทึกว่ายื่น ภ.พ.30 แล้ว ระบบลงรายการล้างภาษีซื้อภาษีขายให้ (เลือกยกยอดหรือขอคืนเงินสด) และสร้างไฟล์ยื่น ภ.ง.ด.3/53 ทางอินเทอร์เน็ตตามรูปแบบกลางของกรมสรรพากร พร้อมตรวจก่อนอัปโหลด",
          en: "Mark a PP30 return as filed and Tonbab posts the VAT settlement (carry forward or cash refund). PND3/53 now come out as an RD e-Filing file, checked before you upload.",
        },
        href: "/docs/accounting/vat-pp30",
      },
      {
        module: "accounting",
        title: {
          th: "50 ทวิ ทีละหลายใบ และติดตาม 50 ทวิ จากลูกค้า",
          en: "Bulk 50 tawi and a customer certificate tracker",
        },
        body: {
          th: "พิมพ์ ทำ ZIP หรือส่งอีเมล 50 ทวิ ให้ผู้ขายได้ครั้งละถึง 100 ใบ และดูว่าลูกค้ารายไหนยังไม่ส่ง 50 ทวิ ให้เรา",
          en: "Print, ZIP or email up to 100 withholding certificates to vendors at once, and see which customers still owe you their 50 tawi.",
        },
        href: "/docs/accounting/withholding-tax-50-tawi",
      },
      {
        module: "accounting",
        title: {
          th: "เงินมัดจำ รับเงินเกิน และเช็กลิสต์ใบกำกับภาษี",
          en: "Deposits, overpayments and a tax invoice checklist",
        },
        body: {
          th: "รับเงินมัดจำแล้วหักในใบกำกับภาษีใบสุดท้าย เงินที่ลูกค้าจ่ายเกินเก็บเป็นเครดิตไว้หักหรือคืนได้ และใบกำกับภาษีเต็มรูปมีเช็กลิสต์ตามมาตรา 86/4 ไม่ครบออกไม่ได้",
          en: "Take deposits and deduct them on the final tax invoice, keep overpayments as customer credit to apply or refund, and a s.86/4 checklist blocks a full tax invoice until it is complete.",
        },
        href: "/docs/accounting/sales-documents",
      },
      {
        module: "accounting",
        title: {
          th: "หน้าแรกบัญชีเห็นตัวเลขก่อน",
          en: "Accounting home shows the numbers first",
        },
        body: {
          th: "สรุปและกราฟอยู่ด้านบน ตามด้วยงานที่ต้องทำ บันทึกว่ายื่นภาษีแล้วจากหน้าแรกได้ และรายการเอกสารมีมุมมองค้างชำระ เกินกำหนด พร้อมตัวกรอง",
          en: "Summary and charts on top, then your to-dos. Mark tax as filed from home, and document lists have Unpaid and Overdue views with filters.",
        },
        href: "/docs/accounting/accounting-overview",
      },
      {
        module: "accounting",
        title: {
          th: "นักบัญชีภายนอกและสำนักงานบัญชี",
          en: "Outside accountants and accounting offices",
        },
        body: {
          th: "ทุกแพ็กเกจเชิญนักบัญชีภายนอกได้ฟรี 2 ที่ เห็นเฉพาะบัญชีและภาษี และให้สำนักงานบัญชีเข้ามาทำงานในบริษัทได้โดยไม่เห็นเงินเดือน",
          en: "Every plan has 2 free outside-accountant seats that see accounting and tax only, and an accounting office can work in your company without seeing payroll.",
        },
        href: "/docs/getting-started/users-roles-permissions",
      },
      {
        module: "platform",
        title: {
          th: "เมนูสร้างและปุ่มลัดคีย์บอร์ด",
          en: "Create menu and keyboard shortcuts",
        },
        body: {
          th: "ปุ่มสร้างที่แถบด้านบนเปิดเอกสารใหม่ได้จากทุกหน้า กด C ตามด้วยตัวอักษร หรือ Alt+N และกด ? ดูปุ่มลัดทั้งหมด",
          en: "A Create button in the top bar starts a new document from any page. Press C then a letter, or Alt+N, and ? for the full list.",
        },
        href: "/docs/getting-started/switch-language-and-companies",
      },
      {
        module: "platform",
        title: {
          th: "พิมพ์วันที่แบบ พ.ศ.",
          en: "Type Thai dates",
        },
        body: {
          th: "ช่องวันที่ในโมดูลบัญชีรับ 27/12/2569 พิมพ์แต่ตัวเลขได้ พิมพ์ t คือวันนี้ และมีปฏิทินแบบไทย",
          en: "Accounting date boxes take 27/12/2569. Type digits only, t for today, with a Thai calendar.",
        },
        href: "/docs/getting-started/switch-language-and-companies",
      },
      {
        module: "people",
        title: {
          th: "ขอลาได้จากทุกหน้า",
          en: "Request leave from anywhere",
        },
        body: {
          th: "ฟอร์มขอลาเปิดได้จากทุกหน้า เห็นวันลาคงเหลือหลังลาทันที และผู้อนุมัติเห็นวันคงเหลือก่อนกดอนุมัติ",
          en: "Open the leave form from any page and see the balance after this leave. Approvers see it too before they approve.",
        },
        href: "/docs/people/leave-and-holidays",
      },
      {
        module: "compliance",
        earlyAccess: true,
        title: {
          th: "Tonbab AI แนะนำสถานะ SoA",
          en: "Tonbab AI suggests SoA statuses",
        },
        body: {
          th: "Tonbab AI อ่านข้อมูลในบริษัทแล้วแนะนำสถานะแต่ละข้อใน Statement of Applicability คุณกดรับ แก้ หรือข้ามทีละข้อ",
          en: "Tonbab AI reads your company data and suggests a status for each SoA clause. Accept, edit or skip each one.",
        },
        href: "/docs/compliance/compliance-audits",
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
  {
    // codustry/tonbab PRs merged 1–24 Dec 2026 (see the guide pages for each PR):
    // procurement #1801–#1903, #2054, #2088, #2129; inventory #1810, #1939, #1940, #2134;
    // CRM #1872–#2125; members #2099–#2311; chat and channels #2047–#2203; POS #2100–#2301;
    // people #1849–#2079, #2360. Import shipment items are in their own notes.
    date: "2026-12-20",
    title: {
      th: "อัปเดตต้นและกลางเดือนธันวาคม 2569",
      en: "Early and mid December 2026 update",
    },
    summary: {
      th: "ทีมขายและเขตการขาย ฟิลด์และกฎอัตโนมัติใน CRM สมาชิกพร้อมแต้มสะสม แชทจากมาร์เก็ตเพลส งานจัดซื้อแบบกระดานรอจัดหา และเงินเดือนกับวันลาที่ครบขึ้น",
      en: "Sales teams and territories, custom fields and automation in CRM, members with points, marketplace chat, a To source board for buyers, and fuller leave rules.",
    },
    items: [
      {
        module: "crm",
        title: {
          th: "ทีมขายและเขตการขาย",
          en: "Sales team and territories",
        },
        body: {
          th: "หน้าทีมขายรวมทีม เขตการขายบนแผนที่ (รวมลูกค้าต่างประเทศ) เป้าหมาย การส่งต่องาน และสิทธิ์การมองเห็น พร้อมคอมมิตยอดคาดการณ์และกฎอนุมัติส่วนลดหลายขั้น (Business ขึ้นไป)",
          en: "One Sales team page for the team, map-based territories (international customers too), targets, hand-over and visibility, plus forecast commit and multi-step discount approvals (Business and up).",
        },
        href: "/docs/crm/sales-team-and-territories",
      },
      {
        module: "crm",
        title: {
          th: "รายงาน CRM บันทึก แชร์ และส่งอีเมลได้",
          en: "CRM reports you can save, share and email",
        },
        body: {
          th: "บันทึกและแชร์รายงาน ตั้งส่งอีเมลตามรอบ มีรายงานแนวโน้ม 8 แบบ และโอกาสชนะดีลพร้อมเหตุผล",
          en: "Save and share reports, email them on a schedule, read 8 trend reports, and see each deal's win probability with reasons.",
        },
        href: "/docs/crm/kpi-and-reports",
      },
      {
        module: "crm",
        title: {
          th: "ฟิลด์ของคุณเองและกฎอัตโนมัติ",
          en: "Custom fields and automation",
        },
        body: {
          th: "เพิ่มช่องข้อมูลให้ดีล ลีด บริษัท และผู้ติดต่อ ตั้งกฎบังคับกรอกหรือซ่อน และสร้างกฎอัตโนมัติแจกลีด สร้างงาน และร่างข้อความ",
          en: "Add fields to deals, leads, companies and contacts, set required or hidden rules, and build automations that assign leads, create tasks and draft messages.",
        },
        href: "/docs/crm/custom-fields-and-automation",
      },
      {
        module: "crm",
        title: {
          th: "ลีดจากแชท QR และ Tonbab AI",
          en: "Leads from chats, QR and Tonbab AI",
        },
        body: {
          th: "ลีดเข้ามาเองจากแชท LINE และ Facebook หรือจาก QR แคมเปญ Tonbab AI อ่านแชท ภาพหน้าจอ และนามบัตรมากรอกลีดให้",
          en: "Leads arrive from LINE and Facebook chats or a campaign QR, and Tonbab AI reads chats, screenshots and business cards to fill them in.",
        },
        href: "/docs/crm/leads-and-campaigns",
      },
      {
        module: "crm",
        title: {
          th: "จัดการดีลทีละหลายรายการ",
          en: "Work on many deals at once",
        },
        body: {
          th: "ค้นลูกค้าได้ในช่องเดียว เห็นสาขาและเลขผู้เสียภาษี บันทึกมุมมองตาราง ส่งออก Excel แก้ดีลทีละหลายรายการ และเปิดดีลที่ปิดแล้วอีกครั้ง",
          en: "One search box for customers with branch badges, saved table views, Excel export, bulk edits on the table or board, and reopening closed deals.",
        },
        href: "/docs/crm/accounts-contacts-deals",
      },
      {
        module: "commerce",
        title: {
          th: "สมาชิก แต้มสะสม และของรางวัล",
          en: "Members, points and rewards",
        },
        body: {
          th: "ลูกค้าสมัครด้วย LINE หรืออีเมล สะสมแต้ม แลกคูปองที่ POS มีระดับสมาชิก ชวนเพื่อน และขอแต้มจากออเดอร์ Shopee, TikTok Shop, Lazada หรือใบเสร็จ",
          en: "Customers join with LINE or email, earn points, redeem coupons at the POS, move up tiers, invite friends and claim points for Shopee, TikTok Shop and Lazada orders or receipts.",
        },
        href: "/docs/commerce/points-and-rewards",
      },
      {
        module: "operation",
        title: {
          th: "กระดานรอจัดหาและส่งใบสั่งซื้อให้ผู้ขาย",
          en: "To source board and POs sent to suppliers",
        },
        body: {
          th: "ใบขอซื้อเข้ากระดานรอจัดหาแยกทีมจัดซื้อ ผู้ขอพิมพ์ชื่อสินค้าได้โดยไม่ต้องใส่ราคา ส่งใบสั่งซื้อทางอีเมลพร้อมบันทึกการยืนยัน และอนุมัติตามวงเงิน (Business ขึ้นไป)",
          en: "PRs land on a To source board split by buyer team, requesters can type an item name with no price, POs are emailed with confirmation tracking, and approval by amount is Business and up.",
        },
        href: "/docs/operation/purchase-requests",
      },
      {
        module: "operation",
        title: {
          th: "เบิกใช้ภายใน ซีเรียล และต้นทุน BOM",
          en: "Internal issue, serials and BOM cost",
        },
        body: {
          th: "เบิกของใช้ภายในเข้าแผนกหรืองาน แก้หรือเพิ่มซีเรียล เปิดติดตามซีเรียล/ล็อตให้สต็อกเดิม และต้นทุน BOM จากราคาซื้อล่าสุด",
          en: "Issue stock to a department or job, fix or add serials, start serial/lot tracking on existing stock, and cost BOMs from the last purchase.",
        },
        href: "/docs/operation/inventory-and-warehouses",
      },
      {
        module: "people",
        title: {
          th: "วันลาตามปีและสร้างบัญชีจากหน้าพนักงาน",
          en: "Leave by year and logins from the employee page",
        },
        body: {
          th: "ตั้งวันลาตามอายุงานพร้อมยกยอดอัตโนมัติ วันหยุดชดเชยไม่นับเป็นวันลา สร้างบัญชีเข้าระบบจากหน้าพนักงานพร้อมเอกสารต้อนรับ และส่งอีเมลเชิญสัมภาษณ์และข้อเสนองาน",
          en: "Set leave days by year with automatic carry-over, comp days off no longer count as leave, create logins from the employee page with a welcome sheet, and email interview invitations and offers.",
        },
        href: "/docs/people/employees",
      },
    ],
  },
];
