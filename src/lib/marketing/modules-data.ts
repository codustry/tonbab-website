/**
 * /modules/[module] content — bilingual pairs inline (same pattern and
 * rationale as compare-data.ts). Every feature listed here SHIPS TODAY (or says
 * "coming soon" in its title) in
 * the product (verified against the app's routes and release history) —
 * the honesty rules in CLAUDE.md apply to feature claims too.
 *
 * heroArt points at brand illustrations served from the site's own media
 * library (/api/media/…). screenshot is a slot for REAL app screenshots:
 * when absent the page renders a styled placeholder figure, so future
 * /api/media/<id> URLs can be dropped in here without code changes.
 */
import type { Bi } from "./compare-data";

export interface ModuleFeature {
  title: Bi;
  body: Bi;
  /** Calls AI and spends monthly AI credits — shows the same "✦ AI" mark the app does. */
  ai?: boolean;
  /** Optional deep link (locale-less path), e.g. a /features page. */
  href?: string;
}

export interface ModuleFeatureGroup {
  title: Bi;
  features: ModuleFeature[];
}

export interface WorkflowStep {
  title: Bi;
  body: Bi;
}

export interface DiagramNode {
  label: Bi;
  sub?: Bi;
}

export interface FaqEntry {
  q: Bi;
  a: Bi;
}

export interface ModuleContent {
  key: string;
  name: Bi;
  tagline: Bi;
  intro: Bi;
  /** Brand hero illustration (site media library, 16:9, white bg). */
  heroArt?: string;
  heroArtAlt?: Bi;
  /** Real app screenshot — absent until we have one; placeholder renders instead. */
  screenshot?: string;
  screenshotCaption: Bi;
  workflow: WorkflowStep[];
  diagram: DiagramNode[];
  featureGroups: ModuleFeatureGroup[];
  whoFor: Bi[];
  faq: FaqEntry[];
  /** Keys of related modules for cross-links. */
  related: string[];
}

export const modulesContent: ModuleContent[] = [
  {
    key: "operation",
    name: { en: "Operation — the ERP core", th: "Operation — หัวใจของ ERP" },
    tagline: {
      en: "Procurement, inventory, manufacturing, delivery, and job costing in one traceable loop.",
      th: "จัดซื้อ คลังสินค้า การผลิต การส่งของ และต้นทุนงาน ในวงจรเดียวที่ตรวจสอบย้อนกลับได้",
    },
    intro: {
      en: "From purchase request to delivery note, every step is captured, costed, and auditable. Open a Job Control and Tonbab links every PR, PO, work order and delivery to it — with the true cost rolling up live.",
      th: "ตั้งแต่ใบขอซื้อจนถึงใบส่งของ ทุกขั้นตอนถูกบันทึก คิดต้นทุน และตรวจสอบได้ เปิด Job Control หนึ่งใบ Tonbab จะเชื่อมทุก PR, PO, ใบสั่งผลิต และใบส่งของเข้าด้วยกัน — พร้อมต้นทุนจริงที่อัปเดตสด",
    },
    heroArt: "/api/media/tnb-art-module-operation",
    heroArtAlt: {
      en: "Illustration of the Operation module: procurement, warehouse, production and job costing connected in one loop",
      th: "ภาพประกอบโมดูล Operation: จัดซื้อ คลังสินค้า การผลิต และต้นทุนงานเชื่อมกันเป็นวงจรเดียว",
    },
    screenshotCaption: {
      en: "The Job Control page — live budget bar with every linked document",
      th: "หน้า Job Control — แถบงบประมาณสดพร้อมเอกสารที่เชื่อมโยงทั้งหมด",
    },
    workflow: [
      {
        title: { en: "Open a Job Control", th: "เปิด Job Control" },
        body: {
          en: "A job is the anchor for a customer order or internal project. Everything that follows — purchases, production, deliveries, expenses — links back to it, so cost and status always have one home.",
          th: "งาน (Job) คือจุดยึดของออเดอร์ลูกค้าหรือโปรเจกต์ภายใน ทุกอย่างที่ตามมา — การซื้อ การผลิต การส่งของ ค่าใช้จ่าย — เชื่อมกลับมาที่งานนี้ ต้นทุนและสถานะจึงมีบ้านเดียวเสมอ",
        },
      },
      {
        title: {
          en: "Purchase request & approval",
          th: "ใบขอซื้อและการอนุมัติ",
        },
        body: {
          en: "Anyone who needs material raises a PR. Multi-stage approval routes it to the right approvers, and edits after approval trigger re-approval — nothing slips through changed.",
          th: "ใครต้องการวัตถุดิบก็เปิด PR ได้ ระบบอนุมัติหลายชั้นส่งเรื่องถึงผู้อนุมัติที่ถูกต้อง และการแก้ไขหลังอนุมัติต้องอนุมัติซ้ำ — ไม่มีรายการแอบแก้หลุดรอด",
        },
      },
      {
        title: { en: "RFQ price comparison", th: "เปรียบเทียบราคา (RFQ)" },
        body: {
          en: "Collect vendor quotes side by side and award per line. Domestic mode compares plain THB; international mode ranks quotes by landed cost — FX, duty and freight included — so the cheapest unit price doesn't fool you.",
          th: "รวบรวมใบเสนอราคาจากผู้ขายมาเทียบกันแล้วเลือกผู้ชนะเป็นรายบรรทัด โหมดในประเทศเทียบราคาบาทตรง ๆ โหมดนำเข้าจัดอันดับตามต้นทุนถึงคลัง — รวม FX อากร และค่าขนส่ง — ราคาต่อหน่วยที่ถูกที่สุดจึงหลอกคุณไม่ได้",
        },
      },
      {
        title: {
          en: "Purchase order — goods and services",
          th: "ใบสั่งซื้อ — สินค้าและบริการ",
        },
        body: {
          en: "Awards become vendor-grouped POs. Service lines (freight, subcontract work) live on the same PO and post their cost straight to the job at receipt — no fake SKUs.",
          th: "ผลการคัดเลือกกลายเป็น PO จัดกลุ่มตามผู้ขาย รายการบริการ (ค่าขนส่ง งานจ้างภายนอก) อยู่บน PO เดียวกันและลงต้นทุนเข้างานทันทีเมื่อรับมอบ — ไม่ต้องสร้าง SKU ปลอม",
        },
      },
      {
        title: { en: "Goods receipt into stock", th: "รับของเข้าคลัง" },
        body: {
          en: "Receiving posts stock at true landed cost and re-averages inventory value (weighted-average costing). For imports, the Import Cost Card reconciles estimated duty and freight against actuals after arrival.",
          th: "การรับของบันทึกสต็อกด้วยต้นทุนถึงคลังจริงและเฉลี่ยมูลค่าคงคลังใหม่ (ต้นทุนเฉลี่ยถ่วงน้ำหนัก) งานนำเข้าใช้ Import Cost Card กระทบยอดอากรและค่าขนส่งประมาณการกับค่าใช้จ่ายจริงหลังของถึง",
        },
      },
      {
        title: { en: "Work order & production", th: "ใบสั่งผลิต" },
        body: {
          en: "Release a work order and materials are consumed by BOM. Routing covers in-house and subcontract steps; planned cost is snapshotted at release so variance against actual is visible, and QC holds quarantine suspect lots.",
          th: "ปล่อยใบสั่งผลิตแล้ววัตถุดิบถูกตัดตาม BOM ขั้นตอนการผลิตครอบคลุมทั้งในโรงงานและงานจ้างภายนอก ระบบบันทึกต้นทุนแผน ณ ตอนปล่อยงานให้เห็นส่วนต่างกับต้นทุนจริง และ QC hold กักล็อตที่มีปัญหาได้",
        },
      },
      {
        title: { en: "Delivery note", th: "ใบส่งของ" },
        body: {
          en: "Ship finished goods on a delivery note that issues stock and carries its cost into the job. Lot and serial genealogy means any shipped item traces back to its inputs.",
          th: "ส่งสินค้าสำเร็จรูปด้วยใบส่งของที่ตัดสต็อกและนำต้นทุนเข้างาน ระบบสืบย้อนล็อตและซีเรียลทำให้สินค้าทุกชิ้นที่ส่งออกไปตามกลับถึงวัตถุดิบต้นทางได้",
        },
      },
      {
        title: {
          en: "Job costing closes the loop",
          th: "ปิดวงจรด้วยต้นทุนงาน",
        },
        body: {
          en: "POs, work orders, deliveries, services and expenses roll into one job view with a live budget bar. Close the job and hand clean numbers to your accountant's software — or post them straight to Tonbab's own Accounting ledger, on every plan.",
          th: "PO ใบสั่งผลิต การส่งของ งานบริการ และค่าใช้จ่าย รวมเป็นมุมมองงานเดียวพร้อมแถบงบประมาณสด ปิดงานแล้วส่งตัวเลขสะอาด ๆ ให้โปรแกรมบัญชีที่ใช้อยู่ — หรือลงบัญชีในโมดูลบัญชีของ Tonbab ได้เลย มีในทุกแพ็กเกจ",
        },
      },
    ],
    diagram: [
      {
        label: { en: "PR", th: "ใบขอซื้อ" },
        sub: { en: "request + approval", th: "ขอซื้อ + อนุมัติ" },
      },
      {
        label: { en: "RFQ", th: "เทียบราคา" },
        sub: { en: "landed-cost ranking", th: "จัดอันดับต้นทุนจริง" },
      },
      {
        label: { en: "PO", th: "ใบสั่งซื้อ" },
        sub: { en: "goods + services", th: "สินค้า + บริการ" },
      },
      {
        label: { en: "Goods receipt", th: "รับของ" },
        sub: { en: "stock at AVCO", th: "สต็อกต้นทุนเฉลี่ย" },
      },
      {
        label: { en: "Work order", th: "ใบสั่งผลิต" },
        sub: { en: "BOM + routing + QC", th: "BOM + ขั้นตอน + QC" },
      },
      {
        label: { en: "Delivery note", th: "ใบส่งของ" },
        sub: { en: "issue + trace", th: "ตัดสต็อก + สืบย้อน" },
      },
      {
        label: { en: "Job costing", th: "ต้นทุนงาน" },
        sub: { en: "live budget bar", th: "แถบงบประมาณสด" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Procurement", th: "จัดซื้อ" },
        features: [
          {
            title: { en: "Multi-stage PR approval", th: "อนุมัติ PR หลายชั้น" },
            body: {
              en: "Approval chains with re-approval on substitution or edit, and a history timeline on every request.",
              th: "สายอนุมัติหลายชั้น แก้ไขหรือเปลี่ยนสินค้าต้องอนุมัติซ้ำ พร้อมไทม์ไลน์ประวัติบนทุกใบขอซื้อ",
            },
          },
          {
            title: { en: "RFQ price comparison", th: "ตารางเปรียบเทียบราคา" },
            body: {
              en: "Quotes side by side, per-line awards, domestic THB mode and international landed-cost mode.",
              th: "ใบเสนอราคาเทียบกันเป็นตาราง เลือกผู้ชนะรายบรรทัด มีโหมดในประเทศ (บาท) และโหมดนำเข้า (ต้นทุนถึงคลัง)",
            },
          },
          {
            title: { en: "Vendor-grouped POs", th: "PO จัดกลุ่มตามผู้ขาย" },
            body: {
              en: "Awards collapse into one PO per vendor; agreed prices and minimum quantities live on the vendor-product record.",
              th: "ผลการคัดเลือกรวมเป็น PO เดียวต่อผู้ขาย ราคาตกลงและขั้นต่ำการสั่งซื้อเก็บบนข้อมูลผู้ขาย-สินค้า",
            },
          },
          {
            title: { en: "Service PO lines", th: "รายการบริการบน PO" },
            body: {
              en: "Freight and subcontract services on the same PO — no fake SKUs, cost posts to the job at receipt.",
              th: "ค่าขนส่งและงานจ้างภายนอกอยู่บน PO เดียวกัน — ไม่ต้องสร้าง SKU ปลอม ต้นทุนลงเข้างานเมื่อรับมอบ",
            },
          },
          {
            title: { en: "Shortage-driven draft PRs", th: "ร่าง PR จากของขาด" },
            body: {
              en: "Work-order material shortages pool by vendor into draft PRs — proposed for review, never auto-submitted.",
              th: "วัตถุดิบขาดจากใบสั่งผลิตถูกรวมตามผู้ขายเป็นร่าง PR — ระบบเสนอให้ตรวจ แต่ไม่ส่งอนุมัติเอง",
            },
          },
          {
            title: { en: "Approval by amount", th: "อนุมัติตามวงเงิน" },
            body: {
              en: "Company thresholds decide who approves each PR and PO, and a PO re-approves per line when it drifts from its PR or price tolerance. Business and up; an add-on on Standard. Simple one-approver PRs and POs are on every plan.",
              th: "กำหนดวงเงินของบริษัทว่าใครอนุมัติ PR และ PO แต่ละใบ และ PO ต้องอนุมัติซ้ำรายบรรทัดเมื่อราคาหรือจำนวนเกินจาก PR หรือเกณฑ์ที่ตั้งไว้ มีใน Business ขึ้นไป และซื้อเพิ่มได้ใน Standard ส่วนการอนุมัติ PR และ PO แบบผู้อนุมัติคนเดียวมีทุกแพ็กเกจ",
            },
          },
          {
            title: { en: "Three-way match", th: "ตรวจสามทาง (3-way match)" },
            body: {
              en: "A vendor bill is checked against its PO and goods receipt (or work acceptance) before it is paid.",
              th: "บิลผู้ขายถูกตรวจเทียบกับ PO และใบรับสินค้า (หรือใบตรวจรับงาน) ก่อนจ่ายเงิน",
            },
          },
          {
            title: {
              en: "Free items and VAT-inclusive prices",
              th: "ของแถมและราคารวม VAT",
            },
            body: {
              en: "Free-of-charge lines and VAT-inclusive prices on PRs and POs, calculated at exactly 7%.",
              th: "รายการของแถม (FOC) และราคารวม VAT บน PR และ PO คำนวณ VAT 7% ตรงตามจริง",
            },
          },
        ],
      },
      {
        title: {
          en: "Imports & landed cost (every plan)",
          th: "งานนำเข้าและต้นทุนถึงคลัง (ทุกแพ็กเกจ)",
        },
        features: [
          {
            title: { en: "Import Cost Card", th: "Import Cost Card" },
            body: {
              en: "FX, Incoterms, HS codes, duty and freight per import — estimated at order, reconciled to actuals after arrival.",
              th: "FX, Incoterms, HS code, อากร และค่าขนส่งต่อการนำเข้าแต่ละครั้ง — ประมาณการตอนสั่ง กระทบยอดกับค่าจริงหลังของถึง",
            },
          },
          {
            title: {
              en: "Landed cost into inventory",
              th: "ต้นทุนนำเข้าเข้าคลังจริง",
            },
            body: {
              en: "Duty and freight land in the unit cost of stock, so margins and job costs use the true number.",
              th: "อากรและค่าขนส่งถูกรวมเข้าต้นทุนต่อหน่วยของสต็อก กำไรและต้นทุนงานจึงใช้ตัวเลขจริง",
            },
          },
          {
            title: { en: "Per-vendor currency", th: "สกุลเงินรายผู้ขาย" },
            body: {
              en: "A THB vendor inside an import RFQ stays plain THB — no FX noise where it doesn't belong.",
              th: "ผู้ขายในประเทศที่อยู่ใน RFQ นำเข้า ยังคงเป็นราคาบาทล้วน — ไม่มี FX มาปนในที่ที่ไม่ควรมี",
            },
          },
          {
            title: {
              en: "Inbound shipments board",
              th: "บอร์ดติดตามการขนส่งขาเข้า",
            },
            body: {
              en: "Group POs into shipments, follow each leg, allocate freight, duty and bank fees per line, and receive per shipment.",
              th: "รวม PO เป็นชิปเมนต์ ติดตามทีละช่วงการขนส่ง ปันส่วนค่าขนส่ง อากร และค่าธรรมเนียมธนาคารลงรายบรรทัด แล้วรับของตามชิปเมนต์",
            },
          },
          {
            title: {
              en: "Tonbab AI reads import documents",
              th: "Tonbab AI อ่านเอกสารนำเข้า",
            },
            body: {
              en: "Drop an invoice, bill of lading or customs entry and AI drafts the charges for you to check.",
              th: "วางใบแจ้งหนี้ ใบตราส่ง หรือใบขนสินค้า แล้ว AI ร่างรายการค่าใช้จ่ายให้ตรวจ",
            },
            ai: true,
          },
          {
            title: { en: "Landed-cost sheet", th: "ใบสรุปต้นทุนนำเข้า" },
            body: {
              en: "A printable landed-cost sheet per import PO: goods, freight, duty and fees per line, estimate next to actual.",
              th: "พิมพ์ใบสรุปต้นทุนนำเข้าของ PO แต่ละใบได้ แสดงค่าสินค้า ค่าขนส่ง อากร และค่าธรรมเนียมรายบรรทัด เทียบประมาณการกับค่าจริง",
            },
          },
          {
            title: {
              en: "Customs receipt and import VAT check",
              th: "ใบเสร็จศุลกากรและตรวจฐาน VAT นำเข้า",
            },
            body: {
              en: "Record the customs receipt with duty, excise and interior taxes; Tonbab checks the import VAT base. Partial actual charges draw down their estimate, so nothing is counted twice.",
              th: "บันทึกใบเสร็จศุลกากรพร้อมอากร ภาษีสรรพสามิต และภาษีมหาดไทย ระบบตรวจฐาน VAT นำเข้าให้ ค่าใช้จ่ายจริงที่มาทีละส่วนจะหักจากยอดประมาณการ ไม่นับซ้ำ",
            },
          },
          {
            title: {
              en: "Supplier bills in their currency",
              th: "บิลผู้ขายต่างประเทศในสกุลเงินของเขา",
            },
            body: {
              en: "Bill an import PO in the supplier's currency; the baht value and exchange difference follow.",
              th: "ตั้งบิลจาก PO นำเข้าในสกุลเงินของผู้ขาย ระบบคิดมูลค่าเป็นบาทและผลต่างอัตราแลกเปลี่ยนให้",
            },
          },
        ],
      },
      {
        title: {
          en: "Import advantage (FTA and duty refunds)",
          th: "สิทธิประโยชน์นำเข้า (FTA และคืนอากร)",
        },
        features: [
          {
            title: {
              en: "Origin on every line",
              th: "ประเทศกำเนิดทุกบรรทัด",
            },
            body: {
              en: "Each PO and customs line carries its origin, the trade agreement you expect and the duty saved against the normal rate.",
              th: "ทุกบรรทัดของ PO และใบขนสินค้ามีประเทศกำเนิด ความตกลงการค้าที่จะใช้ และอากรที่ประหยัดได้เทียบกับอัตราปกติ",
            },
          },
          {
            title: {
              en: "Certificate of origin register",
              th: "ทะเบียนหนังสือรับรองถิ่นกำเนิด (C/O)",
            },
            body: {
              en: "Keep every C/O with its scan and validity, linked to the shipments it covers.",
              th: "เก็บ C/O ทุกใบพร้อมไฟล์สแกนและวันหมดอายุ ผูกกับชิปเมนต์ที่ใช้",
            },
          },
          {
            title: {
              en: '"FTA savings missed" report',
              th: "รายงานสิทธิ FTA ที่ไม่ได้ใช้",
            },
            body: {
              en: "Shows imports that paid the normal rate when a preference rate was available. Rates come only from rates you confirmed or your own past declarations.",
              th: "แสดงรายการนำเข้าที่เสียอากรอัตราปกติ ทั้งที่ใช้สิทธิลดอากรได้ อัตราที่ใช้มาจากอัตราที่คุณยืนยันหรือใบขนในอดีตของบริษัทเท่านั้น",
            },
          },
          {
            title: { en: "Duty refund tracker", th: "ติดตามการขอคืนอากร" },
            body: {
              en: "Refund claims with their legal deadline clocks, so a refund right isn't lost by waiting too long.",
              th: "บันทึกคำขอคืนอากรพร้อมนับถอยหลังถึงกำหนดตามกฎหมาย ไม่เสียสิทธิเพราะยื่นช้า",
            },
          },
        ],
      },
      {
        // App plans.ts F('export', 'business'); the export tax side has no plan gate.
        title: {
          en: "Export (Business and Enterprise)",
          th: "งานส่งออก (Business และ Enterprise)",
        },
        features: [
          {
            title: {
              en: "Proforma, commercial invoice and packing list",
              th: "Proforma, Commercial Invoice และ Packing List",
            },
            body: {
              en: "Export details on quotations and invoices, HS codes and weights per line, packing lists with shipping marks, and a phone screen for packing.",
              th: "ข้อมูลส่งออกบนใบเสนอราคาและใบแจ้งหนี้ พิกัด HS และน้ำหนักรายบรรทัด Packing List พร้อมฉลากหีบห่อ และหน้าจอแพ็กของบนมือถือ",
            },
            href: "/docs/trade/export-invoices",
          },
          {
            title: {
              en: "Export shipments and certificates of origin",
              th: "ชิปเมนต์ขาออกและหนังสือรับรองถิ่นกำเนิด",
            },
            body: {
              en: "A board of shipments with cut-offs, the ใบขน and a document checklist, the shipping instruction, and a CO register with origin approvals and an RVC estimate.",
              th: "บอร์ดชิปเมนต์พร้อมวันคัตออฟ ใบขน และรายการเอกสาร ใบสั่งการขนส่ง และทะเบียน CO พร้อมผลตรวจถิ่นกำเนิดและการประมาณ RVC",
            },
            href: "/docs/trade/export-shipments",
          },
          {
            title: {
              en: "Export costs, margin and the evidence pack",
              th: "ค่าใช้จ่ายส่งออก กำไร และชุดหลักฐาน",
            },
            body: {
              en: "Charges by Incoterm with the margin per shipment, and a PDF or ZIP evidence pack for 0% VAT. The 0% VAT lines, PP30 line 2 and VAT refund tracking stay on every plan.",
              th: "ค่าใช้จ่ายตาม Incoterm พร้อมกำไรขั้นต้นต่อชิปเมนต์ และชุดหลักฐาน VAT 0% เป็น PDF หรือ ZIP ส่วนรายการ VAT 0% ช่องที่ 2 ของ ภ.พ.30 และการติดตามเงินคืนภาษีใช้ได้ทุกแพ็กเกจ",
            },
            href: "/docs/trade/export-overview",
          },
        ],
      },
      {
        title: { en: "Inventory", th: "คลังสินค้า" },
        features: [
          {
            title: {
              en: "Weighted-average costing",
              th: "ต้นทุนเฉลี่ยถ่วงน้ำหนัก",
            },
            body: {
              en: "Real-time stock value across warehouses; adjustments require a unit cost so valuation never drifts silently.",
              th: "มูลค่าสต็อกเรียลไทม์ทุกคลัง การปรับปรุงต้องระบุต้นทุนต่อหน่วยเสมอ มูลค่าคลังจึงไม่เพี้ยนแบบเงียบ ๆ",
            },
          },
          {
            title: {
              en: "Internal & external warehouses",
              th: "คลังภายในและภายนอก",
            },
            body: {
              en: "Own warehouses plus subcontractor and customer locations — transfers move stock between all of them.",
              th: "คลังของบริษัทเอง บวกคลังที่ผู้รับจ้างช่วงและที่ลูกค้า — โอนย้ายสต็อกระหว่างกันได้ทั้งหมด",
            },
          },
          {
            title: {
              en: "Lot & serial traceability",
              th: "ติดตามล็อตและซีเรียล",
            },
            body: {
              en: "FEFO picking, QC hold and quarantine, forward and backward genealogy — find every affected item in seconds.",
              th: "หยิบแบบ FEFO, กัก QC และ quarantine, สืบย้อนไปข้างหน้า-ถอยหลัง — หาสินค้าที่กระทบได้ในไม่กี่วินาที",
            },
          },
          {
            title: {
              en: "Full movement history",
              th: "ประวัติการเคลื่อนไหวครบ",
            },
            body: {
              en: "Every receipt, issue, transfer and adjustment is a ledger entry with who, when, and which document.",
              th: "ทุกการรับ จ่าย โอน และปรับปรุง เป็นรายการบัญชีสต็อกที่บอกว่าใครทำ เมื่อไหร่ อ้างเอกสารใบไหน",
            },
          },
          {
            ai: true,
            href: "/features/ai-count",
            title: {
              en: "AI Count from one photo",
              th: "นับของจากรูปเดียวด้วย AI",
            },
            body: {
              en: "In the pack station, photograph a pile of pipes, boxes or bottles: AI dots every item, staff correct the dots and save the count with a proof photo. 1–2 AI credits per photo however many items, processed by Tonbab AI; it never changes stock by itself.",
              th: "ในสถานีแพ็ก ถ่ายรูปกองท่อ กล่อง หรือขวด AI จุดบนทุกชิ้น พนักงานแก้จุดแล้วเก็บจำนวนพร้อมรูปหลักฐาน ใช้ 1–2 เครดิต AI ต่อรูป ไม่ว่าจะนับได้กี่ชิ้น ประมวลผลด้วย Tonbab AI และไม่ปรับสต็อกเอง",
            },
          },
          {
            title: { en: "Consignment stock", th: "สต็อกฝากขาย" },
            body: {
              en: "Deliver into a customer's consignment location, confirm receipt and invoice on sell-through.",
              th: "ส่งของเข้าคลังฝากขายของลูกค้า ยืนยันการรับ และออกบิลตามยอดที่ขายได้จริง",
            },
          },
          {
            title: {
              en: "Serials fixed after the fact",
              th: "แก้และเพิ่มซีเรียลย้อนหลังได้",
            },
            body: {
              en: "Convert existing stock to lot or serial tracking, add missing serials after a goods receipt, and correct a mistyped one with a trail.",
              th: "แปลงสต็อกเดิมให้ติดตามล็อตหรือซีเรียล เพิ่มซีเรียลที่ตกหล่นหลังรับของ และแก้เลขที่พิมพ์ผิดโดยมีประวัติ",
            },
          },
          {
            title: {
              en: "Packaging and box suggestions",
              th: "บรรจุภัณฑ์และแนะนำกล่อง",
            },
            body: {
              en: "A packaging master with Thai postal box sizes, tape calculation and a recommended box per order.",
              th: "ข้อมูลบรรจุภัณฑ์พร้อมขนาดกล่องไปรษณีย์ไทย คำนวณเทป และแนะนำกล่องที่เหมาะกับแต่ละออเดอร์",
            },
          },
        ],
      },
      {
        title: { en: "Manufacturing", th: "การผลิต" },
        features: [
          {
            title: { en: "BOM consumption", th: "ตัดวัตถุดิบตาม BOM" },
            body: {
              en: "Release a work order and materials issue by bill of materials, from whichever warehouse holds them.",
              th: "ปล่อยใบสั่งผลิตแล้ววัตถุดิบถูกตัดตามสูตรการผลิต จากคลังไหนก็ได้ที่มีของ",
            },
          },
          {
            title: {
              en: "Routing with subcontract steps",
              th: "ขั้นตอนผลิตรวมงานจ้างภายนอก",
            },
            body: {
              en: "Model in-house and outsourced steps in one route; subcontract cost arrives via service PO lines.",
              th: "วางขั้นตอนทั้งในโรงงานและจ้างภายนอกในเส้นทางเดียว ต้นทุนจ้างช่วงเข้ามาทางรายการบริการบน PO",
            },
          },
          {
            title: {
              en: "Yield, scrap & variance",
              th: "ผลผลิต ของเสีย และส่วนต่าง",
            },
            body: {
              en: "Planned cost snapshotted at release; record yield and scrap and see variance to actual per order.",
              th: "บันทึกต้นทุนแผน ณ ตอนปล่อยงาน กรอกผลผลิตและของเสียแล้วเห็นส่วนต่างกับต้นทุนจริงรายใบสั่ง",
            },
          },
          {
            title: { en: "QC hold & quarantine", th: "กัก QC และ quarantine" },
            body: {
              en: "Suspect lots are quarantined out of available stock until QC releases them.",
              th: "ล็อตที่สงสัยถูกกักออกจากสต็อกพร้อมใช้ จนกว่า QC จะปล่อยผ่าน",
            },
          },
        ],
      },
      {
        title: {
          en: "Quality (Business and up)",
          th: "คุณภาพ (Business ขึ้นไป)",
        },
        features: [
          {
            title: {
              en: "Inspection lots & usage decision",
              th: "ล็อตตรวจและการตัดสินผล",
            },
            body: {
              en: "Held goods receipts and QC work orders open an inspection lot. Accept, reject or rework, with a reason, decided once.",
              th: "การรับของที่กักไว้และใบสั่งผลิตที่รอ QC เปิดล็อตตรวจให้เอง ตัดสิน ผ่าน ไม่ผ่าน หรือแก้ไข พร้อมเหตุผล ตัดสินครั้งเดียว",
            },
            href: "/features/quality-ncr",
          },
          {
            title: {
              en: "NCR (non-conformance report)",
              th: "ใบ NCR (รายงานสิ่งที่ไม่เป็นไปตามข้อกำหนด)",
            },
            body: {
              en: "Rejects open a numbered NCR: rework, scrap, return to vendor (a draft vendor return) or use as is, plus a corrective action with an owner and due date.",
              th: "ของไม่ผ่านได้ใบ NCR พร้อมเลขที่ เลือกแก้ไข ทิ้ง คืนผู้ขาย (ได้ร่างใบคืนสินค้า) หรือใช้ตามสภาพ พร้อมการแก้ไขป้องกัน ผู้รับผิดชอบ และวันครบกำหนด",
            },
          },
          {
            title: { en: "Supplier NCR record", th: "ประวัติ NCR ของผู้ขาย" },
            body: {
              en: "Each supplier page shows its NCRs, open ones and quantity affected over the last 12 months.",
              th: "หน้าผู้ขายแสดงจำนวน NCR ที่เปิดอยู่ และจำนวนของที่มีปัญหา ย้อนหลัง 12 เดือน",
            },
          },
          {
            title: {
              en: "Compliance & Audits (early access)",
              th: "มาตรฐานและการตรวจประเมิน (early access)",
            },
            body: {
              en: "ISO 9001 requirements in Thai, a certificate register, a Statement of Applicability and controlled documents. Invite-only, Business and Enterprise.",
              th: "ข้อกำหนด ISO 9001 ภาษาไทย ทะเบียนใบรับรอง Statement of Applicability และเอกสารควบคุม เปิดแบบเชิญ สำหรับแพ็กเกจ Business และ Enterprise",
            },
            href: "/features/compliance-audits",
          },
        ],
      },
      {
        title: { en: "Job costing & delivery", th: "ต้นทุนงานและการส่งมอบ" },
        features: [
          {
            title: { en: "Live budget bar", th: "แถบงบประมาณสด" },
            body: {
              en: "One job view rolls up PO commitments, material issues, services and expenses against budget, live.",
              th: "มุมมองงานเดียวรวมภาระผูกพันจาก PO การเบิกวัตถุดิบ งานบริการ และค่าใช้จ่าย เทียบงบประมาณแบบสด",
            },
          },
          {
            title: {
              en: "Delivery notes that cost",
              th: "ใบส่งของที่คิดต้นทุน",
            },
            body: {
              en: "Shipping issues stock at its true average cost and books it to the job — no end-of-month surprises.",
              th: "การส่งของตัดสต็อกด้วยต้นทุนเฉลี่ยจริงและบันทึกเข้างาน — ไม่มีเซอร์ไพรส์ตอนสิ้นเดือน",
            },
          },
          {
            title: { en: "Hand-off to accounting", th: "ส่งต่อให้ฝ่ายบัญชี" },
            body: {
              en: "Close the job with clean, exportable numbers for your accounting software — or post to Tonbab Accounting (every plan).",
              th: "ปิดงานด้วยตัวเลขสะอาดพร้อมส่งออกให้โปรแกรมบัญชีของคุณ — หรือลงโมดูลบัญชีของ Tonbab (ทุกแพ็กเกจ)",
            },
          },
          {
            title: {
              en: "Cost and profit centres",
              th: "ศูนย์ต้นทุนและศูนย์กำไร",
            },
            body: {
              en: "P&L by department and by profit centre, with allocation rules and a review queue. Business and up; an add-on on Standard. Choosing a department on a PR or PO works on every plan.",
              th: "ดูกำไรขาดทุนแยกตามแผนกและศูนย์กำไร พร้อมกฎปันส่วนและหน้าตรวจทาน มีใน Business ขึ้นไป และซื้อเพิ่มได้ใน Standard ส่วนการเลือกแผนกบน PR และ PO ใช้ได้ทุกแพ็กเกจ",
            },
          },
        ],
      },
      {
        title: { en: "Logistics", th: "การขนส่ง" },
        features: [
          {
            title: { en: "Shipment tracking", th: "ติดตามการจัดส่ง" },
            body: {
              en: "One screen to follow deliveries that are on their way.",
              th: "หน้าเดียวติดตามงานส่งของที่กำลังเดินทาง",
            },
          },
          {
            title: {
              en: "Delivery trips and driver view",
              th: "รอบรถและหน้าจอคนขับ",
            },
            body: {
              en: "Plan trips; the driver works one stop at a time on a phone: call, navigate, mark delivered with a photo, or record why it failed.",
              th: "จัดรอบรถ คนขับทำงานทีละจุดบนมือถือ: โทร นำทาง บันทึกว่าส่งแล้วพร้อมรูปถ่าย หรือระบุเหตุที่ส่งไม่ได้",
            },
          },
          {
            title: { en: "Returns", th: "การคืนสินค้า" },
            body: {
              en: "Return notes for goods coming back from customers and going back to suppliers.",
              th: "ใบคืนสินค้า ทั้งลูกค้าคืนเข้ามาและคืนให้ผู้ขาย",
            },
          },
        ],
      },
      {
        title: { en: "Assets & fleet", th: "ทรัพย์สินและยานพาหนะ" },
        features: [
          {
            title: { en: "Asset register", th: "ทะเบียนทรัพย์สิน" },
            body: {
              en: "Machines, tools and vehicles with photos, QR tags, history and who holds them.",
              th: "เครื่องจักร เครื่องมือ และยานพาหนะ พร้อมรูปถ่าย ป้าย QR ประวัติ และผู้ถือครอง",
            },
          },
          {
            title: {
              en: "Documents with expiry",
              th: "เอกสารพร้อมวันหมดอายุ",
            },
            body: {
              en: "Tax, insurance and inspection papers with reminders 30 and 7 days ahead, on one expiry board.",
              th: "ภาษีรถ ประกัน และใบตรวจสภาพ แจ้งเตือนล่วงหน้า 30 และ 7 วัน รวมไว้ในบอร์ดเดียว",
            },
          },
          {
            title: { en: "Meters and maintenance", th: "เลขไมล์และการซ่อมบำรุง" },
            body: {
              en: "Odometer and hour readings drive preventive maintenance; breakdowns become repair jobs in Workshop, with cost per asset.",
              th: "เลขไมล์และชั่วโมงใช้งานกำหนดรอบซ่อมบำรุง งานเสียกลายเป็นงานซ่อมในเวิร์กช็อป และเห็นต้นทุนต่อทรัพย์สิน",
            },
            href: "/modules/workshop",
          },
          {
            title: { en: "Fuel and toll cards", th: "บัตรน้ำมันและบัตรทางด่วน" },
            body: {
              en: "Import card statements, match them to vehicles and drivers, and spot entries that don't add up.",
              th: "นำเข้ารายการบัตร จับคู่กับรถและคนขับ และเห็นรายการที่ผิดปกติ",
            },
          },
        ],
      },
      {
        title: {
          en: "Units, lots & job extras",
          th: "หน่วยนับ ล็อต และงานเสริม",
        },
        features: [
          {
            title: { en: "Any unit of measure", th: "หน่วยนับใดก็ได้" },
            body: {
              en: "Buy in boxes, stock in pieces, sell in metres — per-product conversions, enforced on every stock document.",
              th: "ซื้อเป็นกล่อง เก็บเป็นชิ้น ขายเป็นเมตร — ตั้งอัตราแปลงรายสินค้า และบังคับใช้ในเอกสารสต็อกทุกใบ",
            },
          },
          {
            title: { en: "Lots bind automatically", th: "ผูกล็อตอัตโนมัติ" },
            body: {
              en: "Lot-tracked items pick up their lot on every movement, so traceability doesn't depend on someone remembering.",
              th: "สินค้าที่ติดตามล็อตจะผูกล็อตให้ทุกครั้งที่เคลื่อนไหว การสืบย้อนจึงไม่ขึ้นกับว่าใครจำได้",
            },
          },
          {
            title: {
              en: "Service jobs on a Job Control",
              th: "งานบริการภายใต้ Job Control",
            },
            body: {
              en: "Open a repair or service job from a project; its parts and labour roll into the same job cost.",
              th: "เปิดงานซ่อมหรืองานบริการจากโปรเจกต์ได้ ค่าอะไหล่และค่าแรงรวมเข้าต้นทุนงานเดียวกัน",
            },
          },
          {
            title: { en: "One approvals inbox", th: "กล่องอนุมัติเดียว" },
            body: {
              en: "PRs, POs and expenses wait in one inbox with email nudges — approve from your phone.",
              th: "PR, PO และค่าใช้จ่ายรอในกล่องเดียวพร้อมอีเมลเตือน — อนุมัติจากมือถือได้",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Manufacturers and assemblers who need BOM, routing and true production cost per order.",
        th: "โรงงานผลิตและประกอบ ที่ต้องการ BOM ขั้นตอนผลิต และต้นทุนผลิตจริงรายออเดอร์",
      },
      {
        en: "Importer-distributors who live and die by landed cost, FX and duty.",
        th: "ผู้นำเข้า-จัดจำหน่าย ที่อยู่ได้ด้วยต้นทุนถึงคลัง FX และอากรที่แม่นยำ",
      },
      {
        en: "Project and made-to-order businesses that quote a job and must know if it made money.",
        th: "ธุรกิจรับทำตามสั่งหรือรายโปรเจกต์ ที่เสนอราคางานแล้วต้องรู้ว่างานนั้นกำไรหรือขาดทุน",
      },
      {
        en: "Teams graduating from spreadsheets who want approvals and traceability without the cost and setup of a big-enterprise ERP.",
        th: "ทีมที่โตเกินสเปรดชีต อยากได้การอนุมัติและการตรวจสอบย้อนกลับ โดยไม่ต้องลงทุนและตั้งค่าแบบ ERP องค์กรใหญ่",
      },
    ],
    faq: [
      {
        q: {
          en: "Does Tonbab include accounting?",
          th: "Tonbab มีระบบบัญชีไหม",
        },
        a: {
          en: "Yes — Tonbab's own Accounting module is included in every plan. Operation also works perfectly well without it: it handles the operational documents and costing, then exports clean numbers for your accountant or accounting software — most Thai SMEs already have an accountant they trust.",
          th: "มี — โมดูลบัญชีของ Tonbab รวมอยู่ในทุกแพ็กเกจ และ Operation ก็ใช้งานได้เต็มที่โดยไม่ต้องมีโมดูลบัญชี: ดูแลเอกสารปฏิบัติการและต้นทุน แล้วส่งออกตัวเลขสะอาด ๆ ให้สำนักงานบัญชีหรือโปรแกรมบัญชีของคุณ — SME ไทยส่วนใหญ่มีนักบัญชีที่ไว้ใจอยู่แล้ว",
        },
      },
      {
        q: { en: "How is inventory valued?", th: "คลังสินค้าคิดมูลค่าอย่างไร" },
        a: {
          en: "Weighted-average cost (AVCO), recalculated on every receipt. Lot-tracked items pick by FEFO — first expired, first out.",
          th: "ต้นทุนเฉลี่ยถ่วงน้ำหนัก (AVCO) คำนวณใหม่ทุกครั้งที่รับของ สินค้าที่ติดตามล็อตหยิบแบบ FEFO — หมดอายุก่อน จ่ายก่อน",
        },
      },
      {
        q: {
          en: "Can it really handle imports?",
          th: "งานนำเข้าเอาอยู่จริงไหม",
        },
        a: {
          en: "Yes — the Import Cost Card carries FX, Incoterms, HS codes, duty and freight, estimates landed cost at order time, and reconciles against actual charges after the shipment arrives. It also tracks origin and certificates of origin, shows FTA savings you missed, and counts down duty refund deadlines. All of this is on every plan. Export pages are on Business and Enterprise.",
          th: "ได้จริง — Import Cost Card เก็บ FX, Incoterms, HS code, อากร และค่าขนส่ง ประมาณต้นทุนถึงคลังตั้งแต่ตอนสั่ง และกระทบยอดกับค่าใช้จ่ายจริงหลังของถึง นอกจากนี้ยังเก็บประเทศกำเนิดและ C/O แสดงสิทธิ FTA ที่ไม่ได้ใช้ และนับถอยหลังกำหนดขอคืนอากรให้ด้วย ทั้งหมดนี้ใช้ได้ทุกแพ็กเกจ ส่วนหน้าส่งออกอยู่ใน Business และ Enterprise",
        },
      },
      {
        q: {
          en: "Do we have to adopt everything at once?",
          th: "ต้องใช้ทุกอย่างพร้อมกันเลยไหม",
        },
        a: {
          en: "No. Every core module is in every plan, but you choose what to use — many teams start with purchasing and inventory, then add manufacturing and job costing when ready.",
          th: "ไม่ต้อง ทุกแพ็กเกจมีโมดูลหลักครบ แต่เลือกใช้ได้ตามความพร้อม หลายทีมเริ่มจากจัดซื้อกับคลังสินค้า แล้วค่อยเพิ่มการผลิตและต้นทุนงาน",
        },
      },
    ],
    related: ["crm", "commerce", "workshop"],
  },
  {
    key: "people",
    name: { en: "People — Thai HR", th: "People — งานบุคคลแบบไทย" },
    tagline: {
      en: "Employees, leave, time, recruitment and payroll — built on Thai labour law, not translated onto it.",
      th: "พนักงาน วันลา เวลาทำงาน การสรรหา และเงินเดือน — สร้างบนกฎหมายแรงงานไทย ไม่ใช่แค่แปลทับ",
    },
    intro: {
      en: "Leave types seeded from Thai law, clock in/out with OT approval, recruitment with public careers pages, training records, offboarding, and payroll with PND 1, social security and 50 Tawi. Payroll is on every plan.",
      th: "ประเภทวันลาตั้งต้นตามกฎหมายไทย ลงเวลาเข้า-ออกพร้อมอนุมัติ OT ระบบสรรหาพร้อมหน้ารับสมัครงาน ประวัติการอบรม การพ้นสภาพพนักงาน และเงินเดือนพร้อม ภ.ง.ด.1 ประกันสังคม และ 50 ทวิ เงินเดือนมีในทุกแพ็กเกจ",
    },
    heroArt: "/api/media/tnb-art-module-people",
    heroArtAlt: {
      en: "Illustration of the People module: employee records, leave, time and recruitment for Thai teams",
      th: "ภาพประกอบโมดูล People: ทะเบียนพนักงาน วันลา เวลาทำงาน และการสรรหาสำหรับทีมไทย",
    },
    screenshotCaption: {
      en: "Employee self-service — leave, time and OT on any phone",
      th: "พนักงานทำรายการเอง — วันลา เวลาทำงาน และ OT บนมือถือทุกเครื่อง",
    },
    workflow: [
      {
        title: {
          en: "Post the job on your careers page",
          th: "ลงประกาศงานบนหน้ารับสมัคร",
        },
        body: {
          en: "Every organization gets a public careers page. Post a role and candidates apply through a full Thai application form — no third-party job-board account required.",
          th: "ทุกองค์กรมีหน้ารับสมัครงานสาธารณะของตัวเอง ลงประกาศแล้วผู้สมัครกรอกใบสมัครภาษาไทยฉบับเต็มได้เลย — ไม่ต้องพึ่งบัญชีเว็บหางานภายนอก",
        },
      },
      {
        title: {
          en: "Run candidates through the ATS",
          th: "คัดผู้สมัครผ่านไปป์ไลน์ ATS",
        },
        body: {
          en: "Move applicants through pipeline stages, let them self-schedule interviews, and manage offers in one place instead of a LINE group and a spreadsheet.",
          th: "เลื่อนผู้สมัครผ่านขั้นตอนคัดเลือก ให้ผู้สมัครเลือกเวลาสัมภาษณ์เอง และจัดการข้อเสนองานในที่เดียว แทนที่จะใช้กลุ่ม LINE กับสเปรดชีต",
        },
      },
      {
        title: {
          en: "Offer, contract e-accept, onboarding",
          th: "ข้อเสนอ เซ็นสัญญาออนไลน์ onboarding",
        },
        body: {
          en: "The chosen candidate accepts the contract online, submits onboarding documents, and converts into an employee record with one action — nothing re-keyed.",
          th: "ผู้สมัครที่ได้รับเลือกตอบรับสัญญาออนไลน์ ส่งเอกสาร onboarding แล้วแปลงเป็นทะเบียนพนักงานได้ในคลิกเดียว — ไม่ต้องคีย์ข้อมูลซ้ำ",
        },
      },
      {
        title: {
          en: "The employee record, in Thai",
          th: "ทะเบียนพนักงานแบบไทย",
        },
        body: {
          en: "Bilingual Thai/English names with nicknames, social security fields, documents with expiry alerts, and salary history gated behind a separate permission from ordinary personal data.",
          th: "ชื่อไทย/อังกฤษพร้อมชื่อเล่น ข้อมูลประกันสังคม เอกสารพนักงานพร้อมแจ้งเตือนวันหมดอายุ และประวัติเงินเดือนที่ล็อกสิทธิ์แยกจากข้อมูลส่วนตัวทั่วไป",
        },
      },
      {
        title: {
          en: "Daily life: leave, time, OT, expenses",
          th: "ชีวิตประจำวัน: ลา เวลา OT เบิกเงิน",
        },
        body: {
          en: "Staff clock in and out, request leave against Thai-law entitlements, submit OT for approval, and file expense claims and cash advances — all from a phone, as an installable app.",
          th: "พนักงานลงเวลาเข้า-ออก ขอลาตามสิทธิ์กฎหมายไทย ส่ง OT ให้อนุมัติ และเบิกค่าใช้จ่ายกับเงินทดรองจ่าย — ทั้งหมดจากมือถือ ติดตั้งเป็นแอปได้",
        },
      },
      {
        title: {
          en: "Month-end: run payroll",
          th: "สิ้นเดือน: ทำเงินเดือน",
        },
        body: {
          en: "Time, leave and OT flow into the pay run. Tonbab works out social security and withholding, produces PND 1 and SSO files, and each employee sees their payslip and own 50 Tawi under My pay. Prefer an outside payroll provider? Export the month's inputs instead.",
          th: "เวลา วันลา และ OT ไหลเข้ารอบเงินเดือน ระบบคำนวณประกันสังคมและภาษีหัก ณ ที่จ่าย ออกไฟล์ ภ.ง.ด.1 และ สปส. พนักงานดูสลิปและ 50 ทวิของตัวเองได้ในเมนูเงินเดือนของฉัน ถ้าใช้ผู้ทำเงินเดือนภายนอก ก็ส่งออกข้อมูลของเดือนให้ได้เช่นกัน",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Careers page", th: "หน้ารับสมัคร" },
        sub: { en: "public job posts", th: "ประกาศงานสาธารณะ" },
      },
      {
        label: { en: "ATS pipeline", th: "คัดผู้สมัคร" },
        sub: { en: "interviews + offers", th: "สัมภาษณ์ + ข้อเสนอ" },
      },
      {
        label: { en: "Contract e-accept", th: "เซ็นสัญญาออนไลน์" },
        sub: { en: "onboarding docs", th: "เอกสาร onboarding" },
      },
      {
        label: { en: "Employee record", th: "ทะเบียนพนักงาน" },
        sub: { en: "Thai fields + RBAC", th: "ฟิลด์ไทย + สิทธิ์เข้าถึง" },
      },
      {
        label: { en: "Leave · Time · OT", th: "ลา · เวลา · OT" },
        sub: { en: "self-service app", th: "ทำรายการเองบนมือถือ" },
      },
      {
        label: { en: "Expenses", th: "เบิกค่าใช้จ่าย" },
        sub: { en: "claims + advances", th: "เบิกจ่าย + เงินทดรอง" },
      },
      {
        label: { en: "Payroll", th: "เงินเดือน" },
        sub: { en: "PND 1 · SSO · 50 Tawi", th: "ภ.ง.ด.1 · สปส. · 50 ทวิ" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Employee records", th: "ทะเบียนพนักงาน" },
        features: [
          {
            title: { en: "Bilingual Thai/English names", th: "ชื่อไทย/อังกฤษ" },
            body: {
              en: "First and last names in both languages plus nicknames, with display names composed automatically.",
              th: "ชื่อ-นามสกุลสองภาษา พร้อมชื่อเล่น ระบบประกอบชื่อที่แสดงให้อัตโนมัติ",
            },
          },
          {
            title: { en: "Thai statutory fields", th: "ข้อมูลตามกฎหมายไทย" },
            body: {
              en: "Social security and the employee fields Thai HR paperwork actually asks for — not a Western template with Thailand bolted on.",
              th: "ประกันสังคมและฟิลด์พนักงานที่เอกสาร HR ไทยถามจริง — ไม่ใช่ฟอร์มฝรั่งที่เอาประเทศไทยไปแปะทีหลัง",
            },
          },
          {
            title: {
              en: "Salary behind its own permission",
              th: "เงินเดือนล็อกสิทธิ์แยก",
            },
            body: {
              en: "Salary history is a separate permission from ordinary personal data — HR admins see it, line managers don't have to.",
              th: "ประวัติเงินเดือนใช้สิทธิ์แยกจากข้อมูลส่วนตัวทั่วไป — HR เห็นได้ หัวหน้างานไม่จำเป็นต้องเห็น",
            },
          },
          {
            title: {
              en: "Documents with expiry alerts",
              th: "เอกสารพร้อมแจ้งเตือนหมดอายุ",
            },
            body: {
              en: "Store employee documents and get alerted before certificates and IDs expire.",
              th: "เก็บเอกสารพนักงานและรับแจ้งเตือนก่อนใบรับรองหรือบัตรหมดอายุ",
            },
          },
          {
            title: {
              en: "Training & certification records",
              th: "ประวัติการฝึกอบรมและใบรับรอง",
            },
            body: {
              en: "Record each course with provider, hours, cost and the certificate file. Expiring certificates show on the People home 60 days ahead, and a yearly hours report per employee exports to CSV.",
              th: "บันทึกหลักสูตร ผู้สอน ชั่วโมง ค่าใช้จ่าย และไฟล์ใบรับรองของพนักงานแต่ละคน ใบที่ใกล้หมดอายุขึ้นเตือนที่หน้า People ล่วงหน้า 60 วัน และมีรายงานชั่วโมงอบรมรายปีต่อคน ส่งออก CSV ได้",
            },
          },
          {
            title: { en: "Org chart", th: "ผังองค์กร" },
            body: {
              en: "Hierarchy view of who reports to whom, plus anniversaries and new-hire dashboards.",
              th: "ผังสายบังคับบัญชา พร้อมวันครบรอบงานและแดชบอร์ดพนักงานใหม่",
            },
          },
        ],
      },
      {
        title: { en: "Leave", th: "วันลา" },
        features: [
          {
            title: {
              en: "Thai leave-law presets",
              th: "ประเภทวันลาตามกฎหมายไทย",
            },
            body: {
              en: "Sick, personal, annual, maternity and more, seeded from Thai labour law and editable to your policy.",
              th: "ลาป่วย ลากิจ พักร้อน ลาคลอด และอื่น ๆ ตั้งต้นตามกฎหมายแรงงานไทย และแก้ตามนโยบายบริษัทได้",
            },
          },
          {
            title: { en: "Eligibility rules", th: "เงื่อนไขสิทธิ์การลา" },
            body: {
              en: "Gender eligibility, tenure gates, accrual, carry-over and encashment options per leave type.",
              th: "เงื่อนไขเพศ อายุงาน การสะสมวันลา ยกยอด และแลกเงิน กำหนดได้รายประเภท",
            },
          },
          {
            title: { en: "Request & approve in-app", th: "ขอ-อนุมัติในแอป" },
            body: {
              en: "Request leave from any page in a quick sheet that shows the balance after; the approver sees the balance after too.",
              th: "ขอลาได้จากทุกหน้าผ่านหน้าต่างสั้น ๆ ที่แสดงวันลาคงเหลือหลังลา ผู้อนุมัติก็เห็นยอดคงเหลือหลังลาเช่นกัน",
            },
          },
        ],
      },
      {
        title: { en: "Time & overtime", th: "เวลาทำงานและ OT" },
        features: [
          {
            title: { en: "Clock in / clock out", th: "ลงเวลาเข้า-ออก" },
            body: {
              en: "Daily attendance with exception classification for late, absent and missing punches.",
              th: "บันทึกเวลารายวัน พร้อมจัดประเภทความผิดปกติ เช่น มาสาย ขาดงาน ลืมลงเวลา",
            },
          },
          {
            title: { en: "OT requests & approval", th: "ขอและอนุมัติ OT" },
            body: {
              en: "Overtime is requested and approved, not assumed — so the month-end numbers are defensible.",
              th: "OT ต้องขอและได้รับอนุมัติ ไม่ใช่นับเหมาเอาเอง — ตัวเลขสิ้นเดือนจึงมีที่มาที่ไป",
            },
          },
          {
            title: { en: "Monthly analytics", th: "สถิติรายเดือน" },
            body: {
              en: "Attendance and OT summaries per person and per team, ready before payroll day.",
              th: "สรุปเวลาทำงานและ OT รายคนรายทีม พร้อมก่อนวันทำเงินเดือน",
            },
          },
        ],
      },
      {
        title: {
          en: "Expenses & payroll hand-off",
          th: "เบิกจ่ายและส่งต่อเงินเดือน",
        },
        features: [
          {
            title: { en: "Expense claims", th: "เบิกค่าใช้จ่าย" },
            body: {
              en: "Employees file claims with receipts, domestic or overseas (foreign currency and per-diem), plus travel and mileage claims; approvals happen in the same app.",
              th: "พนักงานยื่นเบิกพร้อมใบเสร็จ แยกในประเทศและต่างประเทศ (สกุลเงินต่างประเทศและเบี้ยเลี้ยง) รวมถึงค่าเดินทางและค่าระยะทาง อนุมัติในแอปเดียวกัน",
            },
          },
          {
            ai: true,
            href: "/features/ai-receipt-scan",
            title: { en: "Scan the receipt with AI", th: "สแกนใบเสร็จด้วย AI" },
            body: {
              en: "Photograph a receipt or tax invoice and AI fills the claim line — vendor, tax ID, date, VAT and total — checks the totals and highlights what to check. It stays a draft until you submit. 1 AI credit per document.",
              th: "ถ่ายรูปใบเสร็จหรือใบกำกับภาษี AI กรอกรายการเบิกให้ ทั้งผู้ขาย เลขผู้เสียภาษี วันที่ VAT และยอดรวม ตรวจยอดและไฮไลต์ช่องที่ต้องดู เป็นฉบับร่างจนกว่าคุณจะกดส่ง ใช้ 1 เครดิต AI ต่อใบ",
            },
          },
          {
            title: { en: "Cash advances", th: "เงินทดรองจ่าย" },
            body: {
              en: "Request an advance for a trip or a job, then clear it against actual expenses.",
              th: "ขอเงินทดรองสำหรับทริปหรืองาน แล้วเคลียร์กับค่าใช้จ่ายจริงภายหลัง",
            },
          },
          {
            title: { en: "Payroll and tax forms", th: "เงินเดือนและแบบภาษี" },
            body: {
              en: "Pay runs with social security, PND 1, PND 1 Kor, SSO files and per-employee 50 Tawi. Or export the month's time and leave for an outside provider.",
              th: "รอบเงินเดือนพร้อมประกันสังคม ภ.ง.ด.1 ภ.ง.ด.1ก ไฟล์ สปส. และ 50 ทวิรายคน หรือส่งออกเวลาและวันลาของเดือนให้ผู้ทำเงินเดือนภายนอก",
            },
            href: "/features/payroll",
          },
          {
            title: {
              en: "My pay: tax documents",
              th: "เงินเดือนของฉัน: เอกสารภาษี",
            },
            body: {
              en: "Each employee downloads their own 50 Tawi and sees year totals once HR releases the year.",
              th: "พนักงานดาวน์โหลด 50 ทวิของตัวเองและดูยอดรวมทั้งปีได้ เมื่อฝ่ายบุคคลเปิดให้ดูปีนั้นแล้ว",
            },
          },
        ],
      },
      {
        title: {
          en: "Joining, training and leaving",
          th: "เริ่มงาน อบรม และพ้นสภาพ",
        },
        features: [
          {
            title: { en: "Welcome sheet", th: "ใบต้อนรับพนักงานใหม่" },
            body: {
              en: "A one-page bilingual hand-out with the new hire's sign-in details and first steps.",
              th: "เอกสารหน้าเดียวสองภาษา มีข้อมูลเข้าระบบและสิ่งที่ต้องทำในวันแรก",
            },
          },
          {
            title: {
              en: "Training and certificates",
              th: "ประวัติการอบรมและใบรับรอง",
            },
            body: {
              en: "Training per employee with hours, cost and certificate files. Expiry dates raise renewal alerts, and an hours-per-year report exports to CSV.",
              th: "บันทึกการอบรมรายคน ชั่วโมง ค่าใช้จ่าย และไฟล์ใบรับรอง ใบที่มีวันหมดอายุจะแจ้งเตือนให้ต่ออายุ และส่งออกรายงานชั่วโมงอบรมต่อปีเป็น CSV ได้",
            },
          },
          {
            title: {
              en: "Probation and offboarding",
              th: "ทดลองงานและการพ้นสภาพ",
            },
            body: {
              en: "Probation tracker, offboarding checklists, return of company property, final pay, the employment certificate and SSO forms.",
              th: "ติดตามการทดลองงาน เช็กลิสต์ออกจากงาน คืนทรัพย์สินบริษัท เงินเดือนงวดสุดท้าย หนังสือรับรองการทำงาน และแบบฟอร์มประกันสังคม",
            },
          },
        ],
      },
      {
        title: { en: "Recruitment", th: "การสรรหา" },
        features: [
          {
            title: { en: "Public careers pages", th: "หน้ารับสมัครงานสาธารณะ" },
            body: {
              en: "Your own hosted careers page with open roles and a full Thai application form.",
              th: "หน้ารับสมัครงานของบริษัทเอง พร้อมตำแหน่งที่เปิดรับและใบสมัครภาษาไทยครบถ้วน",
            },
          },
          {
            title: {
              en: "ATS pipeline & self-scheduling",
              th: "ไปป์ไลน์ผู้สมัครและนัดสัมภาษณ์เอง",
            },
            body: {
              en: "Stage-based candidate pipeline; candidates pick their own interview slots.",
              th: "ไปป์ไลน์คัดเลือกเป็นขั้นตอน ผู้สมัครเลือกช่วงเวลาสัมภาษณ์ได้ด้วยตนเอง",
            },
          },
          {
            title: {
              en: "Offers & contract e-accept",
              th: "ข้อเสนอและเซ็นสัญญาออนไลน์",
            },
            body: {
              en: "Send the offer, get the contract accepted online, collect onboarding documents.",
              th: "ส่งข้อเสนอ ให้ผู้สมัครตอบรับสัญญาออนไลน์ และเก็บเอกสาร onboarding",
            },
          },
          {
            title: { en: "Convert to employee", th: "แปลงเป็นพนักงาน" },
            body: {
              en: "One action turns an accepted candidate into an employee record with a start date — no re-keying.",
              th: "คลิกเดียว ผู้สมัครที่ตอบรับกลายเป็นทะเบียนพนักงานพร้อมวันเริ่มงาน — ไม่ต้องคีย์ซ้ำ",
            },
          },
        ],
      },
      {
        title: { en: "Performance & goals", th: "ประเมินผลงานและเป้าหมาย" },
        features: [
          {
            title: {
              en: "Company and personal goals",
              th: "เป้าหมายบริษัทและรายคน",
            },
            body: {
              en: "Everyone sees the company KPIs for the year and their own goals; managers set goals for their direct reports.",
              th: "ทุกคนเห็น KPI ของบริษัทประจำปีและเป้าหมายของตัวเอง หัวหน้าตั้งเป้าหมายให้ลูกทีมโดยตรง",
            },
          },
          {
            title: { en: "Annual review cycle", th: "รอบประเมินประจำปี" },
            body: {
              en: "Set targets, check in mid-year and review at year end, with a KPI library and scorecards.",
              th: "ตั้งเป้า ติดตามกลางปี และประเมินสิ้นปี พร้อมคลัง KPI และใบประเมินรายคน",
            },
          },
        ],
      },
      {
        title: { en: "Calendar & attendance", th: "ปฏิทินและการลงเวลา" },
        features: [
          {
            title: { en: "Team calendar", th: "ปฏิทินทีม" },
            body: {
              en: "Who is away this week, with an emoji per leave type and public holidays marked — also on the home dashboard.",
              th: "สัปดาห์นี้ใครไม่อยู่ มีอีโมจิแยกประเภทการลา และแสดงวันหยุดนักขัตฤกษ์ — เห็นบนหน้าหลักด้วย",
            },
          },
          {
            title: { en: "Compensatory days", th: "วันหยุดชดเชย" },
            body: {
              en: "Earn comp days for work on days off, spend them like leave, with year-end expiry.",
              th: "ได้รับวันหยุดชดเชยเมื่อทำงานในวันหยุด ใช้ได้เหมือนวันลา และหมดอายุสิ้นปี",
            },
          },
          {
            title: {
              en: "Half-day & multi-day leave",
              th: "ลาครึ่งวันและลาหลายวัน",
            },
            body: {
              en: "Half days at either end of a multi-day request, counted correctly against working days.",
              th: "ลาครึ่งวันที่ต้นหรือท้ายของการลาหลายวัน นับเทียบวันทำงานอย่างถูกต้อง",
            },
          },
          {
            title: { en: "Attendance by person", th: "เวลาทำงานรายคน" },
            body: {
              en: "Late and missing clock-ins grouped per employee, approved per payroll period.",
              th: "มาสายและลืมลงเวลา จัดกลุ่มรายพนักงาน อนุมัติตามรอบเงินเดือน",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Thai SMEs whose HR still lives in paper forms, LINE groups and one overloaded spreadsheet.",
        th: "SME ไทยที่งาน HR ยังอยู่ในแบบฟอร์มกระดาษ กลุ่ม LINE และสเปรดชีตที่รับภาระเกินตัวหนึ่งไฟล์",
      },
      {
        en: "Factories and field teams that need phone-first clock-in and OT approval.",
        th: "โรงงานและทีมภาคสนาม ที่ต้องลงเวลาและอนุมัติ OT ผ่านมือถือเป็นหลัก",
      },
      {
        en: "Growing companies hiring regularly who want a real careers page and ATS without an extra subscription.",
        th: "บริษัทที่กำลังโตและรับคนสม่ำเสมอ อยากได้หน้ารับสมัครงานและ ATS จริง ๆ โดยไม่ต้องจ่ายค่าบริการเพิ่มอีกระบบ",
      },
      {
        en: "Companies that want payroll, social security and 50 Tawi in the same system as time and leave.",
        th: "บริษัทที่อยากทำเงินเดือน ประกันสังคม และ 50 ทวิ ในระบบเดียวกับเวลาทำงานและวันลา",
      },
    ],
    faq: [
      {
        q: {
          en: "Does Tonbab calculate payroll?",
          th: "Tonbab คำนวณเงินเดือนไหม",
        },
        a: {
          en: "Yes, on every plan. Pay runs work out social security and withholding tax and produce PND 1, PND 1 Kor, SSO files and each employee's 50 Tawi. If you prefer an outside payroll provider, export the month's time, leave and OT for them instead.",
          th: "คำนวณได้ในทุกแพ็กเกจ รอบเงินเดือนคิดประกันสังคมและภาษีหัก ณ ที่จ่าย ออก ภ.ง.ด.1 ภ.ง.ด.1ก ไฟล์ สปส. และ 50 ทวิของพนักงานแต่ละคน ถ้าใช้ผู้ทำเงินเดือนภายนอก ก็ส่งออกเวลา วันลา และ OT ของเดือนให้ได้",
        },
      },
      {
        q: {
          en: "Are the leave types really Thai-law based?",
          th: "ประเภทวันลาอิงกฎหมายไทยจริงไหม",
        },
        a: {
          en: "Yes — leave types are seeded from Thai labour-law entitlements (sick, personal, annual, maternity and more) and every rule is editable to match your own policy.",
          th: "จริง — ประเภทวันลาตั้งต้นจากสิทธิ์ตามกฎหมายแรงงานไทย (ลาป่วย ลากิจ พักร้อน ลาคลอด ฯลฯ) และทุกเงื่อนไขแก้ให้ตรงนโยบายบริษัทได้",
        },
      },
      {
        q: { en: "Who can see salaries?", th: "ใครเห็นเงินเดือนได้บ้าง" },
        a: {
          en: "Only roles granted the salary permission — it is separate from the permission for ordinary personal data, so managers can run their teams without seeing pay.",
          th: "เฉพาะบทบาทที่ได้รับสิทธิ์ดูเงินเดือน — แยกจากสิทธิ์ดูข้อมูลส่วนตัวทั่วไป หัวหน้างานจึงดูแลทีมได้โดยไม่เห็นเงินเดือน",
        },
      },
      {
        q: {
          en: "Do employees need to install anything?",
          th: "พนักงานต้องติดตั้งอะไรไหม",
        },
        a: {
          en: "No app store needed — Tonbab is an installable web app (PWA). Employees open a link on any phone and add it to their home screen.",
          th: "ไม่ต้องผ่าน app store — Tonbab เป็นเว็บแอปที่ติดตั้งได้ (PWA) พนักงานเปิดลิงก์บนมือถือเครื่องไหนก็ได้แล้วเพิ่มลงหน้าจอหลัก",
        },
      },
    ],
    related: ["operation"],
  },
  {
    key: "commerce",
    name: { en: "Commerce + POS", th: "Commerce + POS" },
    tagline: {
      en: "Sell in-store and online with stock that is actually true.",
      th: "ขายหน้าร้านและออนไลน์ ด้วยสต็อกที่ตรงกับความจริง",
    },
    intro: {
      en: "A POS that installs on any tablet or phone; orders from Shopify and LINE SHOPPING; one shared inbox for LINE OA, Messenger and Instagram; and a membership programme customers join with LINE — all cutting the same inventory ledger as your factory floor. Shopee, Lazada and TikTok Shop are coming soon.",
      th: "POS ที่ติดตั้งบนแท็บเล็ตหรือมือถือเครื่องไหนก็ได้ ออเดอร์จาก Shopify และ LINE SHOPPING กล่องแชทรวมสำหรับ LINE OA, Messenger และ Instagram และระบบสมาชิกที่ลูกค้าสมัครด้วย LINE — ทั้งหมดตัดสต็อกจากบัญชีเดียวกับโรงงานของคุณ (Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้)",
    },
    heroArt: "/api/media/tnb-art-module-commerce",
    heroArtAlt: {
      en: "Illustration of the Commerce module: POS, online shops and chat sharing one inventory ledger",
      th: "ภาพประกอบโมดูล Commerce: POS ร้านออนไลน์ และแชท ใช้บัญชีสต็อกเดียวกัน",
    },
    screenshotCaption: {
      en: "The POS — product grid, cart and PromptPay QR on a tablet",
      th: "หน้าจอ POS — ตารางสินค้า ตะกร้า และ PromptPay QR บนแท็บเล็ต",
    },
    workflow: [
      {
        title: {
          en: "Curate the catalog per store",
          th: "เลือกสินค้าขึ้นหน้าร้านแต่ละสาขา",
        },
        body: {
          en: "Your product master already exists in Tonbab. Choose which products each POS store sells and at what VAT-inclusive price — no duplicate product list to maintain.",
          th: "ฐานข้อมูลสินค้าของคุณอยู่ใน Tonbab อยู่แล้ว เลือกว่าร้าน POS แต่ละสาขาขายสินค้าตัวไหนในราคารวม VAT เท่าไร — ไม่ต้องดูแลรายการสินค้าซ้ำอีกชุด",
        },
      },
      {
        title: { en: "Sell at the counter", th: "ขายหน้าเคาน์เตอร์" },
        body: {
          en: "The POS installs on any tablet or phone as a web app. Cashiers ring up from a product grid, apply line discounts, and take cash, PromptPay QR or cards — QR and card payments run through Beam and confirm automatically.",
          th: "POS ติดตั้งบนแท็บเล็ตหรือมือถือเป็นเว็บแอป แคชเชียร์ขายจากตารางสินค้า ใส่ส่วนลดรายบรรทัด รับเงินสด PromptPay QR หรือบัตร — QR และบัตรวิ่งผ่าน Beam และยืนยันยอดอัตโนมัติ",
        },
      },
      {
        title: { en: "Every sale is traceable", th: "ทุกการขายตรวจสอบย้อนได้" },
        body: {
          en: "Each register is a registered device and each cashier signs in with their own PIN, so every sale records who sold it, where and how it was paid. Receipts print at 80mm or go out as e-receipts.",
          th: "เครื่อง POS แต่ละเครื่องลงทะเบียนไว้ และแคชเชียร์เข้าใช้ด้วย PIN ของตัวเอง ทุกการขายจึงบันทึกว่าใครขาย ที่ไหน และรับชำระด้วยอะไร ใบเสร็จพิมพ์ขนาด 80mm หรือส่งเป็น e-receipt ก็ได้",
        },
      },
      {
        title: {
          en: "Take orders from everywhere",
          th: "รับออเดอร์จากทุกช่องทาง",
        },
        body: {
          en: "Shopify, LINE SHOPPING and Khao Pad web store orders pull in automatically after a one-time per-shop connection (Shopee, Lazada and TikTok Shop are coming soon). Staff can also key chat orders, send a PromptPay QR and check the transfer slip, or send a payment link — payment is confirmed and stock cut exactly once.",
          th: "ออเดอร์จาก Shopify, LINE SHOPPING และเว็บไซต์ร้านค้า Khao Pad ดึงเข้ามาอัตโนมัติหลังเชื่อมต่อร้านครั้งเดียว (Shopee, Lazada และ TikTok Shop ใกล้เปิดให้ใช้) พนักงานยังเปิดออเดอร์จากแชท ส่ง PromptPay QR แล้วตรวจสลิป หรือส่งลิงก์ชำระเงินได้ — ยืนยันการจ่ายและตัดสต็อกเพียงครั้งเดียวแน่นอน",
        },
      },
      {
        title: { en: "Reserve, pick, pack", th: "จองสต็อก หยิบ แพ็ก" },
        body: {
          en: "Confirmed orders reserve stock so two channels can't sell the same unit. Warehouse staff work a pick/pack flow instead of screenshots in a chat group.",
          th: "ออเดอร์ที่ยืนยันแล้วจองสต็อกทันที สองช่องทางจึงขายของชิ้นเดียวกันซ้ำไม่ได้ ทีมคลังทำงานตามขั้นตอนหยิบ-แพ็ก แทนการส่งภาพหน้าจอในกลุ่มแชท",
        },
      },
      {
        title: {
          en: "Ship — including partial",
          th: "จัดส่ง — แยกส่งบางส่วนได้",
        },
        body: {
          en: "Ship whole orders or per-line partials; stock issues at actual ship time. Book Flash Express or DHL eCommerce from the order, record a packing video, and the customer gets an order page and a LINE message when it ships.",
          th: "ส่งทั้งออเดอร์หรือแยกส่งเป็นรายบรรทัด สต็อกถูกตัดเมื่อส่งจริง จอง Flash Express หรือ DHL eCommerce จากออเดอร์ อัดวิดีโอการแพ็ก และลูกค้าได้หน้าติดตามออเดอร์พร้อมข้อความ LINE เมื่อส่งของ",
        },
      },
      {
        title: {
          en: "Answer chats beside the order",
          th: "ตอบแชทข้าง ๆ ออเดอร์",
        },
        body: {
          en: "Messages from LINE OA, Facebook Messenger, Instagram DMs and Shopee/Lazada buyers arrive in one shared inbox next to that customer's orders. Chats are assigned, noted and answered with saved replies.",
          th: "ข้อความจาก LINE OA, Facebook Messenger, Instagram DM และผู้ซื้อ Shopee/Lazada เข้ากล่องแชทรวม อยู่ข้างประวัติออเดอร์ของลูกค้าคนนั้น มอบหมายคนดูแล เขียนโน้ต และตอบด้วยข้อความสำเร็จรูปได้",
        },
      },
      {
        title: { en: "One ledger stays true", th: "บัญชีสต็อกเดียว ตรงเสมอ" },
        body: {
          en: "POS sales, online orders and factory movements all post to the same inventory ledger at weighted-average cost. Stock counts and margins mean the same thing everywhere.",
          th: "ยอดขาย POS ออเดอร์ออนไลน์ และการเคลื่อนไหวฝั่งโรงงาน ลงบัญชีสต็อกเดียวกันด้วยต้นทุนเฉลี่ยถ่วงน้ำหนัก ตัวเลขสต็อกและกำไรจึงหมายถึงสิ่งเดียวกันทุกที่",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Catalog", th: "แคตตาล็อก" },
        sub: { en: "per-store curation", th: "เลือกสินค้ารายสาขา" },
      },
      {
        label: { en: "POS sale", th: "ขายหน้าร้าน" },
        sub: { en: "cash · QR · card", th: "เงินสด · QR · บัตร" },
      },
      {
        label: { en: "Online orders", th: "ออเดอร์ออนไลน์" },
        sub: {
          en: "online shops · chat · links",
          th: "ร้านออนไลน์ · แชท · ลิงก์",
        },
      },
      {
        label: { en: "Reserve", th: "จองสต็อก" },
        sub: { en: "no double-sell", th: "ไม่ขายซ้ำซ้อน" },
      },
      {
        label: { en: "Pick & pack", th: "หยิบ & แพ็ก" },
        sub: { en: "warehouse flow", th: "ขั้นตอนฝั่งคลัง" },
      },
      {
        label: { en: "Ship", th: "จัดส่ง" },
        sub: { en: "AWB + partials", th: "AWB + แยกส่งได้" },
      },
      {
        label: { en: "One stock ledger", th: "บัญชีสต็อกเดียว" },
        sub: { en: "shared with factory", th: "ร่วมกับฝั่งโรงงาน" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Point of sale", th: "หน้าร้าน (POS)" },
        features: [
          {
            title: { en: "Installs on any device", th: "ติดตั้งได้ทุกเครื่อง" },
            body: {
              en: "An installable web app for tablets and phones — no proprietary hardware, no app store.",
              th: "เว็บแอปติดตั้งได้บนแท็บเล็ตและมือถือ — ไม่ต้องซื้อฮาร์ดแวร์เฉพาะ ไม่ต้องผ่าน app store",
            },
          },
          {
            title: {
              en: "PromptPay QR & cards via Beam",
              th: "PromptPay QR และบัตรผ่าน Beam",
            },
            body: {
              en: "Cashless payments confirm by webhook and cut stock idempotently — a retried webhook never double-sells. Pick the gateway per payment method (Beam or SCB for PromptPay) and copy the payment link from any QR screen.",
              th: "การชำระไร้เงินสดยืนยันผ่าน webhook และตัดสต็อกแบบไม่ซ้ำ — webhook ยิงซ้ำก็ไม่ตัดของสองรอบ เลือกผู้ให้บริการได้ต่อวิธีชำระ (Beam หรือ SCB สำหรับ PromptPay) และคัดลอกลิงก์ชำระเงินจากหน้าจอ QR ได้",
            },
          },
          {
            title: {
              en: "Beam Bolt+ card terminal (Beta)",
              th: "เครื่องรูดบัตร Beam Bolt+ (เบต้า)",
            },
            body: {
              en: "Pair a Bolt+ with a register; the amount goes to the terminal and the bill closes itself when the customer pays. Card payments on the terminal are in a pilot.",
              th: "จับคู่ Bolt+ กับเครื่อง POS ยอดเงินส่งไปที่เครื่องรูดเอง และบิลปิดเองเมื่อลูกค้าจ่ายสำเร็จ การรับบัตรผ่านเครื่องยังอยู่ในช่วงนำร่อง",
            },
            href: "/features/pos",
          },
          {
            title: {
              en: "Per-product VAT and POS names",
              th: "VAT รายสินค้าและชื่อบน POS",
            },
            body: {
              en: "Set per product whether the price includes VAT (one cart can mix both), and give products a short name for the till while tax invoices keep the full name.",
              th: "ตั้งได้ทีละสินค้าว่าราคารวม VAT หรือไม่ (ตะกร้าเดียวมีทั้งสองแบบได้) และตั้งชื่อสั้นสำหรับหน้าจอขาย ส่วนใบกำกับภาษียังใช้ชื่อเต็ม",
            },
          },
          {
            title: {
              en: "Operator PIN & registered devices",
              th: "PIN พนักงานและเครื่องที่ลงทะเบียน",
            },
            body: {
              en: "Cashiers sign in with a PIN on registered registers, so every sale carries who and where.",
              th: "แคชเชียร์เข้าใช้ด้วย PIN บนเครื่องที่ลงทะเบียน ทุกการขายจึงระบุได้ว่าใครขายและขายที่ไหน",
            },
          },
          {
            title: { en: "Receipts & e-receipts", th: "ใบเสร็จและ e-receipt" },
            body: {
              en: "80mm printed or digital receipts with line discounts. Each receipt carries a QR code the buyer scans to request a full tax invoice.",
              th: "ใบเสร็จพิมพ์ 80mm หรือใบเสร็จดิจิทัล พร้อมส่วนลดรายบรรทัด ทุกใบมี QR ให้ลูกค้าสแกนขอใบกำกับภาษีเต็มรูปเองได้",
            },
          },
          {
            title: {
              en: "Thai full-form tax invoice",
              th: "ใบกำกับภาษีเต็มรูป",
            },
            body: {
              en: "Full-form tax invoices with branch IDs and VAT-inclusive pricing modes. One buyer form (person or company, RD lookup) at the till, on staff orders and on the order page, with a request window you set per company.",
              th: "ใบกำกับภาษีเต็มรูปพร้อมรหัสสาขา และโหมดราคารวม VAT ใช้ฟอร์มผู้ซื้อแบบเดียวกัน (บุคคลหรือนิติบุคคล ค้นข้อมูลกรมสรรพากรได้) ทั้งที่หน้าร้าน ออเดอร์ที่พนักงานสร้าง และหน้าออเดอร์ลูกค้า กำหนดระยะเวลาที่ลูกค้าขอได้เองรายบริษัท",
            },
          },
          {
            title: {
              en: "Abbreviated tax invoices (ภ.พ.06-ready)",
              th: "ใบกำกับภาษีอย่างย่อ (พร้อมยื่น ภ.พ.06)",
            },
            body: {
              en: "POS receipts ready for the Revenue Department's ภ.พ.06 approval, with POS and Commerce sales posting to the ledger and VAT report.",
              th: "ใบเสร็จ POS พร้อมสำหรับการขออนุมัติ ภ.พ.06 จากกรมสรรพากร ยอดขาย POS และ Commerce ลงบัญชีและรายงานภาษีขายให้เอง",
            },
          },
          {
            title: {
              en: "Member scan at the counter",
              th: "สแกนสมาชิกที่หน้าร้าน",
            },
            body: {
              en: "Scan a member card or find the customer by phone, and invite non-members to join.",
              th: "สแกนบัตรสมาชิกหรือค้นลูกค้าด้วยเบอร์โทร และชวนลูกค้าที่ยังไม่เป็นสมาชิกให้สมัคร",
            },
            href: "/features/members-loyalty",
          },
        ],
      },
      {
        title: { en: "Orders & fulfillment", th: "ออเดอร์และการจัดส่ง" },
        features: [
          {
            title: { en: "Reserve on order", th: "จองสต็อกเมื่อรับออเดอร์" },
            body: {
              en: "Confirmed orders hold their stock so channels never fight over the last unit.",
              th: "ออเดอร์ที่ยืนยันแล้วล็อกสต็อกไว้ ช่องทางต่าง ๆ จึงไม่แย่งของชิ้นสุดท้ายกัน",
            },
          },
          {
            title: { en: "Pick / pack flow", th: "ขั้นตอนหยิบ-แพ็ก" },
            body: {
              en: "A worklist for warehouse staff from confirmation to handover.",
              th: "รายการงานให้ทีมคลังตั้งแต่ยืนยันจนส่งมอบขนส่ง",
            },
          },
          {
            title: {
              en: "Partial shipment per line",
              th: "แยกส่งบางส่วนรายบรรทัด",
            },
            body: {
              en: "Ship what's ready now; stock issues at real ship time, not at order time.",
              th: "ของพร้อมแค่ไหนส่งแค่นั้นก่อนได้ สต็อกถูกตัดตอนส่งจริง ไม่ใช่ตอนรับออเดอร์",
            },
          },
          {
            title: { en: "Payment links", th: "ลิงก์รับชำระเงิน" },
            body: {
              en: "Email or QR pay-links so customers pay on their own device; webhook confirms and cuts stock idempotently.",
              th: "ส่งลิงก์ชำระทางอีเมลหรือ QR ให้ลูกค้าจ่ายบนเครื่องตัวเอง webhook ยืนยันและตัดสต็อกแบบไม่ซ้ำ",
            },
          },
          {
            title: { en: "Customers & insights", th: "ลูกค้าและข้อมูลเชิงลึก" },
            body: {
              en: "Customer records with purchase history, plus a commerce dashboard of sales metrics.",
              th: "ข้อมูลลูกค้าพร้อมประวัติการซื้อ และแดชบอร์ดสรุปยอดขายฝั่ง Commerce",
            },
          },
          {
            title: {
              en: "Sales fees per channel",
              th: "ค่าธรรมเนียมการขายรายช่องทาง",
            },
            body: {
              en: "Record each channel's and payment provider's fees, so margin per channel is real. Staff only; customers never see them.",
              th: "ตั้งค่าธรรมเนียมของแต่ละช่องทางขายและผู้ให้บริการรับชำระ กำไรรายช่องทางจึงเป็นตัวเลขจริง เห็นเฉพาะพนักงาน ลูกค้าไม่เห็น",
            },
          },
        ],
      },
      {
        title: {
          en: "Marketplaces & online stores",
          th: "มาร์เก็ตเพลสและร้านออนไลน์",
        },
        features: [
          {
            title: {
              en: "Shopee & Lazada — coming soon",
              th: "Shopee และ Lazada — เร็ว ๆ นี้",
            },
            body: {
              en: "Awaiting platform approval: orders in and stock pushed back by per-shop rules.",
              th: "ใกล้เปิดให้ใช้ รออนุมัติจากแพลตฟอร์ม: ดึงออเดอร์และส่งสต็อกกลับตามกฎรายร้าน",
            },
            href: "/features/sales-channels",
          },
          {
            title: {
              en: "Shopify & LINE SHOPPING",
              th: "Shopify และ LINE SHOPPING",
            },
            body: {
              en: "Orders from your Shopify store and LINE SHOPPING land in the same order hub, with SKU mapping, 7% VAT and customer matching.",
              th: "ออเดอร์จากร้าน Shopify และ LINE SHOPPING เข้าศูนย์ออเดอร์เดียวกัน พร้อมจับคู่ SKU คิด VAT 7% และจับคู่ลูกค้า",
            },
          },
          {
            title: {
              en: "Khao Pad web store",
              th: "เว็บไซต์ร้านค้า Khao Pad",
            },
            body: {
              en: "Stores on Khao Pad sync orders and refunds in, send stock and tracking numbers back, and post web sales as one daily accounting voucher with VAT.",
              th: "ร้านที่ใช้เว็บ Khao Pad ดึงออเดอร์และการคืนเงินเข้ามา ส่งสต็อกและเลขพัสดุกลับไปที่เว็บ และลงยอดขายเว็บเป็นใบสำคัญรายวันพร้อม VAT",
            },
            href: "/features/sales-channels",
          },
          {
            title: {
              en: "Payouts and COD to the ledger",
              th: "เงินโอนและ COD ลงบัญชี",
            },
            body: {
              en: "Marketplace payouts and COD remittances are matched to bank deposits and posted with fees and input VAT.",
              th: "จับคู่เงินโอนจากมาร์เก็ตเพลสและเงิน COD กับรายการเงินเข้าธนาคาร แล้วลงบัญชีพร้อมค่าธรรมเนียมและภาษีซื้อ",
            },
          },
          {
            title: {
              en: "TikTok Shop — coming soon",
              th: "TikTok Shop — เร็ว ๆ นี้",
            },
            body: {
              en: "Not connected yet; awaiting platform approval.",
              th: "ยังใช้ไม่ได้ รออนุมัติจากแพลตฟอร์ม",
            },
          },
        ],
      },
      {
        title: { en: "Shared chat inbox", th: "กล่องแชทรวม" },
        features: [
          {
            title: {
              en: "LINE OA, Messenger and Instagram",
              th: "LINE OA, Messenger และ Instagram",
            },
            body: {
              en: "Every customer conversation in one inbox — several LINE OA accounts included — on phone or desktop, from a floating chat button on any page.",
              th: "ทุกบทสนทนาลูกค้าในกล่องเดียว รวม LINE OA หลายบัญชี ใช้ได้ทั้งมือถือและคอมพิวเตอร์ เปิดจากปุ่มแชทลอยได้ทุกหน้า",
            },
            href: "/features/omnichannel-chat",
          },
          {
            title: {
              en: "Chat bubble for your website",
              th: "ปุ่มแชทบนเว็บไซต์ของคุณ",
            },
            body: {
              en: "Paste one script and visitors chat with you from your website. A short pre-chat form with PDPA consent creates a CRM contact and lead, with business hours and an away message.",
              th: "วางสคริปต์บรรทัดเดียว ผู้เข้าชมเว็บไซต์ก็แชทกับคุณได้ ฟอร์มสั้น ๆ ก่อนเริ่มแชทพร้อมความยินยอม PDPA สร้างผู้ติดต่อและลีดใน CRM ให้ ตั้งเวลาทำการและข้อความนอกเวลาได้",
            },
          },
          {
            title: {
              en: "Assignment, notes, tickets",
              th: "มอบหมาย โน้ต และติดตามเรื่อง",
            },
            body: {
              en: "Give each chat an owner, keep internal notes and close it like a light ticket, so nothing waits unanswered.",
              th: "กำหนดคนดูแลแต่ละแชท เขียนโน้ตภายใน และปิดเรื่องเหมือนตั๋วงานแบบง่าย ไม่มีแชทค้าง",
            },
          },
          {
            title: { en: "Saved replies", th: "ข้อความตอบกลับสำเร็จรูป" },
            body: {
              en: "Shortcuts, categories, attachments and approval, with Thai starter replies and usage stats.",
              th: "คีย์ลัด หมวดหมู่ ไฟล์แนบ และการอนุมัติ พร้อมชุดเริ่มต้นภาษาไทยและสถิติการใช้",
            },
          },
          {
            title: {
              en: "LINE auto-reply & rich menus",
              th: "ตอบอัตโนมัติและ Rich menu ของ LINE",
            },
            body: {
              en: "Greeting, Thai-aware keyword rules, away message and hand-over to a person; multi-tab rich menus with tap analytics.",
              th: "ข้อความทักทาย กฎคำค้นที่เข้าใจภาษาไทย ข้อความนอกเวลา และส่งต่อให้คนตอบ พร้อม Rich menu หลายแท็บและสถิติการกด",
            },
          },
          {
            title: { en: "Context beside the chat", th: "บริบทอยู่ข้างแชท" },
            body: {
              en: "The customer’s orders and details sit next to the conversation — no tab-switching to answer “where is my order?”",
              th: "ออเดอร์และข้อมูลลูกค้าอยู่ข้างบทสนทนา — ตอบคำถาม “ของถึงไหนแล้ว” ได้โดยไม่ต้องสลับแท็บ",
            },
          },
          {
            title: {
              en: "Mine / Unassigned / All, with shortcuts",
              th: "ของฉัน / ยังไม่มอบหมาย / ทั้งหมด พร้อมคีย์ลัด",
            },
            body: {
              en: "Tabs with counts, a compact list, a details rail you can hide, and keyboard shortcuts (J/K, R, N, A) to work through chats fast.",
              th: "แท็บพร้อมจำนวน รายการกระชับ แถบข้อมูลด้านขวาที่ซ่อนได้ และคีย์ลัด (J/K, R, N, A) ไล่ตอบแชทได้เร็ว",
            },
          },
          {
            title: {
              en: "LINE photos, files and profile pictures",
              th: "รูป ไฟล์ และรูปโปรไฟล์จาก LINE",
            },
            body: {
              en: "Images, videos and files customers send on LINE open right in the chat, next to their LINE profile picture.",
              th: "รูป วิดีโอ และไฟล์ที่ลูกค้าส่งทาง LINE เปิดดูในแชทได้เลย พร้อมรูปโปรไฟล์ LINE ของลูกค้า",
            },
          },
        ],
      },
      {
        title: { en: "Members & campaigns", th: "สมาชิกและแคมเปญ" },
        features: [
          {
            title: {
              en: "Join with LINE or email",
              th: "สมัครด้วย LINE หรืออีเมล",
            },
            body: {
              en: "Your shop's member page where customers sign in with LINE or an emailed code, with PDPA consent — no app to install.",
              th: "หน้าสมาชิกของร้าน ลูกค้าเข้าด้วย LINE หรือรหัสทางอีเมล พร้อมความยินยอมตาม PDPA ไม่ต้องโหลดแอป",
            },
            href: "/features/members-loyalty",
          },
          {
            title: { en: "Member card", th: "บัตรสมาชิก" },
            body: {
              en: "A digital card with QR and a check-digit member number, scanned at the POS.",
              th: "บัตรดิจิทัลพร้อม QR และเลขสมาชิกที่มีเลขตรวจสอบ สแกนได้ที่ POS",
            },
          },
          {
            title: {
              en: "Campaign QR to first order",
              th: "QR แคมเปญถึงออเดอร์แรก",
            },
            body: {
              en: "Tracked links and A4/A5 QR posters, measured from scan to sign-up to first order, with marketing analytics.",
              th: "ลิงก์ติดตามและโปสเตอร์ QR ขนาด A4/A5 วัดผลจากสแกน สมัคร ถึงออเดอร์แรก พร้อมสถิติการตลาด",
            },
          },
          {
            title: { en: "Forms with uploads", th: "แบบฟอร์มรับไฟล์" },
            body: {
              en: "Member forms that accept photos, videos and documents.",
              th: "แบบฟอร์มสำหรับสมาชิกที่รับรูป วิดีโอ และเอกสารได้",
            },
          },
          {
            title: {
              en: "Points, rewards and tiers",
              th: "แต้ม ของรางวัล และระดับสมาชิก",
            },
            body: {
              en: "Members earn points, redeem rewards and coupons, move up tiers and refer friends.",
              th: "สมาชิกสะสมแต้ม แลกของรางวัลและคูปอง มีระดับสมาชิก และชวนเพื่อนได้",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Retailers and brand owners selling in-store and on their own Shopify or LINE SHOPPING store, tired of stock drifting apart per channel.",
        th: "ร้านค้าปลีกและเจ้าของแบรนด์ที่ขายหน้าร้าน และขายผ่านร้าน Shopify หรือ LINE SHOPPING ของตัวเอง แล้วเบื่อสต็อกแต่ละช่องทางไม่ตรงกัน",
      },
      {
        en: "Manufacturers opening a storefront — factory stock and shop stock are finally the same number.",
        th: "โรงงานที่เปิดหน้าร้านขายเอง — สต็อกโรงงานกับสต็อกหน้าร้านเป็นตัวเลขเดียวกันเสียที",
      },
      {
        en: "Shops that answer customers on LINE, Facebook and Instagram all day and lose track of who ordered what.",
        th: "ร้านที่ตอบลูกค้าทาง LINE, Facebook และ Instagram ทั้งวัน จนจำไม่ได้ว่าใครสั่งอะไรไปแล้ว",
      },
      {
        en: "Shops that want repeat customers: a member card, campaign QR codes and a LINE relationship instead of anonymous walk-ins.",
        th: "ร้านที่อยากได้ลูกค้าประจำ: มีบัตรสมาชิก แคมเปญ QR และคุยต่อทาง LINE แทนลูกค้าขาจรที่ไม่รู้จักชื่อ",
      },
      {
        en: "Anyone replacing a cash-only counter with PromptPay and cards without buying POS hardware.",
        th: "ธุรกิจที่อยากเปลี่ยนจากรับแต่เงินสดเป็น PromptPay และบัตร โดยไม่ต้องลงทุนฮาร์ดแวร์ POS",
      },
    ],
    faq: [
      {
        q: {
          en: "What payment methods does the POS take?",
          th: "POS รับชำระเงินแบบไหนบ้าง",
        },
        a: {
          en: "Cash, PromptPay QR and cards. QR and card payments run through Beam and confirm by webhook; you can also send email/QR payment links for remote orders.",
          th: "เงินสด PromptPay QR และบัตร โดย QR กับบัตรวิ่งผ่าน Beam และยืนยันผ่าน webhook นอกจากนี้ยังส่งลิงก์ชำระเงินทางอีเมล/QR สำหรับออเดอร์ทางไกลได้",
        },
      },
      {
        q: {
          en: "Does the chat inbox cover Shopee and Lazada chat too?",
          th: "กล่องแชทรวมแชท Shopee และ Lazada ด้วยไหม",
        },
        a: {
          en: "Yes — Shopee and Lazada buyer messages arrive in the same inbox as LINE OA, Messenger and Instagram, and you reply from Tonbab. TikTok chat is not supported yet.",
          th: "รวมแล้ว — ข้อความผู้ซื้อ Shopee และ Lazada เข้ากล่องเดียวกับ LINE OA, Messenger และ Instagram และตอบกลับจาก Tonbab ได้ ส่วนแชท TikTok ยังไม่รองรับ",
        },
      },
      {
        q: {
          en: "Do I need special POS hardware?",
          th: "ต้องซื้อฮาร์ดแวร์ POS ไหม",
        },
        a: {
          en: "No — the POS is an installable web app for any tablet or phone. For paper receipts it prints to standard 80mm receipt printers; e-receipts need no printer at all.",
          th: "ไม่ต้อง — POS เป็นเว็บแอปติดตั้งบนแท็บเล็ตหรือมือถือเครื่องไหนก็ได้ ใบเสร็จกระดาษพิมพ์กับเครื่องพิมพ์ใบเสร็จ 80mm มาตรฐาน หรือใช้ e-receipt ก็ไม่ต้องมีเครื่องพิมพ์เลย",
        },
      },
      {
        q: {
          en: "Can it issue a Thai tax invoice?",
          th: "ออกใบกำกับภาษีได้ไหม",
        },
        a: {
          en: "Yes — full-form tax invoices with branch IDs, with VAT-inclusive pricing handled correctly at the point of sale.",
          th: "ได้ — ใบกำกับภาษีเต็มรูปพร้อมรหัสสาขา และจัดการราคารวม VAT อย่างถูกต้องตั้งแต่จุดขาย",
        },
      },
    ],
    related: ["operation", "crm"],
  },
  {
    key: "crm",
    name: { en: "CRM — B2B sales", th: "CRM — ทีมขาย B2B" },
    tagline: {
      en: "A CRM that knows when your customer is due to reorder — because it sees the orders.",
      th: "CRM ที่รู้ว่าลูกค้าถึงรอบสั่งซ้ำเมื่อไหร่ — เพราะเห็นออเดอร์จริง",
    },
    intro: {
      en: "Most CRMs guess. Tonbab's reorder-due queue is computed from real order history in the same database. Capture leads from QR campaigns, chats and business cards, route them by sales territory, plan visits with photo + GPS check-in, run deal pipelines including a government-tender board, forecast with rep commits, and convert a won deal straight into a Job Control.",
      th: "CRM ทั่วไปต้องเดา แต่คิวลูกค้าถึงรอบสั่งซ้ำของ Tonbab คำนวณจากประวัติออเดอร์จริงในฐานข้อมูลเดียวกัน เก็บลีดจากแคมเปญ QR แชท และนามบัตร ส่งต่อตามเขตการขาย วางแผนเยี่ยมลูกค้าพร้อมเช็คอินรูปถ่าย + GPS จัดการไปป์ไลน์ดีลรวมถึงบอร์ดงานประมูลราชการ พยากรณ์ยอดด้วยตัวเลขที่เซลส์ยืนยัน และแปลงดีลที่ชนะเป็น Job Control ได้ทันที",
    },
    heroArt: "/api/media/tnb-art-module-crm",
    heroArtAlt: {
      en: "Illustration of the CRM module: accounts, visit plans, pipeline board and the reorder loop",
      th: "ภาพประกอบโมดูล CRM: บัญชีลูกค้า แผนเยี่ยม บอร์ดไปป์ไลน์ และวงจรสั่งซื้อซ้ำ",
    },
    screenshotCaption: {
      en: "The pipeline board — deals with product lines, dragged between stages",
      th: "บอร์ดไปป์ไลน์ — ดีลพร้อมรายการสินค้า ลากเลื่อนระหว่างสเตจ",
    },
    workflow: [
      {
        title: {
          en: "Accounts and contacts, shared with ops",
          th: "บัญชีลูกค้าและผู้ติดต่อ ใช้ร่วมกับฝ่ายปฏิบัติการ",
        },
        body: {
          en: "CRM accounts are the same company records your delivery notes and orders already use — one database, so sales sees real purchase history, not a copy.",
          th: "บัญชีลูกค้าใน CRM คือข้อมูลบริษัทชุดเดียวกับที่ใบส่งของและออเดอร์ใช้อยู่แล้ว — ฐานข้อมูลเดียว ทีมขายจึงเห็นประวัติซื้อจริง ไม่ใช่สำเนา",
        },
      },
      {
        title: {
          en: "The reorder-due queue tells you who to call",
          th: "คิวถึงรอบสั่งซ้ำบอกว่าควรติดต่อใคร",
        },
        body: {
          en: "From each account's real purchase rhythm, Tonbab computes who is due — or overdue — to buy again and puts them in a daily worklist. No ML black box, just arithmetic on real orders.",
          th: "จากจังหวะการซื้อจริงของลูกค้าแต่ละราย Tonbab คำนวณว่าใครถึงรอบ — หรือเลยรอบ — สั่งซื้อซ้ำ แล้วจัดเป็นคิวงานรายวัน ไม่ใช่ ML กล่องดำ แต่เป็นเลขคณิตบนออเดอร์จริง",
        },
      },
      {
        title: {
          en: "Plan visits, check in on site",
          th: "วางแผนเยี่ยม เช็คอินหน้างาน",
        },
        body: {
          en: "Set a visit cadence per account. Reps check in with a photo and GPS, then close the visit with an outcome — managers see coverage without chasing reports.",
          th: "กำหนดรอบเยี่ยมรายลูกค้า เซลส์เช็คอินด้วยรูปถ่ายและ GPS แล้วปิดการเยี่ยมพร้อมผลลัพธ์ — ผู้จัดการเห็นความครอบคลุมโดยไม่ต้องตามทวงรายงาน",
        },
      },
      {
        title: {
          en: "Work deals on the pipeline board",
          th: "เดินดีลบนบอร์ดไปป์ไลน์",
        },
        body: {
          en: "Kanban boards with editable stages, including a dedicated board for government tenders. Deals carry product lines with quantities and prices — not just a value guess.",
          th: "บอร์ดคัมบังปรับสเตจได้ รวมบอร์ดเฉพาะสำหรับงานประมูลราชการ ดีลแนบรายการสินค้าพร้อมจำนวนและราคา — ไม่ใช่แค่ตัวเลขมูลค่าคาดเดา",
        },
      },
      {
        title: {
          en: "Forecast on weighted numbers",
          th: "พยากรณ์ด้วยตัวเลขถ่วงน้ำหนัก",
        },
        body: {
          en: "Stage-weighted pipeline forecasts and CRM reports management can defend, because the underlying orders and deals are in the same system.",
          th: "พยากรณ์ไปป์ไลน์ถ่วงน้ำหนักตามสเตจ และรายงาน CRM ที่ผู้บริหารกล้าอ้างอิง เพราะออเดอร์และดีลเบื้องหลังอยู่ในระบบเดียวกัน",
        },
      },
      {
        title: {
          en: "Win → Job Control → next reorder",
          th: "ชนะ → Job Control → รอบสั่งซ้ำถัดไป",
        },
        body: {
          en: "Close-won creates the Job Control that procurement and production execute. The resulting delivery feeds the account's purchase history — which schedules the next reorder-due entry. The loop closes itself.",
          th: "ปิดดีลชนะแล้วสร้าง Job Control ให้ฝ่ายจัดซื้อและผลิตดำเนินการต่อ การส่งมอบที่เกิดขึ้นกลายเป็นประวัติซื้อของลูกค้า — ซึ่งกำหนดรอบสั่งซ้ำครั้งถัดไปเอง วงจรปิดตัวมันเอง",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Account", th: "บัญชีลูกค้า" },
        sub: { en: "shared with ops", th: "ใช้ร่วมกับปฏิบัติการ" },
      },
      {
        label: { en: "Reorder-due", th: "ถึงรอบสั่งซ้ำ" },
        sub: { en: "from real orders", th: "จากออเดอร์จริง" },
      },
      {
        label: { en: "Visit", th: "เยี่ยมลูกค้า" },
        sub: { en: "photo + GPS check-in", th: "เช็คอินรูป + GPS" },
      },
      {
        label: { en: "Deal", th: "ดีล" },
        sub: { en: "product lines", th: "แนบรายการสินค้า" },
      },
      {
        label: { en: "Forecast", th: "พยากรณ์" },
        sub: { en: "stage-weighted", th: "ถ่วงน้ำหนักตามสเตจ" },
      },
      {
        label: { en: "Won → Job", th: "ชนะ → งาน" },
        sub: { en: "ops executes", th: "ส่งต่อฝ่ายปฏิบัติการ" },
      },
      {
        label: { en: "Delivery", th: "ส่งมอบ" },
        sub: { en: "feeds next reorder", th: "ป้อนรอบสั่งซ้ำถัดไป" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Accounts & contacts", th: "บัญชีลูกค้าและผู้ติดต่อ" },
        features: [
          {
            title: { en: "One customer database", th: "ฐานลูกค้าเดียว" },
            body: {
              en: "CRM accounts are the same records your documents use — no import/export between sales and ops.",
              th: "บัญชีลูกค้า CRM คือข้อมูลชุดเดียวกับเอกสารซื้อขาย — ไม่ต้อง import/export ระหว่างฝ่ายขายกับปฏิบัติการ",
            },
          },
          {
            title: { en: "Contacts with roles", th: "ผู้ติดต่อพร้อมบทบาท" },
            body: {
              en: "People at each account with their roles — who purchases, who decides — managed inside the CRM.",
              th: "รายชื่อคนของลูกค้าแต่ละราย พร้อมบทบาท — ใครสั่งซื้อ ใครตัดสินใจ — จัดการได้ใน CRM",
            },
          },
          {
            title: { en: "Account 360", th: "มุมมองลูกค้า 360°" },
            body: {
              en: "Every order, delivery, visit, deal and conversation for an account on one timeline.",
              th: "ทุกออเดอร์ การส่งของ การเยี่ยม ดีล และบทสนทนาของลูกค้า บนไทม์ไลน์เดียว",
            },
          },
        ],
      },
      {
        title: { en: "Field sales", th: "งานขายภาคสนาม" },
        features: [
          {
            title: { en: "Reorder-due worklist", th: "คิวลูกค้าถึงรอบสั่งซ้ำ" },
            body: {
              en: "Daily queue of accounts due to buy again, from real purchase latency — not a guess field sales fill in.",
              th: "คิวรายวันของลูกค้าที่ถึงรอบซื้อซ้ำ จากช่วงเวลาสั่งซื้อจริง — ไม่ใช่ตัวเลขที่เซลส์กรอกเอง",
            },
          },
          {
            title: { en: "Visit plans with cadence", th: "แผนเยี่ยมตามรอบ" },
            body: {
              en: "Set how often each account should be visited and see who is overdue.",
              th: "กำหนดความถี่การเยี่ยมรายลูกค้า และเห็นทันทีว่ารายไหนเลยกำหนด",
            },
          },
          {
            title: { en: "Photo + GPS check-in", th: "เช็คอินรูปถ่าย + GPS" },
            body: {
              en: "Reps check in on site and close visits with outcomes — proof of coverage without paperwork.",
              th: "เซลส์เช็คอินหน้างานและปิดการเยี่ยมพร้อมผลลัพธ์ — มีหลักฐานการเข้าเยี่ยมโดยไม่ต้องทำรายงานเพิ่ม",
            },
          },
        ],
      },
      {
        title: { en: "Pipeline & deals", th: "ไปป์ไลน์และดีล" },
        features: [
          {
            title: {
              en: "Kanban boards, editable stages",
              th: "บอร์ดคัมบัง ปรับสเตจได้",
            },
            body: {
              en: "Drag deals between stages; shape the pipeline to how you actually sell.",
              th: "ลากดีลระหว่างสเตจ ปรับไปป์ไลน์ให้ตรงกับวิธีขายจริงของคุณ",
            },
          },
          {
            title: {
              en: "Government-tender board",
              th: "บอร์ดงานประมูลราชการ",
            },
            body: {
              en: "A dedicated pipeline for งานประมูล with its own stages, beside your commercial board.",
              th: "ไปป์ไลน์เฉพาะสำหรับงานประมูลราชการ มีสเตจของตัวเอง อยู่คู่กับบอร์ดงานขายทั่วไป",
            },
          },
          {
            title: { en: "Deals with product lines", th: "ดีลแนบรายการสินค้า" },
            body: {
              en: "Line items with quantity and price on the deal itself, so value comes from something real.",
              th: "รายการสินค้าพร้อมจำนวนและราคาอยู่บนดีล มูลค่าดีลจึงมาจากของจริง",
            },
          },
          {
            title: {
              en: "Weighted forecast & reports",
              th: "พยากรณ์ถ่วงน้ำหนักและรายงาน",
            },
            body: {
              en: "Stage-weighted forecast and CRM reports drawn from the live pipeline.",
              th: "พยากรณ์ถ่วงน้ำหนักตามสเตจ และรายงาน CRM ที่ดึงจากไปป์ไลน์สด",
            },
          },
        ],
      },
      {
        title: { en: "Leads & campaigns", th: "ลีดและแคมเปญ" },
        features: [
          {
            title: { en: "QR lead campaigns", th: "แคมเปญลีดด้วย QR" },
            body: {
              en: "A public lead page from a link or QR — one per salesperson if you like — with name and phone required and A4/A5 posters to print.",
              th: "หน้าเก็บลีดสาธารณะจากลิงก์หรือ QR ทำแยกต่อเซลส์ได้ บังคับแค่ชื่อและเบอร์ พิมพ์เป็นโปสเตอร์ A4/A5 ได้",
            },
            href: "/features/crm-lead-campaigns",
          },
          {
            title: { en: "Campaign funnel", th: "ฟันเนลแคมเปญ" },
            body: {
              en: "Scans → leads → qualified → deals → won value, per campaign and per link.",
              th: "สแกน → ลีด → ผ่านการคัด → ดีล → มูลค่าที่ปิดได้ แยกตามแคมเปญและตามลิงก์",
            },
          },
          {
            title: { en: "Leads from chat", th: "ลีดจากแชท" },
            body: {
              en: "New LINE OA, Facebook and Instagram chats create leads automatically, showing which account the customer wrote to.",
              th: "แชทใหม่จาก LINE OA, Facebook และ Instagram สร้างลีดให้อัตโนมัติ พร้อมบอกว่าลูกค้าทักมาทางบัญชีไหน",
            },
            href: "/features/omnichannel-chat",
          },
          {
            title: {
              en: "AI reads chats and business cards",
              th: "AI อ่านแชทและนามบัตร",
            },
            body: {
              en: "AI fills a lead's phone, company, province and intent from a chat, a screenshot or a business card photo — you check before saving.",
              th: "AI กรอกเบอร์ บริษัท จังหวัด และความต้องการของลีดจากแชท ภาพหน้าจอ หรือรูปนามบัตร ตรวจก่อนบันทึก",
            },
            ai: true,
          },
          {
            title: { en: "Leads inbox", th: "กล่องลีด" },
            body: {
              en: "A full-width split view with summary strip, filters, quick log and bulk assign.",
              th: "มุมมองแบ่งจอเต็มความกว้าง มีแถบสรุป ตัวกรอง บันทึกด่วน และมอบหมายทีละหลายรายการ",
            },
          },
        ],
      },
      {
        title: {
          en: "Sales team tools (Business and up)",
          th: "เครื่องมือทีมขาย (Business ขึ้นไป)",
        },
        features: [
          {
            title: { en: "Flexible territories", th: "เขตการขายยืดหยุ่น" },
            body: {
              en: "Territories by region, province, district or overseas country; every customer always has a salesperson.",
              th: "กำหนดเขตตามภาค จังหวัด อำเภอ หรือประเทศสำหรับลูกค้าต่างประเทศ ลูกค้าทุกรายมีเซลส์ดูแลเสมอ",
            },
          },
          {
            title: { en: "Sales team hub", th: "ศูนย์รวมทีมขาย" },
            body: {
              en: "Team structure, a territory map, targets, visibility and hand-over on one interactive page.",
              th: "โครงสร้างทีม แผนที่เขตการขาย เป้าหมาย สิทธิ์การมองเห็น และการส่งต่องาน ในหน้าเดียว",
            },
          },
          {
            title: { en: "One-step hand-over", th: "ส่งต่องานในขั้นตอนเดียว" },
            body: {
              en: "When a rep leaves, move their territories, accounts, deals and leads in one go, with reports kept attached.",
              th: "เมื่อเซลส์ย้ายงาน โอนเขต ลูกค้า ดีล และลีดได้ในครั้งเดียว โดยรายงานเดิมยังอยู่ครบ",
            },
          },
          {
            title: {
              en: "Who can see what, and why",
              th: "ใครเห็นอะไร และเพราะอะไร",
            },
            body: {
              en: "An access viewer explains each person's CRM visibility; a Sales Support role helps a manager's team without seeing commission.",
              th: "หน้าตรวจสิทธิ์อธิบายว่าแต่ละคนเห็นข้อมูล CRM อะไรเพราะอะไร มีบทบาท Sales Support ช่วยงานทีมโดยไม่เห็นค่าคอมมิชชัน",
            },
          },
          {
            title: { en: "Commission plans", th: "แผนค่าคอมมิชชัน" },
            body: {
              en: "Private commission plans per rep, potential commission on each deal, a My commission page and Excel export.",
              th: "แผนค่าคอมของเซลส์แต่ละคนแบบส่วนตัว เห็นค่าคอมที่คาดว่าจะได้บนแต่ละดีล มีหน้าค่าคอมของฉัน และส่งออก Excel ได้",
            },
          },
          {
            title: { en: "Forecast commit", th: "ยืนยันยอดพยากรณ์" },
            body: {
              en: "Reps commit their number, managers roll it up and adjust, and a weekly pipeline snapshot keeps history. Sales team tools are on Business and up, or an add-on on Standard.",
              th: "เซลส์ยืนยันยอดของตัวเอง ผู้จัดการรวมยอดทีมและปรับได้ และเก็บภาพรวมไปป์ไลน์รายสัปดาห์ไว้เป็นประวัติ เครื่องมือทีมขายมีใน Business ขึ้นไป หรือซื้อเพิ่มได้ใน Standard",
            },
          },
        ],
      },
      {
        title: {
          en: "Forecast, reports & control",
          th: "พยากรณ์ รายงาน และการควบคุม",
        },
        features: [
          {
            title: {
              en: "Win probability with reasons",
              th: "โอกาสปิดดีลพร้อมเหตุผล",
            },
            body: {
              en: "A per-company model scores each deal and says why.",
              th: "โมเดลของแต่ละบริษัทให้คะแนนโอกาสปิดดีล พร้อมบอกเหตุผล",
            },
          },
          {
            title: {
              en: "Deal risk and the evening digest",
              th: "ดีลเสี่ยงและสรุปช่วงเย็น",
            },
            body: {
              en: "Risk signals and a next step on every deal, a daily activity page and an evening email digest.",
              th: "สัญญาณความเสี่ยงและขั้นตอนถัดไปบนทุกดีล หน้ากิจกรรมการขายรายวัน และอีเมลสรุปช่วงเย็น",
            },
          },
          {
            title: { en: "Approval matrix", th: "เมทริกซ์การอนุมัติ" },
            body: {
              en: "Discount, quotation and credit-override approvals by rule. Business and up; an add-on on Standard.",
              th: "อนุมัติส่วนลด ใบเสนอราคา และการขายเกินวงเงินตามกฎที่ตั้งไว้ มีใน Business ขึ้นไป และซื้อเพิ่มได้ใน Standard",
            },
          },
          {
            title: {
              en: "Automation, custom fields and field rules",
              th: "ระบบอัตโนมัติ ฟิลด์เพิ่มเติม และกฎของฟิลด์",
            },
            body: {
              en: "Automation rules, your own fields on deals, leads, companies and contacts, and fields required or hidden by condition.",
              th: "กฎอัตโนมัติ ฟิลด์ของคุณเองบนดีล ลีด บริษัท และผู้ติดต่อ และกำหนดให้ฟิลด์บังคับหรือซ่อนตามเงื่อนไข",
            },
          },
          {
            title: {
              en: "Saved and scheduled reports",
              th: "รายงานที่บันทึกและตั้งเวลาส่ง",
            },
            body: {
              en: "Pivot reports and a trend pack (win rate, cycle time, conversion, forecast accuracy) you can save, share and email on a schedule.",
              th: "รายงาน pivot และชุดรายงานแนวโน้ม (อัตราปิดดีล ระยะเวลาการขาย อัตราแปลง ความแม่นยำของพยากรณ์) บันทึก แชร์ และตั้งเวลาส่งอีเมลได้",
            },
          },
          {
            title: {
              en: "Ask Tonbab on CRM pages",
              th: "ถาม Tonbab ในหน้า CRM",
            },
            body: {
              en: "Ask questions about your pipeline in Thai or English right inside the CRM.",
              th: "ถามเรื่องไปป์ไลน์เป็นภาษาไทยหรืออังกฤษได้ในหน้า CRM เลย",
            },
            ai: true,
          },
        ],
      },
      {
        title: { en: "Closing the loop", th: "ปิดวงจรการขาย" },
        features: [
          {
            title: { en: "Won deal → Job Control", th: "ดีลชนะ → Job Control" },
            body: {
              en: "Close-won creates the job that procurement and production execute — no re-keying between sales and ops.",
              th: "ปิดดีลชนะแล้วสร้างงานให้ฝ่ายจัดซื้อและผลิตต่อได้เลย — ไม่ต้องคีย์ซ้ำระหว่างฝ่ายขายกับปฏิบัติการ",
            },
          },
          {
            title: { en: "Delivery visibility", th: "เห็นสถานะส่งมอบ" },
            body: {
              en: "Sales sees the deliveries against their accounts without asking ops for updates.",
              th: "ทีมขายเห็นการส่งมอบของลูกค้าตัวเอง โดยไม่ต้องเดินไปถามฝ่ายปฏิบัติการ",
            },
          },
          {
            title: { en: "The reorder cycle", th: "วงจรสั่งซื้อซ้ำ" },
            body: {
              en: "Each delivery updates purchase history, which schedules the account's next reorder-due entry automatically.",
              th: "การส่งมอบแต่ละครั้งอัปเดตประวัติซื้อ ซึ่งกำหนดรอบถึงกำหนดสั่งซ้ำครั้งถัดไปให้อัตโนมัติ",
            },
          },
        ],
      },
      {
        title: { en: "More pipeline sources", th: "แหล่งงานขายเพิ่มเติม" },
        features: [
          {
            title: { en: "e-GP tender feed", th: "ฟีดงานประมูล e-GP" },
            body: {
              en: "Government procurement announcements are fetched daily, matched to your keywords and dropped into the tender board.",
              th: "ประกาศจัดซื้อจัดจ้างภาครัฐดึงเข้ามาทุกวัน คัดตามคีย์เวิร์ดของคุณ แล้ววางลงบอร์ดงานประมูล",
            },
          },
          {
            title: { en: "Renewals", th: "การต่ออายุ" },
            body: {
              en: "Contracts and maintenance agreements coming due, listed before the customer has to ask.",
              th: "สัญญาและสัญญาบำรุงรักษาที่ใกล้ครบกำหนด แสดงก่อนลูกค้าต้องทวง",
            },
          },
          {
            title: { en: "Goals per rep", th: "เป้าหมายรายคน" },
            body: {
              en: "Monthly targets for won value, activities and new deals, tracked against the sales org.",
              th: "เป้ารายเดือนสำหรับยอดปิดได้ กิจกรรม และดีลใหม่ ติดตามตามโครงสร้างทีมขาย",
            },
          },
          {
            title: {
              en: "Repair quotes in the pipeline",
              th: "ใบเสนอราคางานซ่อมในไปป์ไลน์",
            },
            body: {
              en: "Repair quotes from Workshop appear as deals, so after-sales revenue is forecast too.",
              th: "ใบเสนอราคางานซ่อมจากเวิร์กช็อปขึ้นเป็นดีล รายได้หลังการขายจึงอยู่ในพยากรณ์ด้วย",
            },
            href: "/modules/workshop",
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "B2B distributors and manufacturers whose revenue is repeat orders from known accounts.",
        th: "ผู้จัดจำหน่ายและโรงงาน B2B ที่รายได้หลักคือออเดอร์ซ้ำจากลูกค้าประจำ",
      },
      {
        en: "Sales teams with field reps who visit customers and need visit proof without extra paperwork.",
        th: "ทีมขายที่มีเซลส์วิ่งเยี่ยมลูกค้า และต้องการหลักฐานการเยี่ยมโดยไม่เพิ่มงานเอกสาร",
      },
      {
        en: "Companies bidding on government tenders that need a separate pipeline for them.",
        th: "บริษัทที่เข้าประมูลงานราชการ และต้องการไปป์ไลน์แยกสำหรับงานประมูลโดยเฉพาะ",
      },
      {
        en: "Teams that meet customers at trade shows, roadshows and dealer events and want every lead to reach the right rep.",
        th: "ทีมที่พบลูกค้าในงานแฟร์ โรดโชว์ และงานตัวแทนจำหน่าย และอยากให้ทุกลีดถึงมือเซลส์ที่ถูกคน",
      },
      {
        en: "Owners tired of a standalone CRM that never matches the numbers in the ERP.",
        th: "เจ้าของกิจการที่เบื่อ CRM แยกระบบ ซึ่งตัวเลขไม่เคยตรงกับ ERP สักที",
      },
    ],
    faq: [
      {
        q: {
          en: "Where does the reorder-due queue come from?",
          th: "คิวถึงรอบสั่งซ้ำมาจากไหน",
        },
        a: {
          en: "From each account's actual order history in the same database — Tonbab measures the account's real purchase rhythm and flags when the next order is due. It is transparent arithmetic, not a machine-learning score.",
          th: "จากประวัติออเดอร์จริงของลูกค้าแต่ละรายในฐานข้อมูลเดียวกัน — Tonbab วัดจังหวะการซื้อจริงแล้วแจ้งเมื่อถึงรอบสั่งครั้งถัดไป เป็นเลขคณิตที่โปร่งใส ไม่ใช่คะแนน machine learning",
        },
      },
      {
        q: {
          en: "Do we need the Commerce module to use CRM?",
          th: "ต้องใช้โมดูล Commerce ก่อนไหมถึงจะใช้ CRM ได้",
        },
        a: {
          en: "No — CRM works from the customer and document history in the operations core. Commerce adds retail channels, but B2B teams can run CRM without it.",
          th: "ไม่ต้อง — CRM ทำงานจากข้อมูลลูกค้าและประวัติเอกสารในแกน Operation อยู่แล้ว Commerce เพิ่มช่องทางค้าปลีกเข้ามา แต่ทีม B2B ใช้ CRM ได้โดยไม่ต้องเปิด",
        },
      },
      {
        q: {
          en: "Can we change the pipeline stages?",
          th: "แก้สเตจในไปป์ไลน์ได้ไหม",
        },
        a: {
          en: "Yes — stages are editable per pipeline, and you can run multiple boards, including a dedicated one for government tenders.",
          th: "ได้ — สเตจแก้ไขได้รายไปป์ไลน์ และเปิดหลายบอร์ดพร้อมกันได้ รวมถึงบอร์ดเฉพาะสำหรับงานประมูลราชการ",
        },
      },
      {
        q: {
          en: "How do leads from a QR campaign reach the right salesperson?",
          th: "ลีดจากแคมเปญ QR ไปถึงเซลส์ที่ถูกคนได้อย่างไร",
        },
        a: {
          en: "In order: the rep who already owns that customer, then the owner of the QR that was scanned, then the territory rep for the customer's province, then your default owner. Anything else waits in the leads inbox.",
          th: "ตามลำดับ: เซลส์ที่ดูแลลูกค้ารายนั้นอยู่แล้ว ต่อด้วยเจ้าของ QR ที่ถูกสแกน เซลส์ประจำเขตจังหวัดของลูกค้า แล้วจึงเป็นผู้รับผิดชอบหลัก ที่เหลือรออยู่ในกล่องลีด",
        },
      },
      {
        q: {
          en: "What happens after we win a deal?",
          th: "ชนะดีลแล้วเกิดอะไรต่อ",
        },
        a: {
          en: "Close-won converts the deal into a Job Control — the same document procurement and production work from — so the order sales closed is the order ops delivers.",
          th: "การปิดดีลชนะแปลงดีลเป็น Job Control — เอกสารเดียวกับที่ฝ่ายจัดซื้อและผลิตใช้ทำงาน — ออเดอร์ที่ฝ่ายขายปิดได้จึงเป็นออเดอร์เดียวกับที่ฝ่ายปฏิบัติการส่งมอบ",
        },
      },
    ],
    related: ["operation", "commerce", "workshop"],
  },
  {
    key: "workshop",
    name: {
      en: "Workshop: build, repair and maintain in one system",
      th: "เวิร์กช็อป: ผลิต ซ่อม และดูแลเครื่องจักร ในระบบเดียว",
    },
    tagline: {
      en: "Work orders, repair jobs, rentals and maintenance on one engine, with every job costed on a Job Control.",
      th: "ใบสั่งผลิต งานซ่อม งานเช่า และงานซ่อมบำรุง บนระบบเดียว ต้นทุนทุกงานลง Job Control",
    },
    intro: {
      en: "Workshop runs two tracks on one engine. Build: a BOM becomes a work order, passes QC and lands in stock at its real cost. Repair: a customer's machine is taken in, inspected, quoted, repaired and handed back. Technicians work from their phone, parts come from stock, and every job's cost lands on a Job Control.",
      th: "เวิร์กช็อปมีสองเส้นทางบนระบบเดียว งานผลิต: BOM กลายเป็นใบสั่งผลิต ผ่าน QC แล้วเข้าสต็อกด้วยต้นทุนจริง งานซ่อม: รับเครื่องลูกค้า ตรวจเช็ก เสนอราคา ซ่อม แล้วส่งคืน ช่างทำงานจากมือถือ อะไหล่ตัดจากสต็อก และต้นทุนของทุกงานลงที่ Job Control",
    },
    screenshotCaption: {
      en: "A Workshop job — stage bar, checklist, photos and the one next step",
      th: "หน้างานในเวิร์กช็อป — แถบขั้นตอน เช็กลิสต์ รูปถ่าย และขั้นตอนถัดไป",
    },
    workflow: [
      {
        title: {
          en: "Build: BOM to work order",
          th: "ผลิต: จาก BOM เป็นใบสั่งผลิต",
        },
        body: {
          en: "Release a work order from a BOM. Materials are reserved, shortages become draft PRs, and the planned cost is kept so you can compare it with actual.",
          th: "ปล่อยใบสั่งผลิตจาก BOM ระบบจองวัตถุดิบ ของที่ขาดกลายเป็นร่างใบขอซื้อ และเก็บต้นทุนตามแผนไว้เทียบกับต้นทุนจริง",
        },
      },
      {
        title: {
          en: "Build: routing, QC, into stock",
          th: "ผลิต: ขั้นตอนผลิต QC และเข้าสต็อก",
        },
        body: {
          en: "Steps run in-house or at a subcontractor, on a schedule board by work centre. QC passes or holds the lot, and finished goods enter stock at their true cost.",
          th: "แต่ละขั้นตอนทำเองหรือส่งผู้รับจ้างช่วง จัดคิวบนบอร์ดตามศูนย์งาน QC ปล่อยผ่านหรือกักล็อต แล้วสินค้าสำเร็จรูปเข้าสต็อกด้วยต้นทุนจริง",
        },
      },
      {
        title: {
          en: "Repair: intake and inspect",
          th: "ซ่อม: รับเครื่องและตรวจเช็ก",
        },
        body: {
          en: "Log the machine on site or at the counter, print an intake label with a QR code, and check warranty at once. The technician records the checklist, photos and a failure code.",
          th: "บันทึกเครื่องที่หน้างานหรือที่เคาน์เตอร์ พิมพ์ป้ายรับเครื่องพร้อม QR และตรวจประกันทันที ช่างบันทึกเช็กลิสต์ รูปถ่าย และรหัสอาการเสีย",
        },
      },
      {
        title: { en: "Repair: quote", th: "ซ่อม: เสนอราคา" },
        body: {
          en: "Parts, labour and transport become a printable quote that is also a CRM deal. If the customer declines, an inspection fee can still be billed.",
          th: "อะไหล่ ค่าแรง และค่าขนส่ง กลายเป็นใบเสนอราคาที่พิมพ์ได้และเป็นดีลใน CRM ด้วย ถ้าลูกค้าไม่อนุมัติ ก็ยังเก็บค่าตรวจเช็กได้",
        },
      },
      {
        title: { en: "Repair: fix and test", th: "ซ่อม: ซ่อมและทดสอบ" },
        body: {
          en: "Parts come from stock at average cost or through a purchase request. Time and parts are logged against the job.",
          th: "อะไหล่เบิกจากสต็อกที่ต้นทุนเฉลี่ย หรือเปิดใบขอซื้อ เวลาและอะไหล่บันทึกเข้างานนั้น",
        },
      },
      {
        title: {
          en: "Repair: hand back and bill",
          th: "ซ่อม: ส่งคืนและเรียกเก็บเงิน",
        },
        body: {
          en: "The customer signs and the repair warranty starts. The billing summary, one invoice or goods and service split, with withholding tax worked out, goes to accounting, and the invoice is issued in Tonbab Accounting.",
          th: "ลูกค้าเซ็นรับ ประกันงานซ่อมเริ่มนับ สรุปค่าบริการ (ใบเดียว หรือแยกค่าของกับค่าบริการ) พร้อมคำนวณภาษีหัก ณ ที่จ่าย ส่งต่อให้ฝ่ายบัญชี แล้วออกใบแจ้งหนี้ในระบบบัญชีของ Tonbab",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Build: BOM", th: "ผลิต: BOM" },
        sub: { en: "materials + cost", th: "วัตถุดิบ + ต้นทุน" },
      },
      {
        label: { en: "Work order", th: "ใบสั่งผลิต" },
        sub: { en: "routing", th: "ขั้นตอนผลิต" },
      },
      {
        label: { en: "QC → stock", th: "QC → สต็อก" },
        sub: { en: "true cost", th: "ต้นทุนจริง" },
      },
      {
        label: { en: "Repair: intake", th: "ซ่อม: รับเครื่อง" },
        sub: { en: "label + warranty", th: "ป้าย + ตรวจประกัน" },
      },
      {
        label: { en: "Inspect → quote", th: "ตรวจ → เสนอราคา" },
        sub: { en: "= CRM deal", th: "= ดีลใน CRM" },
      },
      {
        label: { en: "Repair", th: "ซ่อม" },
        sub: { en: "parts + time", th: "อะไหล่ + เวลา" },
      },
      {
        label: { en: "Return", th: "ส่งคืน" },
        sub: { en: "signature + invoice", th: "ลายเซ็น + ใบแจ้งหนี้" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Work orders & BOM", th: "ใบสั่งผลิตและ BOM" },
        features: [
          {
            title: { en: "BOM and BOM costs", th: "BOM และต้นทุน BOM" },
            body: {
              en: "Multi-level BOMs with alternates, an OEM parts-list importer and a BOM cost view.",
              th: "BOM หลายระดับพร้อมวัตถุดิบทดแทน นำเข้ารายการอะไหล่จากผู้ผลิต และหน้าดูต้นทุน BOM",
            },
          },
          {
            title: { en: "Work orders", th: "ใบสั่งผลิต" },
            body: {
              en: "A stage bar and one next step, materials by BOM, yield and scrap, and planned against actual cost.",
              th: "แถบขั้นตอนพร้อมขั้นตอนถัดไป วัตถุดิบตาม BOM ผลผลิตและของเสีย และต้นทุนแผนเทียบกับจริง",
            },
          },
          {
            title: { en: "Schedule board", th: "บอร์ดจัดคิวผลิต" },
            body: {
              en: "Work centres, assignees and an auto-schedule that AI can explain.",
              th: "ศูนย์งาน ผู้รับผิดชอบ และการจัดคิวอัตโนมัติที่ AI อธิบายเหตุผลได้",
            },
            ai: true,
          },
          {
            title: { en: "Subcontract steps", th: "ขั้นตอนจ้างผลิตภายนอก" },
            body: {
              en: "Send a step to a subcontractor with a PO priced per piece or per run; a work order can't close with unpriced lines.",
              th: "ส่งขั้นตอนให้ผู้รับจ้างช่วงพร้อม PO คิดราคาต่อชิ้นหรือทั้งล็อต ใบสั่งผลิตปิดไม่ได้ถ้ายังมีรายการที่ไม่ได้ใส่ราคา",
            },
          },
        ],
      },
      {
        title: { en: "Repair jobs & technicians", th: "งานซ่อมและช่าง" },
        features: [
          {
            title: {
              en: "Job track and intake labels",
              th: "ขั้นตอนงานและป้ายรับเครื่อง",
            },
            body: {
              en: "Intake, inspect, quote, repair, test, ready and returned. Each unit gets a QR label that opens its job, and a counter kiosk can take machines in.",
              th: "รับเครื่อง ตรวจเช็ก เสนอราคา ซ่อม ทดสอบ พร้อมส่ง และส่งคืน เครื่องแต่ละตัวมีป้าย QR เปิดงานได้ทันที และรับเครื่องผ่านเครื่องคีออสก์หน้าเคาน์เตอร์ได้",
            },
          },
          {
            title: {
              en: "My work and the week calendar",
              th: "งานของฉันและปฏิทินสัปดาห์",
            },
            body: {
              en: "Each technician sees their queue, logs time and parts, and checks the week for themselves or the whole team.",
              th: "ช่างแต่ละคนเห็นคิวงานของตัวเอง บันทึกเวลาและอะไหล่ และดูปฏิทินรายสัปดาห์ของตัวเองหรือทั้งทีม",
            },
          },
          {
            title: {
              en: "Templates and failure codes",
              th: "เทมเพลตและรหัสอาการเสีย",
            },
            body: {
              en: "Reusable checklists and quote lines; coded failures feed the reports on volume, turnaround and margin.",
              th: "เช็กลิสต์และรายการเสนอราคาที่ใช้ซ้ำได้ รหัสอาการเสียใช้ทำรายงานจำนวนงาน ระยะเวลา และกำไร",
            },
          },
          {
            title: {
              en: "Warranty and supplier claims",
              th: "ประกันและเคลมกับผู้ผลิต",
            },
            body: {
              en: "Repair and maker's warranty checked at intake; claim from the manufacturer and see the recovery in job margin.",
              th: "ตรวจประกันงานซ่อมและประกันผู้ผลิตตอนรับเครื่อง เคลมกับผู้ผลิตและเห็นยอดที่ได้คืนในกำไรของงาน",
            },
          },
        ],
      },
      {
        title: { en: "Rentals & loaners", th: "เช่าและเครื่องสำรอง" },
        features: [
          {
            title: {
              en: "Rental units by serial",
              th: "เครื่องให้เช่าตามหมายเลขซีเรียล",
            },
            body: {
              en: "Add rental units by serial number with photo galleries, take a deposit, and keep check-out and return photos as evidence.",
              th: "เพิ่มเครื่องให้เช่าตามหมายเลขซีเรียลพร้อมแกลเลอรีรูป รับเงินมัดจำ และเก็บรูปตอนส่งออกและรับคืนเป็นหลักฐาน",
            },
          },
          {
            title: { en: "Loaner units", th: "เครื่องสำรองให้ยืม" },
            body: {
              en: "Lend a unit while the customer's machine is in repair, tracked out and back as a stock transfer.",
              th: "ให้ลูกค้ายืมเครื่องระหว่างซ่อม ติดตามการยืม-คืนเป็นการโอนสต็อกจริง",
            },
          },
        ],
      },
      {
        title: {
          en: "Asset & preventive maintenance",
          th: "ซ่อมบำรุงทรัพย์สินและเชิงป้องกัน",
        },
        features: [
          {
            title: {
              en: "Preventive and corrective jobs",
              th: "งานซ่อมบำรุงเชิงป้องกันและแก้ไข",
            },
            body: {
              en: 'Plans by days, months or meter reading open the next job when due; "report a problem" opens a repair job for your own machines and vehicles.',
              th: "แผนตามจำนวนวัน เดือน หรือเลขไมล์/ชั่วโมง เปิดงานถัดไปเมื่อถึงกำหนด และปุ่มแจ้งปัญหาเปิดงานซ่อมให้เครื่องจักรและรถของบริษัท",
            },
          },
          {
            title: {
              en: "Maintenance plans for customers",
              th: "แผนบำรุงรักษาให้ลูกค้า",
            },
            body: {
              en: "Service plans for customers' machines open the next visit on schedule.",
              th: "แผนบำรุงรักษาเครื่องของลูกค้าเปิดงานเข้าตรวจครั้งถัดไปตามรอบ",
            },
          },
          {
            title: { en: "Cost per asset", th: "ต้นทุนต่อทรัพย์สิน" },
            body: {
              en: "Maintenance, parts and bills add up per asset, with cost per km or per hour.",
              th: "ค่าซ่อม อะไหล่ และบิลต่าง ๆ รวมเป็นต้นทุนต่อทรัพย์สิน พร้อมต้นทุนต่อกิโลเมตรหรือต่อชั่วโมง",
            },
            href: "/modules/operation",
          },
        ],
      },
      {
        title: { en: "Contracts", th: "สัญญาและงานจ้าง" },
        features: [
          {
            title: { en: "Service acceptance", th: "ใบตรวจรับงาน" },
            body: {
              en: "Accept PO service lines by quantity or percent, with the right withholding tax and service VAT timing carried to the bill and payment.",
              th: "ตรวจรับงานบริการตามจำนวนหรือเปอร์เซ็นต์ พร้อมภาษีหัก ณ ที่จ่ายและจังหวะ VAT งานบริการที่ถูกต้องต่อไปถึงบิลและการจ่ายเงิน",
            },
          },
          {
            title: {
              en: "Subcontracts, retention and advances",
              th: "งานจ้างเหมา เงินประกันผลงาน และเงินล่วงหน้า",
            },
            body: {
              en: "Progress claims linked to the BOQ, retention held and released, and advances recovered, with balances per job.",
              th: "เบิกงวดงานผูกกับ BOQ หักและคืนเงินประกันผลงาน และหักคืนเงินล่วงหน้า พร้อมยอดคงเหลือรายงาน",
            },
          },
        ],
      },
      {
        title: { en: "Quality (Business and up)", th: "คุณภาพ (Business ขึ้นไป)" },
        features: [
          {
            title: { en: "Inspection lots", th: "ล็อตตรวจ" },
            body: {
              en: "Held receipts and QC work orders open an inspection lot; accept, reject or rework with a reason.",
              th: "การรับของที่กักไว้และใบสั่งผลิตที่รอ QC เปิดล็อตตรวจให้ ตัดสินผ่าน ไม่ผ่าน หรือแก้ไข พร้อมเหตุผล",
            },
            href: "/features/quality-ncr",
          },
          {
            title: { en: "NCR", th: "ใบ NCR" },
            body: {
              en: "Rejects open a numbered NCR with a disposition and a corrective action with an owner and due date.",
              th: "ของไม่ผ่านได้ใบ NCR พร้อมเลขที่ วิธีจัดการ และการแก้ไขป้องกันที่มีผู้รับผิดชอบและวันครบกำหนด",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Factories and assemblers that build to order and need true cost per work order.",
        th: "โรงงานผลิตและประกอบตามสั่ง ที่ต้องรู้ต้นทุนจริงของใบสั่งผลิตแต่ละใบ",
      },
      {
        en: "Machinery dealers that also repair and service what they sell.",
        th: "ผู้ขายเครื่องจักรที่รับซ่อมและดูแลสินค้าที่ตัวเองขายด้วย",
      },
      {
        en: "Rental companies that track units by serial with photo evidence.",
        th: "ธุรกิจให้เช่าเครื่องที่ต้องติดตามเครื่องตามซีเรียลพร้อมรูปหลักฐาน",
      },
      {
        en: "Contractors with subcontracts, retention and progress claims.",
        th: "ผู้รับเหมาที่มีงานจ้างช่วง เงินประกันผลงาน และการเบิกงวดงาน",
      },
    ],
    faq: [
      {
        q: {
          en: "Can Workshop issue the tax invoice?",
          th: "เวิร์กช็อปออกใบกำกับภาษีได้ไหม",
        },
        a: {
          en: "Yes, through Accounting. Workshop sends a billing summary with withholding tax worked out, and the invoice / tax invoice is issued from the job's accepted quote in Tonbab Accounting, which is in every plan.",
          th: "ได้ ผ่านระบบบัญชี เวิร์กช็อปส่งสรุปค่าบริการที่คำนวณภาษีหัก ณ ที่จ่ายแล้วให้ฝ่ายบัญชี และออกใบแจ้งหนี้/ใบกำกับภาษีจากใบเสนอราคาที่ลูกค้าอนุมัติในระบบบัญชีของ Tonbab ซึ่งมีในทุกแพ็กเกจ",
        },
      },
      {
        q: {
          en: "Is the customer's machine counted in our stock?",
          th: "เครื่องของลูกค้านับเป็นสต็อกของเราไหม",
        },
        a: {
          en: "No. Customer machines are recorded as custody, never as received stock. Only your own loaners and rental units move through inventory.",
          th: "ไม่นับ เครื่องของลูกค้าบันทึกเป็นการรับฝาก ไม่ใช่การรับเข้าสต็อก มีเพียงเครื่องสำรองและเครื่องให้เช่าของคุณเองที่เคลื่อนไหวในคลัง",
        },
      },
      {
        q: {
          en: "Which plans include Workshop?",
          th: "แพ็กเกจไหนมีเวิร์กช็อป",
        },
        a: {
          en: "Every plan has repair jobs, rentals and maintenance, and assembly orders; work orders come from Standard. Plans set the number of repair jobs a month (50 on Starter, 200 on Standard, unlimited from Business). Quality inspection and NCR are on Business and up.",
          th: "ทุกแพ็กเกจมีงานซ่อม งานเช่า งานซ่อมบำรุง และใบประกอบสินค้า ส่วนใบสั่งผลิตมีตั้งแต่ Standard แพ็กเกจกำหนดจำนวนงานซ่อมต่อเดือน (Starter 50 งาน Standard 200 งาน ตั้งแต่ Business ไม่จำกัด) ส่วนการตรวจคุณภาพและ NCR มีใน Business ขึ้นไป",
        },
      },
      {
        q: {
          en: "Where did the Service module go?",
          th: "โมดูล Service ไปอยู่ไหน",
        },
        a: {
          en: "It is now Workshop. Repair jobs and work orders share one engine, so after-sales service and production sit together.",
          th: "เปลี่ยนชื่อเป็นเวิร์กช็อปแล้ว งานซ่อมและใบสั่งผลิตใช้ระบบเดียวกัน งานบริการหลังการขายและงานผลิตจึงอยู่ด้วยกัน",
        },
      },
    ],
    related: ["operation", "accounting", "compliance"],
  },
  {
    key: "docs",
    name: { en: "Docs — company wiki", th: "Docs — คลังความรู้ของบริษัท" },
    tagline: {
      en: "Your company wiki and knowledge base — written together, kept current, and sitting right next to the work it describes.",
      th: "วิกิและคลังความรู้ของบริษัท — เขียนด้วยกัน อัปเดตอยู่เสมอ และอยู่ข้าง ๆ งานที่เนื้อหาพูดถึง",
    },
    intro: {
      en: "SOPs, policies, onboarding guides, meeting notes and checklists live in the same system as your purchase orders and stock. Write together in real time, see who changed what, and mark the pages that matter as verified — so the team trusts what it reads.",
      th: "SOP นโยบาย คู่มือพนักงานใหม่ บันทึกประชุม และเช็กลิสต์ อยู่ในระบบเดียวกับใบสั่งซื้อและสต็อก เขียนพร้อมกันได้แบบเรียลไทม์ เห็นว่าใครแก้อะไร และยืนยันหน้าที่สำคัญว่ายังถูกต้อง ทีมจึงเชื่อใจสิ่งที่อ่านได้",
    },
    screenshotCaption: {
      en: "A Docs page — rich editor, with the teammates editing it right now",
      th: "หน้าเอกสารใน Docs — ตัวแก้ไขครบเครื่อง พร้อมเห็นว่าใครกำลังแก้อยู่",
    },
    workflow: [
      {
        title: { en: "Start from a template", th: "เริ่มจากเทมเพลต" },
        body: {
          en: "Pick an SOP, meeting-notes or onboarding template — or a blank page. Headings, tables, checklists, callouts, images and files all live in one editor.",
          th: "เลือกเทมเพลต SOP บันทึกประชุม หรือเช็กลิสต์รับพนักงานใหม่ — หรือเริ่มจากหน้าว่าง หัวข้อ ตาราง เช็กลิสต์ กล่องข้อความเด่น รูปภาพ และไฟล์ ใส่ได้ครบในตัวแก้ไขเดียว",
        },
      },
      {
        title: { en: "Write together, live", th: "เขียนพร้อมกันได้สด ๆ" },
        body: {
          en: "Several people edit the same page at once and see each other's cursors. Every change is attributed in the page history, so you know who wrote what and can restore an older version.",
          th: "หลายคนแก้หน้าเดียวกันได้พร้อมกัน เห็นเคอร์เซอร์ของกันและกัน ทุกการแก้ไขถูกเก็บในประวัติพร้อมชื่อคนแก้ รู้ว่าใครเขียนอะไร และย้อนกลับไปเวอร์ชันเก่าได้",
        },
      },
      {
        title: { en: "Organise with databases", th: "จัดระเบียบด้วยฐานข้อมูล" },
        body: {
          en: "Turn a list into a database: rows with typed columns — text, number, date, select, person, checkbox, relation, formula — viewed as a table, board, calendar or timeline.",
          th: "เปลี่ยนรายการธรรมดาให้เป็นฐานข้อมูล: แต่ละแถวมีคอลัมน์ที่กำหนดชนิดได้ — ข้อความ ตัวเลข วันที่ ตัวเลือก บุคคล ช่องติ๊ก ความสัมพันธ์ สูตร — แล้วดูเป็นตาราง บอร์ด ปฏิทิน หรือไทม์ไลน์",
        },
      },
      {
        title: { en: "Keep it current", th: "ดูแลให้เป็นปัจจุบัน" },
        body: {
          en: "Verify key pages with an owner and an expiry, so stale SOPs get flagged. Recurring pages create themselves — the weekly meeting note is ready before the meeting.",
          th: "ยืนยันหน้าสำคัญโดยระบุผู้ดูแลและวันหมดอายุ SOP ที่เก่าแล้วจะถูกเตือน ส่วนหน้าที่ต้องทำซ้ำจะสร้างตัวเองตามรอบ — บันทึกประชุมประจำสัปดาห์พร้อมก่อนเข้าห้องประชุม",
        },
      },
      {
        title: { en: "Find it, share it", th: "ค้นเจอ แชร์ได้" },
        body: {
          en: "Search across every page, react to updates, and publish a page to a public link when a customer or supplier needs to read it.",
          th: "ค้นหาได้ทุกหน้า กดรีแอ็กชันให้อัปเดต และเผยแพร่หน้าเป็นลิงก์สาธารณะเมื่อลูกค้าหรือผู้ขายต้องอ่าน",
        },
      },
      {
        title: { en: "Let your AI work with it", th: "ให้ AI ช่วยอ่านและเขียน" },
        body: {
          en: "The API and the Tonbab AI connector let Claude or ChatGPT search and quote your docs, create and edit pages and databases, and add rows — never beyond that person’s permissions.",
          th: "API และตัวเชื่อม AI ของ Tonbab ให้ Claude หรือ ChatGPT ค้นและอ้างอิงเอกสาร สร้างและแก้ไขหน้ากับฐานข้อมูล และเพิ่มแถวได้ — ไม่เกินสิทธิ์ของคนนั้น",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Template", th: "เทมเพลต" },
        sub: { en: "SOP, notes, checklist", th: "SOP บันทึก เช็กลิสต์" },
      },
      {
        label: { en: "Write together", th: "เขียนร่วมกัน" },
        sub: { en: "live cursors + history", th: "เห็นกันสด + ประวัติ" },
      },
      {
        label: { en: "Database", th: "ฐานข้อมูล" },
        sub: { en: "typed columns, views", th: "คอลัมน์มีชนิด หลายมุมมอง" },
      },
      {
        label: { en: "Verify", th: "ยืนยัน" },
        sub: { en: "owner + expiry", th: "ผู้ดูแล + วันหมดอายุ" },
      },
      {
        label: { en: "Share & search", th: "แชร์และค้นหา" },
        sub: { en: "public link, AI", th: "ลิงก์สาธารณะ AI" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Writing", th: "การเขียน" },
        features: [
          {
            title: { en: "Rich editor", th: "ตัวแก้ไขครบเครื่อง" },
            body: {
              en: "Headings, tables, checklists, callouts, code, images and file attachments — Thai text and typography handled properly.",
              th: "หัวข้อ ตาราง เช็กลิสต์ กล่องข้อความเด่น โค้ด รูปภาพ และไฟล์แนบ — รองรับภาษาไทยและการจัดตัวอักษรอย่างถูกต้อง",
            },
          },
          {
            title: {
              en: "Real-time collaboration",
              th: "แก้ไขร่วมกันแบบเรียลไทม์",
            },
            body: {
              en: "See who is on the page and where they are typing; changes merge as you go.",
              th: "เห็นว่าใครอยู่ในหน้าและกำลังพิมพ์ตรงไหน การแก้ไขรวมกันให้ทันที",
            },
          },
          {
            title: { en: "Attributed history", th: "ประวัติพร้อมชื่อผู้แก้" },
            body: {
              en: "Every version records who changed it; compare and restore in a click.",
              th: "ทุกเวอร์ชันบันทึกว่าใครแก้ เปรียบเทียบและกู้คืนได้ในคลิกเดียว",
            },
          },
          {
            title: { en: "Comments & reactions", th: "คอมเมนต์และรีแอ็กชัน" },
            body: {
              en: "Discuss inline, mention a colleague, and react to announcements.",
              th: "คุยกันตรงจุดในเนื้อหา แท็กเพื่อนร่วมงาน และกดรีแอ็กชันให้ประกาศ",
            },
          },
        ],
      },
      {
        title: { en: "Structure", th: "โครงสร้างข้อมูล" },
        features: [
          {
            title: { en: "Databases", th: "ฐานข้อมูล" },
            body: {
              en: "Tables with typed columns, relations, rollups and formulas — a supplier list or equipment log without a spreadsheet.",
              th: "ตารางที่คอลัมน์มีชนิด ความสัมพันธ์ การสรุปค่า และสูตร — ทำทะเบียนผู้ขายหรือสมุดเครื่องจักรได้โดยไม่ต้องใช้ Excel",
            },
          },
          {
            title: {
              en: "Table, board, calendar, timeline",
              th: "ตาราง บอร์ด ปฏิทิน ไทม์ไลน์",
            },
            body: {
              en: "One database, several views, each with its own filters and sort.",
              th: "ฐานข้อมูลเดียว หลายมุมมอง แต่ละมุมมองมีตัวกรองและการเรียงของตัวเอง",
            },
          },
          {
            title: {
              en: "Status, IDs, totals and filters",
              th: "สถานะ เลขรหัส ยอดรวม และตัวกรอง",
            },
            body: {
              en: "Status columns, unique IDs with a prefix, column totals, grouping, AND/OR filters and row templates.",
              th: "คอลัมน์สถานะ เลขรหัสไม่ซ้ำพร้อมคำนำหน้า ยอดรวมท้ายคอลัมน์ การจัดกลุ่ม ตัวกรองแบบ และ/หรือ และเทมเพลตแถว",
            },
          },
          {
            title: { en: "Templates", th: "เทมเพลต" },
            body: {
              en: "Reusable page and database templates for the documents your team writes again and again.",
              th: "เทมเพลตหน้าและฐานข้อมูลสำหรับเอกสารที่ทีมต้องเขียนซ้ำอยู่เรื่อย ๆ",
            },
          },
          {
            title: { en: "Recurring pages", th: "หน้าที่สร้างซ้ำตามรอบ" },
            body: {
              en: "Daily, weekly or monthly pages that create themselves on schedule.",
              th: "หน้ารายวัน รายสัปดาห์ หรือรายเดือน ที่สร้างตัวเองตามกำหนด",
            },
          },
        ],
      },
      {
        title: { en: "Trust & sharing", th: "ความน่าเชื่อถือและการแชร์" },
        features: [
          {
            title: { en: "Page verification", th: "ยืนยันความถูกต้องของหน้า" },
            body: {
              en: "An owner vouches for a page until a date; expiring and expired pages are flagged.",
              th: "ผู้ดูแลรับรองหน้าไว้ถึงวันที่กำหนด หน้าที่ใกล้หมดอายุหรือหมดอายุแล้วจะถูกเตือน",
            },
          },
          {
            title: { en: "Public share links", th: "ลิงก์แชร์สาธารณะ" },
            body: {
              en: "Publish a single page for customers or suppliers — read-only, revocable any time.",
              th: "เผยแพร่หน้าเดียวให้ลูกค้าหรือผู้ขายอ่าน — อ่านได้อย่างเดียว ยกเลิกได้ทุกเมื่อ",
            },
          },
          {
            title: { en: "Search", th: "ค้นหา" },
            body: {
              en: "Find any page by title or content, in Thai or English.",
              th: "ค้นหาหน้าได้จากชื่อหรือเนื้อหา ทั้งภาษาไทยและอังกฤษ",
            },
          },
          {
            title: { en: "API + AI connector", th: "API + ตัวเชื่อม AI" },
            body: {
              en: "REST endpoints and MCP tools to search and read pages, create and edit pages and databases, and add rows.",
              th: "REST API และเครื่องมือ MCP สำหรับค้นและอ่านหน้า สร้างและแก้ไขหน้ากับฐานข้อมูล และเพิ่มแถว",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Factories and warehouses whose SOPs live in a binder nobody updates.",
        th: "โรงงานและคลังสินค้าที่ SOP ยังอยู่ในแฟ้มที่ไม่มีใครอัปเดต",
      },
      {
        en: "Growing teams onboarding new staff every month.",
        th: "ทีมที่กำลังโต มีพนักงานใหม่เข้ามาทุกเดือน",
      },
      {
        en: "Owners tired of answers scattered across LINE groups.",
        th: "เจ้าของกิจการที่เบื่อคำตอบกระจัดกระจายอยู่ในกลุ่ม LINE",
      },
      {
        en: "Anyone paying for a separate wiki next to their ERP.",
        th: "ใครก็ตามที่จ่ายค่าวิกิแยกอีกตัวข้าง ๆ ERP",
      },
    ],
    faq: [
      {
        q: {
          en: "Is Docs a separate product?",
          th: "Docs เป็นโปรแกรมแยกหรือเปล่า",
        },
        a: {
          en: "No — it is a module inside Tonbab, on every plan. It uses the same members, roles and sign-in as the rest of the system.",
          th: "ไม่ใช่ — Docs เป็นโมดูลหนึ่งใน Tonbab มีในทุกแพ็กเกจ ใช้สมาชิก สิทธิ์ และการเข้าระบบชุดเดียวกับส่วนอื่น",
        },
      },
      {
        q: { en: "How many pages can I create?", th: "สร้างได้กี่หน้า" },
        a: {
          en: "Starter includes up to 500 pages and Standard 2,000; Business and Enterprise have unlimited pages. Public share links and databases are on every plan.",
          th: "Starter สร้างได้ถึง 500 หน้า Standard 2,000 หน้า ส่วน Business และ Enterprise ไม่จำกัดจำนวนหน้า ลิงก์แชร์สาธารณะและฐานข้อมูลใช้ได้ทุกแพ็กเกจ",
        },
      },
      {
        q: {
          en: "Can AI assistants read our docs?",
          th: "ให้ผู้ช่วย AI อ่านเอกสารของเราได้ไหม",
        },
        a: {
          en: "Yes, if you connect them. Through the Tonbab AI connector, Claude or ChatGPT can search and read pages — only the ones the connecting person can already see.",
          th: "ได้ ถ้าคุณเชื่อมต่อเอง ผ่านตัวเชื่อม AI ของ Tonbab ให้ Claude หรือ ChatGPT ค้นและอ่านหน้าได้ — เฉพาะหน้าที่คนที่เชื่อมต่อมีสิทธิ์เห็นอยู่แล้ว",
        },
      },
    ],
    related: ["operation", "people"],
  },
  {
    key: "accounting",
    name: {
      en: "Accounting — Thai books, built in",
      th: "บัญชี — ระบบบัญชีไทยในตัว",
    },
    tagline: {
      en: "Sales documents, VAT and withholding tax, the general ledger and financial statements — in the same system as your stock and purchases.",
      th: "เอกสารขาย ภาษีมูลค่าเพิ่มและภาษีหัก ณ ที่จ่าย บัญชีแยกประเภท และงบการเงิน — อยู่ในระบบเดียวกับสต็อกและการจัดซื้อ",
    },
    intro: {
      en: "Issue quotations, tax invoices and receipts, record bills and expenses, and let stock movements from Operation post to the ledger automatically. VAT and WHT reports come out in the forms Thai accountants already use. Accounting is included in every plan.",
      th: "ออกใบเสนอราคา ใบกำกับภาษี และใบเสร็จ บันทึกค่าใช้จ่ายและบิลซื้อ แล้วให้การเคลื่อนไหวสต็อกจาก Operation ลงบัญชีให้อัตโนมัติ รายงานภาษีซื้อ-ขายและภาษีหัก ณ ที่จ่าย ออกมาในรูปแบบที่นักบัญชีไทยคุ้นเคย โมดูลบัญชีรวมอยู่ในทุกแพ็กเกจ",
    },
    screenshotCaption: {
      en: "A tax invoice in Accounting — Thai layout, Sarabun typeface",
      th: "ใบกำกับภาษีในโมดูลบัญชี — รูปแบบไทย ฟอนต์สารบรรณ",
    },
    workflow: [
      {
        title: { en: "Quote and invoice", th: "เสนอราคาและออกใบแจ้งหนี้" },
        body: {
          en: "Quotation → invoice / tax invoice → billing note → receipt, each converted from the last. Credit and debit notes correct an issued invoice the proper way.",
          th: "ใบเสนอราคา → ใบแจ้งหนี้/ใบกำกับภาษี → ใบวางบิล → ใบเสร็จรับเงิน แปลงต่อกันทีละขั้น ส่วนใบลดหนี้และใบเพิ่มหนี้ใช้แก้ใบกำกับที่ออกไปแล้วอย่างถูกวิธี",
        },
      },
      {
        title: {
          en: "Record bills and expenses",
          th: "บันทึกบิลซื้อและค่าใช้จ่าย",
        },
        body: {
          en: "Supplier bills and expenses carry input VAT and withholding tax, and you issue the WHT certificate when you pay.",
          th: "บิลจากผู้ขายและค่าใช้จ่ายบันทึกภาษีซื้อและภาษีหัก ณ ที่จ่าย และออกหนังสือรับรองการหักภาษี ณ ที่จ่ายได้ตอนจ่ายเงิน",
        },
      },
      {
        title: { en: "Stock posts itself", th: "สต็อกลงบัญชีเอง" },
        body: {
          en: "Goods receipts, issues and deliveries from Operation post to the ledger at their real cost — no re-keying between the warehouse and the books.",
          th: "การรับของ เบิกของ และส่งของจาก Operation ลงบัญชีด้วยต้นทุนจริงให้เอง — ไม่ต้องคีย์ซ้ำระหว่างคลังสินค้ากับบัญชี",
        },
      },
      {
        title: { en: "Bank and assets", th: "ธนาคารและสินทรัพย์" },
        body: {
          en: "Track bank accounts and payments, and register fixed assets that depreciate on schedule.",
          th: "ติดตามบัญชีธนาคารและการรับ-จ่ายเงิน และลงทะเบียนสินทรัพย์ถาวรที่คิดค่าเสื่อมราคาตามรอบ",
        },
      },
      {
        title: { en: "Tax reports", th: "รายงานภาษี" },
        body: {
          en: "VAT reports and the ภ.พ.30 form, and the ภ.ง.ด.3 / ภ.ง.ด.53 upload file in the Revenue Department's e-Filing format. You upload it yourself; rows the RD would reject are listed first.",
          th: "รายงานภาษีซื้อ-ขายและแบบ ภ.พ.30 พร้อมไฟล์ ภ.ง.ด.3 / ภ.ง.ด.53 ตามรูปแบบ e-Filing ของกรมสรรพากร คุณอัปโหลดยื่นเอง และระบบแจ้งรายการที่กรมสรรพากรจะไม่รับให้แก้ก่อน",
        },
      },
      {
        title: { en: "Close the period", th: "ปิดงวดบัญชี" },
        body: {
          en: "Review the general ledger and trial balance, close the period so nothing changes behind you, and print the financial statements.",
          th: "ตรวจบัญชีแยกประเภทและงบทดลอง ปิดงวดเพื่อไม่ให้ใครแก้ย้อนหลัง แล้วพิมพ์งบการเงิน",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Quotation", th: "ใบเสนอราคา" },
        sub: { en: "to the customer", th: "ส่งลูกค้า" },
      },
      {
        label: { en: "Tax invoice", th: "ใบกำกับภาษี" },
        sub: { en: "output VAT", th: "ภาษีขาย" },
      },
      {
        label: { en: "Receipt", th: "ใบเสร็จ" },
        sub: { en: "money in, WHT", th: "รับเงิน หัก ณ ที่จ่าย" },
      },
      {
        label: { en: "Journal", th: "สมุดรายวัน" },
        sub: { en: "auto from documents", th: "ลงจากเอกสารอัตโนมัติ" },
      },
      {
        label: { en: "Ledger", th: "แยกประเภท" },
        sub: { en: "trial balance", th: "งบทดลอง" },
      },
      {
        label: { en: "Statements", th: "งบการเงิน" },
        sub: { en: "period close", th: "ปิดงวด" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Sales & purchases", th: "ขายและซื้อ" },
        features: [
          {
            title: { en: "Sales documents", th: "เอกสารฝั่งขาย" },
            body: {
              en: "Quotations, invoices / tax invoices, billing notes, receipts, credit and debit notes.",
              th: "ใบเสนอราคา ใบแจ้งหนี้/ใบกำกับภาษี ใบวางบิล ใบเสร็จรับเงิน ใบลดหนี้ และใบเพิ่มหนี้",
            },
          },
          {
            title: { en: "Bills & expenses", th: "บิลซื้อและค่าใช้จ่าย" },
            body: {
              en: "Supplier bills and expenses with input VAT and withholding tax.",
              th: "บิลจากผู้ขายและค่าใช้จ่าย พร้อมภาษีซื้อและภาษีหัก ณ ที่จ่าย",
            },
          },
          {
            ai: true,
            href: "/features/ai-receipt-scan",
            title: { en: "AI bill scan", th: "สแกนบิลซื้อด้วย AI" },
            body: {
              en: "Photograph or upload a supplier's tax invoice: AI fills the bill, checks the tax ID and totals, matches the vendor on file and allows input VAT only from a full tax invoice. A draft you review. 1 AI credit per document.",
              th: "ถ่ายรูปหรืออัปโหลดใบกำกับภาษีจากผู้ขาย AI กรอกบิลให้ ตรวจเลขผู้เสียภาษีและยอดรวม จับคู่ผู้ขายที่มีอยู่ และนับภาษีซื้อเฉพาะใบกำกับภาษีเต็มรูป เป็นฉบับร่างให้คุณตรวจ ใช้ 1 เครดิต AI ต่อใบ",
            },
          },
          {
            title: { en: "Thai print templates", th: "แบบฟอร์มพิมพ์แบบไทย" },
            body: {
              en: "Clean, familiar document layouts in the Sarabun typeface — the look Thai accountants and customers expect.",
              th: "หน้าเอกสารเรียบร้อยแบบที่คุ้นตา ใช้ฟอนต์สารบรรณ — หน้าตาที่นักบัญชีและลูกค้าไทยคาดหวัง",
            },
          },
        ],
      },
      {
        title: { en: "Thai tax", th: "ภาษีไทย" },
        features: [
          {
            title: {
              en: "VAT reports (ภ.พ.30)",
              th: "รายงานภาษีมูลค่าเพิ่ม (ภ.พ.30)",
            },
            body: {
              en: "Input and output VAT reports and the ภ.พ.30 form. Marking it filed posts the VAT settlement entry for you.",
              th: "รายงานภาษีซื้อ ภาษีขาย และแบบ ภ.พ.30 เมื่อกดว่ายื่นแล้ว ระบบลงรายการปิดภาษีซื้อ-ขายให้เอง",
            },
          },
          {
            title: {
              en: "Withholding tax (ภ.ง.ด.)",
              th: "ภาษีหัก ณ ที่จ่าย (ภ.ง.ด.)",
            },
            body: {
              en: "WHT certificates and ภ.ง.ด.3 / ภ.ง.ด.53 reports, with the e-Filing upload file.",
              th: "หนังสือรับรองการหักภาษี ณ ที่จ่าย และรายงาน ภ.ง.ด.3 / ภ.ง.ด.53 พร้อมไฟล์สำหรับยื่น e-Filing",
            },
          },
          {
            title: { en: "50 Tawi at scale", th: "50 ทวิ ทีละมาก ๆ" },
            body: {
              en: "Print, zip or email up to 100 certificates at once. A tracker shows which customers still owe you their 50 Tawi, with a reminder list.",
              th: "พิมพ์ ดาวน์โหลด ZIP หรืออีเมลหนังสือรับรองได้ครั้งละ 100 ใบ และติดตามว่าลูกค้ารายไหนยังไม่ส่ง 50 ทวิให้ พร้อมรายการทวงถาม",
            },
          },
          {
            title: {
              en: "Tax invoice checklist (ม.86/4)",
              th: "เช็กลิสต์ใบกำกับภาษี (ม.86/4)",
            },
            body: {
              en: "A live checklist of the items section 86/4 requires; a tax invoice missing one can't be issued. Tax-ID lookup while you type.",
              th: "เช็กลิสต์รายการที่ ม.86/4 กำหนดแบบสด ใบกำกับภาษีที่ขาดรายการใดจะออกไม่ได้ และค้นเลขผู้เสียภาษีได้ระหว่างพิมพ์",
            },
          },
        ],
      },
      {
        title: { en: "Books", th: "สมุดบัญชี" },
        features: [
          {
            title: { en: "Chart of accounts", th: "ผังบัญชี" },
            body: {
              en: "A Thai chart of accounts to start from, editable to fit your business.",
              th: "ผังบัญชีแบบไทยให้เริ่มต้น ปรับแก้ให้เข้ากับธุรกิจได้",
            },
          },
          {
            title: {
              en: "Journals & general ledger",
              th: "สมุดรายวันและบัญชีแยกประเภท",
            },
            body: {
              en: "Documents post journal entries automatically; manual journals when you need them.",
              th: "เอกสารลงสมุดรายวันให้อัตโนมัติ และบันทึกรายการเองได้เมื่อจำเป็น",
            },
          },
          {
            title: {
              en: "Trial balance & statements",
              th: "งบทดลองและงบการเงิน",
            },
            body: {
              en: "Trial balance, profit and loss, and balance sheet for any period.",
              th: "งบทดลอง งบกำไรขาดทุน และงบแสดงฐานะการเงิน เลือกงวดได้",
            },
          },
          {
            title: { en: "Period close", th: "ปิดงวด" },
            body: {
              en: "Lock a closed period so the numbers you reported stay the numbers on file.",
              th: "ล็อกงวดที่ปิดแล้ว ตัวเลขที่รายงานไปจึงตรงกับในระบบเสมอ",
            },
          },
        ],
      },
      {
        title: { en: "Money in and money owed", th: "เงินเข้าและยอดค้างรับ" },
        features: [
          {
            title: { en: "Action-first home", th: "หน้าแรกที่บอกว่าต้องทำอะไร" },
            body: {
              en: "Bank and cash cards, lines to reconcile, last month's tax returns with their due dates, and money owed and due.",
              th: "การ์ดเงินฝากและเงินสด รายการที่ต้องกระทบยอด แบบภาษีเดือนก่อนพร้อมวันครบกำหนด และยอดค้างรับค้างจ่าย",
            },
          },
          {
            title: {
              en: "Deposits and overpayments",
              th: "เงินมัดจำและรับเงินเกิน",
            },
            body: {
              en: "Customer deposits, receipt overpayments and unapplied credits, used against later invoices.",
              th: "เงินมัดจำลูกค้า รับเงินเกิน และเครดิตที่ยังไม่ได้ใช้ นำไปหักกับใบแจ้งหนี้ถัดไปได้",
            },
          },
          {
            title: {
              en: "Marketplace payouts and COD",
              th: "ยอดโอนจากมาร์เก็ตเพลสและ COD",
            },
            body: {
              en: "Marketplace settlements post to the ledger, and bank deposits match to payouts and COD remittances.",
              th: "ยอดชำระจากมาร์เก็ตเพลสลงบัญชีให้ และจับคู่เงินเข้าธนาคารกับยอดโอนและเงิน COD",
            },
          },
        ],
      },
      {
        title: { en: "For accounting offices", th: "สำหรับสำนักงานบัญชี" },
        features: [
          {
            title: {
              en: "2 free accountant seats",
              th: "ที่นั่งนักบัญชีฟรี 2 ที่",
            },
            body: {
              en: "Every plan can invite up to 2 outside accountants free. They see accounting and tax only, never payroll.",
              th: "ทุกแพ็กเกจเชิญนักบัญชีภายนอกเข้าใช้ฟรีได้ 2 คน เห็นเฉพาะงานบัญชีและภาษี ไม่เห็นเงินเดือน",
            },
          },
          {
            title: {
              en: "Office dashboard for all clients (coming soon)",
              th: "แดชบอร์ดสำนักงานบัญชีรวมทุกลูกค้า (เร็วๆ นี้)",
            },
            body: {
              en: "An accounting office links its client companies, assigns staff, and sees each client's status in one row. Every visit is recorded in the client's activity log.",
              th: "สำนักงานบัญชีเชื่อมบริษัทลูกค้า มอบหมายพนักงานดูแล และเห็นสถานะของลูกค้าแต่ละรายในแถวเดียว ทุกครั้งที่เข้าดูข้อมูลจะบันทึกในประวัติของบริษัทลูกค้า",
            },
          },
        ],
      },
      {
        title: { en: "Connected to operations", th: "เชื่อมกับงานปฏิบัติการ" },
        features: [
          {
            title: { en: "Stock posting", th: "ลงบัญชีสต็อก" },
            body: {
              en: "Receipts, issues and deliveries from Operation post at their real average cost.",
              th: "การรับ เบิก และส่งของจาก Operation ลงบัญชีด้วยต้นทุนเฉลี่ยจริง",
            },
          },
          {
            title: { en: "Bank", th: "ธนาคาร" },
            body: {
              en: "Bank accounts, money in and money out, and bank reconciliation that learns your matches. On every plan.",
              th: "บัญชีธนาคาร เงินเข้า-ออก และกระทบยอดธนาคารที่จำการจับคู่ของคุณได้ มีในทุกแพ็กเกจ",
            },
          },
          {
            title: { en: "Fixed assets", th: "สินทรัพย์ถาวร" },
            body: {
              en: "Asset register with scheduled depreciation.",
              th: "ทะเบียนสินทรัพย์พร้อมคิดค่าเสื่อมราคาตามรอบ",
            },
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Companies already running Operation that want stock and the books in one place.",
        th: "บริษัทที่ใช้ Operation อยู่แล้ว และอยากให้สต็อกกับบัญชีอยู่ที่เดียวกัน",
      },
      {
        en: "In-house accountants who re-key delivery notes and bills into another program.",
        th: "นักบัญชีในบริษัทที่ต้องคีย์ใบส่งของและบิลซ้ำลงอีกโปรแกรม",
      },
      {
        en: "Owners who want VAT and WHT numbers without waiting for month-end.",
        th: "เจ้าของกิจการที่อยากเห็นตัวเลข VAT และภาษีหัก ณ ที่จ่ายโดยไม่ต้องรอสิ้นเดือน",
      },
      {
        en: "Accounting offices that want to work inside their clients' books instead of chasing documents.",
        th: "สำนักงานบัญชีที่อยากทำงานในระบบของลูกค้าโดยตรง แทนการตามขอเอกสาร",
      },
    ],
    faq: [
      {
        q: {
          en: "Which plans include Accounting?",
          th: "แพ็กเกจไหนมีโมดูลบัญชี",
        },
        a: {
          en: "Every plan — Starter, Standard, Business and Enterprise, with unlimited users. VAT and WHT reports, 50 Tawi, bank reconciliation, the e-Filing files and 2 free accountant seats are on every plan too: staying legal is never an upgrade.",
          th: "ทุกแพ็กเกจ ทั้ง Starter, Standard, Business และ Enterprise และไม่จำกัดผู้ใช้ รายงาน VAT และภาษีหัก ณ ที่จ่าย 50 ทวิ กระทบยอดธนาคาร ไฟล์ยื่น e-Filing และที่นั่งนักบัญชีฟรี 2 ที่ ก็มีในทุกแพ็กเกจ ไม่ต้องอัปเกรดเพื่อทำให้ถูกกฎหมาย",
        },
      },
      {
        q: {
          en: "Do we have to leave our accounting software?",
          th: "ต้องเลิกใช้โปรแกรมบัญชีเดิมไหม",
        },
        a: {
          en: "No. Many teams keep their accountant's software, and Tonbab keeps handing it clean documents. Accounting is there for companies that want everything in one system.",
          th: "ไม่ต้อง หลายทีมยังใช้โปรแกรมของนักบัญชีต่อ และ Tonbab ก็ส่งเอกสารให้ได้เหมือนเดิม โมดูลบัญชีมีไว้สำหรับบริษัทที่อยากรวมทุกอย่างไว้ในระบบเดียว",
        },
      },
      {
        q: {
          en: "Is it connected to the Revenue Department?",
          th: "เชื่อมกับกรมสรรพากรหรือยัง",
        },
        a: {
          en: "Tonbab produces the files in the RD's e-Filing format (ภ.ง.ด.3 / ภ.ง.ด.53) and the ภ.พ.30 form; you or your accountant upload them on the RD website. Tonbab does not submit to the RD for you, and e-Tax Invoice is not supported yet.",
          th: "Tonbab จัดทำไฟล์ตามรูปแบบ e-Filing ของกรมสรรพากร (ภ.ง.ด.3 / ภ.ง.ด.53) และแบบ ภ.พ.30 ให้ คุณหรือนักบัญชีนำไปอัปโหลดที่เว็บไซต์กรมสรรพากร Tonbab ไม่ได้ยื่นแทน และยังไม่รองรับ e-Tax Invoice",
        },
      },
    ],
    related: ["operation", "workshop"],
  },
  {
    key: "compliance",
    name: {
      en: "Compliance & Audits: ISO 9001 and PDPA",
      th: "มาตรฐานและการตรวจประเมิน: ISO 9001 และ PDPA",
    },
    tagline: {
      en: "Get audit-ready from the records your team already keeps. Business and up, invite-only for now.",
      th: "พร้อมรับการตรวจจากบันทึกที่ทีมทำอยู่ทุกวัน สำหรับแพ็กเกจ Business ขึ้นไป ตอนนี้เปิดแบบเชิญ",
    },
    intro: {
      en: "Compliance & Audits holds the requirements, controlled documents, certificates and Statement of Applicability for ISO 9001 and PDPA. The evidence comes from the rest of Tonbab: training records, inspections, NCRs and approvals. It is its own module on the Business and Enterprise plans, opened one company at a time during early access.",
      th: "มาตรฐานและการตรวจประเมินเก็บข้อกำหนด เอกสารควบคุม ใบรับรอง และ Statement of Applicability ของ ISO 9001 และ PDPA ส่วนหลักฐานมาจากงานใน Tonbab ทั้งประวัติการอบรม ผลตรวจคุณภาพ ใบ NCR และการอนุมัติ เป็นโมดูลแยกสำหรับแพ็กเกจ Business และ Enterprise ช่วง early access เปิดให้ทีละบริษัท",
    },
    screenshotCaption: {
      en: "A standard in Compliance — clauses with Thai guidance and evidence status",
      th: "หน้ามาตรฐานในโมดูล — ข้อกำหนดพร้อมคำแนะนำภาษาไทยและสถานะหลักฐาน",
    },
    workflow: [
      {
        title: { en: "Add a standard", th: "เพิ่มมาตรฐาน" },
        body: {
          en: "Start ISO 9001 or the PDPA pack. Every clause comes with Thai guidance and examples of the evidence auditors ask for.",
          th: "เริ่มจาก ISO 9001 หรือชุด PDPA ทุกข้อกำหนดมีคำแนะนำภาษาไทยและตัวอย่างหลักฐานที่ผู้ตรวจมักขอ",
        },
      },
      {
        title: { en: "Decide what applies", th: "เลือกข้อที่นำมาใช้" },
        body: {
          en: "Mark each clause applicable or excluded with a reason. Tonbab AI can suggest statuses from your company data for you to confirm.",
          th: "ระบุว่าข้อไหนนำมาใช้หรือยกเว้นพร้อมเหตุผล Tonbab AI ช่วยเสนอสถานะจากข้อมูลบริษัทให้คุณยืนยันได้",
        },
      },
      {
        title: { en: "Control your documents", th: "ควบคุมเอกสาร" },
        body: {
          en: "Number manuals and procedures with your own pattern, send them for review and approval, and keep every revision on a Master List.",
          th: "รันเลขคู่มือและขั้นตอนการทำงานตามรูปแบบของคุณ ส่งทบทวนและอนุมัติ และเก็บทุกฉบับแก้ไขไว้ใน Master List",
        },
      },
      {
        title: { en: "Show the evidence", th: "แสดงหลักฐาน" },
        body: {
          en: "Training, inspection decisions and NCRs your team records every day are the records auditors ask for. Export the SoA and Master List to Excel.",
          th: "ประวัติการอบรม ผลตรวจคุณภาพ และใบ NCR ที่ทีมบันทึกทุกวัน คือบันทึกที่ผู้ตรวจขอ ส่งออก SoA และ Master List เป็น Excel ได้",
        },
      },
      {
        title: {
          en: "Keep the certificate current",
          th: "ดูแลใบรับรองให้ไม่หมดอายุ",
        },
        body: {
          en: "The certificate register counts down to expiry, so renewal never comes as a surprise.",
          th: "ทะเบียนใบรับรองนับถอยหลังถึงวันหมดอายุ การต่ออายุจึงไม่มาแบบกะทันหัน",
        },
      },
    ],
    diagram: [
      {
        label: { en: "Standard", th: "มาตรฐาน" },
        sub: { en: "ISO 9001 · PDPA", th: "ISO 9001 · PDPA" },
      },
      {
        label: { en: "SoA", th: "SoA" },
        sub: { en: "applies or excluded", th: "ใช้หรือยกเว้น" },
      },
      {
        label: { en: "Documents", th: "เอกสารควบคุม" },
        sub: { en: "review + approval", th: "ทบทวน + อนุมัติ" },
      },
      {
        label: { en: "Evidence", th: "หลักฐาน" },
        sub: { en: "from daily work", th: "จากงานประจำวัน" },
      },
      {
        label: { en: "Audit", th: "ตรวจประเมิน" },
        sub: { en: "certificate register", th: "ทะเบียนใบรับรอง" },
      },
    ],
    featureGroups: [
      {
        title: { en: "Standards", th: "มาตรฐาน" },
        features: [
          {
            title: {
              en: "Context and one integrated system",
              th: "บริบทองค์กรและระบบบริหารงานแบบบูรณาการ",
            },
            body: {
              en: "SWOT, issues and interested parties (4.1 and 4.2) shared by every standard, your own system name, and evidence that counts for every standard with the same clause. ISO 45001, 14001 and 27001 are coming soon.",
              th: "SWOT ประเด็น และผู้มีส่วนได้ส่วนเสีย (4.1 และ 4.2) ใช้ร่วมกันทุกมาตรฐาน ตั้งชื่อระบบของบริษัทเอง และหลักฐานที่นับได้ทุกมาตรฐานที่มีข้อเดียวกัน ISO 45001 14001 และ 27001 จะมาเร็ว ๆ นี้",
            },
          },
          {
            title: { en: "ISO 9001 in Thai", th: "ISO 9001 ภาษาไทย" },
            body: {
              en: "Every ISO 9001:2015 requirement with a Thai explanation and evidence examples.",
              th: "ข้อกำหนด ISO 9001:2015 ครบทุกข้อ พร้อมคำอธิบายภาษาไทยและตัวอย่างหลักฐาน",
            },
            href: "/features/compliance-audits",
          },
          {
            title: { en: "PDPA pack", th: "ชุด PDPA" },
            body: {
              en: "Guidance and evidence for Thailand's Personal Data Protection Act, with links to the places in Tonbab that hold the records.",
              th: "คำแนะนำและหลักฐานตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พร้อมลิงก์ไปยังจุดใน Tonbab ที่เก็บบันทึกนั้น",
            },
          },
          {
            title: {
              en: "Statement of Applicability",
              th: "Statement of Applicability",
            },
            body: {
              en: "Applicable or excluded per clause with a reason, AI suggestions to confirm, and Excel export.",
              th: "ระบุใช้หรือยกเว้นรายข้อพร้อมเหตุผล AI เสนอสถานะให้ยืนยัน และส่งออก Excel ได้",
            },
            ai: true,
          },
        ],
      },
      {
        title: { en: "Documents & certificates", th: "เอกสารและใบรับรอง" },
        features: [
          {
            title: { en: "Controlled documents", th: "เอกสารควบคุม" },
            body: {
              en: "Your own numbering (QM-01, QP-PU-01), document change requests with approval, every revision kept, Master List export and Excel import.",
              th: "รันเลขตามรูปแบบของคุณ (QM-01, QP-PU-01) ใบขอแก้ไขเอกสารพร้อมการอนุมัติ เก็บทุกฉบับแก้ไข ส่งออก Master List และนำเข้าจาก Excel ได้",
            },
          },
          {
            title: { en: "Certificates & licences", th: "ใบรับรองและใบอนุญาต" },
            body: {
              en: "Each ISO certificate's body, scope and expiry with a countdown, plus TIS, Thai FDA, Halal, Green Industry and Thailand Trust Mark licences with a person responsible and expiry reminders.",
              th: "หน่วยรับรอง ขอบเขต และวันหมดอายุของใบรับรอง ISO พร้อมนับถอยหลัง และใบอนุญาต มอก. อย. ฮาลาล อุตสาหกรรมสีเขียว และ Thailand Trust Mark พร้อมผู้รับผิดชอบและการเตือนก่อนหมดอายุ",
            },
          },
          {
            title: { en: "Outside PDFs", th: "เอกสารภายนอกเป็น PDF" },
            body: {
              en: "Upload a customer spec, a law or a procedure from your old system as a controlled document. Prints carry the controlled header and an EXTERNAL watermark.",
              th: "อัปโหลดสเปกลูกค้า กฎหมาย หรือขั้นตอนจากระบบเดิมเป็นเอกสารควบคุม พิมพ์พร้อมหัวกระดาษควบคุมและลายน้ำ EXTERNAL",
            },
          },
        ],
      },
      {
        title: { en: "Evidence and partners", th: "หลักฐานและที่ปรึกษา" },
        features: [
          {
            title: { en: "Evidence from real work", th: "หลักฐานจากงานจริง" },
            body: {
              en: "Training records, inspection lots and NCRs are the records for clauses 7.2, 8.6, 8.7 and 10.2.",
              th: "ประวัติการอบรม ล็อตตรวจ และใบ NCR คือบันทึกสำหรับข้อ 7.2, 8.6, 8.7 และ 10.2",
            },
            href: "/features/quality-ncr",
          },
          {
            title: {
              en: "Your ISO consultant inside",
              th: "ที่ปรึกษา ISO เข้ามาช่วยในระบบ",
            },
            body: {
              en: "Connect your ISO consultant firm with its own role. They never see money, HR or payroll, and get a dashboard of all their client companies with open and overdue CARs.",
              th: "เชื่อมบริษัทที่ปรึกษา ISO ด้วยบทบาทเฉพาะ ไม่เห็นตัวเลขเงิน งานบุคคล หรือเงินเดือน และมีหน้ารวมบริษัทลูกค้าทั้งหมดพร้อมจำนวน CAR ที่เปิดอยู่และเลยกำหนด",
            },
            href: "/docs/getting-started/outside-service-providers",
          },
        ],
      },
    ],
    whoFor: [
      {
        en: "Factories getting ISO 9001 certified for the first time, or keeping it.",
        th: "โรงงานที่กำลังขอ ISO 9001 ครั้งแรก หรือต้องรักษาใบรับรองไว้",
      },
      {
        en: "Suppliers whose customers ask for ISO or PDPA evidence.",
        th: "ซัพพลายเออร์ที่ลูกค้าขอหลักฐาน ISO หรือ PDPA",
      },
      {
        en: "Quality managers tired of chasing files before audit day.",
        th: "ผู้จัดการคุณภาพที่เบื่อการไล่รวมไฟล์ก่อนวันตรวจ",
      },
    ],
    faq: [
      {
        q: {
          en: "Which plans include Compliance & Audits?",
          th: "แพ็กเกจไหนมีโมดูลนี้",
        },
        a: {
          en: "Business and Enterprise. It is in invite-only early access: we switch it on one company at a time. The PDPA pack is included from Business; pricing for each further standard will be announced before general release.",
          th: "Business และ Enterprise ตอนนี้เป็น early access แบบเชิญ เปิดให้ทีละบริษัท ชุด PDPA รวมในแพ็กเกจ Business ขึ้นไป ส่วนราคามาตรฐานอื่นจะแจ้งก่อนเปิดใช้งานทั่วไปครับ",
        },
      },
      {
        q: {
          en: "Does Tonbab issue ISO certificates?",
          th: "Tonbab ออกใบรับรอง ISO ให้ไหม",
        },
        a: {
          en: "No. Certificates come from a certification body. Tonbab keeps your requirements, documents and evidence ready for the audit.",
          th: "ไม่ครับ ใบรับรองออกโดยหน่วยรับรอง Tonbab ช่วยให้ข้อกำหนด เอกสาร และหลักฐานพร้อมสำหรับการตรวจ",
        },
      },
      {
        q: {
          en: "How do I get access?",
          th: "ขอใช้งานได้อย่างไร",
        },
        a: {
          en: "Email sales@codustry.com with your company name, your standards and your next audit date, or use the request button on the feature page.",
          th: "อีเมลมาที่ sales@codustry.com บอกชื่อบริษัท มาตรฐานที่ใช้ และกำหนดตรวจครั้งถัดไป หรือกดปุ่มขอสิทธิ์ในหน้าฟีเจอร์ครับ",
        },
      },
    ],
    related: ["workshop", "operation", "people"],
  },
];

export function getModule(key: string): ModuleContent | undefined {
  return modulesContent.find((mc) => mc.key === key);
}
