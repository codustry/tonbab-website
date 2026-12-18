/**
 * Industry pages (/industries, /industries/[slug]). Copy is adapted from the
 * five industry brochures (Thai + English, fact-checked against the shipped
 * product, December 2026). "Built for" statements, not customer claims.
 * Screens are the demo company "Thongdee Homeware"; photos are generated
 * illustrations of Thai SMB settings, not real customers.
 */
import type { Bi } from "./compare-data";
import type { ShotKey } from "./screenshots";
import type { BrandKey } from "$lib/components/www/BrandIcon.svelte";

export type IndustrySlug =
  | "manufacturing"
  | "importers"
  | "construction"
  | "contractors"
  | "beauty-food";
export interface Hl {
  th: { pre: string; hl: string };
  en: { pre: string; hl: string };
}
export interface Industry {
  slug: IndustrySlug;
  name: Bi;
  line: Bi;
  forWho: Bi;
  eyebrow: Bi;
  h1: Hl;
  lead: Bi;
  facts: { num: Bi; lbl: Bi }[];
  photos: { src: string; alt: Bi }[];
  shots: ShotKey[];
  h2: Hl;
  pains: { q: Bi; title: Bi; body: Bi; result: Bi }[];
  flow: Bi[];
  channels: BrandKey[];
  ai: {
    eyebrow: Bi;
    h1: Hl;
    lead: Bi;
    scenario: { title: Bi; body: Bi }[];
    uses: { title: Bi; body: Bi; where: Bi }[];
  };
  modules: { title: Bi; items: Bi[] }[];
  related: { title: Bi; body: Bi }[];
  ctaH1: Hl;
  ctaLead: Bi;
  steps: { title: Bi; body: Bi }[];
}

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: {
      th: "โรงงานผลิตตามสั่ง",
      en: "Make-to-order factories",
    },
    line: {
      th: "ใบสั่งผลิต ต้นทุนต่อชิ้น ผู้รับจ้างช่วง",
      en: "Work orders, cost per piece, subcontracting",
    },
    forWho: {
      th: "สำหรับโรงงานผลิตตามสั่ง ชิ้นส่วนโลหะ พลาสติก บรรจุภัณฑ์ งานพิมพ์ และเฟอร์นิเจอร์",
      en: "For make-to-order factories: metal, plastic, packaging, print and furniture",
    },
    eyebrow: {
      th: "โรงงานรับจ้างผลิตและชิ้นส่วน",
      en: "Contract and parts manufacturers",
    },
    h1: {
      th: {
        pre: "ทุกใบสั่งผลิต ทุกบาทต้นทุน",
        hl: "เห็นในระบบเดียว",
      },
      en: {
        pre: "Every work order, every baht of cost,",
        hl: "in one system",
      },
    },
    lead: {
      th: "สูตรการผลิต ใบสั่งผลิต วัตถุดิบ ผู้รับจ้างช่วง ล็อต และการตรวจรับ ต่อกันเป็นสาย ต้นทุนการผลิตไหลเข้าสินค้าและงาน แล้ววางบิลได้ในวันที่ส่งของ",
      en: "Bills of materials, work orders, raw materials, subcontractors, lots and goods-in checks link up in one chain. Production cost flows into the product and the job, and you can bill on the day you deliver.",
    },
    facts: [
      {
        num: {
          th: "1",
          en: "1",
        },
        lbl: {
          th: "สายเอกสาร จากใบสั่งซื้อลูกค้า ถึงใบสั่งผลิต ใบส่งของ ใบกำกับภาษี และใบเสร็จ",
          en: "chain from the customer’s PO to work order, delivery, tax invoice and receipt",
        },
      },
      {
        num: {
          th: "ต้นทุนต่อชิ้น",
          en: "Cost per piece",
        },
        lbl: {
          th: "จากวัตถุดิบที่ใช้ ผลผลิต และของเสีย ไม่ใช่จากการเดา",
          en: "from materials used, output and scrap, not from a guess",
        },
      },
      {
        num: {
          th: "1 รูป",
          en: "1 photo",
        },
        lbl: {
          th: "พอให้ Tonbab AI นับชิ้นส่วนบนชั้น คนตรวจก่อนบันทึก",
          en: "is enough for Tonbab AI to count parts on a shelf; a person checks first",
        },
      },
    ],
    photos: [
      {
        src: "/industries/manufacturing-1.webp",
        alt: {
          th: "พนักงานโรงงานเล็กถือแท็บเล็ตตรวจชิ้นส่วนข้างชั้นวางและโต๊ะแพ็ก",
          en: "A worker in a small factory checks parts on a tablet beside shelving and a packing table",
        },
      },
      {
        src: "/industries/manufacturing-2.webp",
        alt: {
          th: "หัวหน้างานในโรงงานผลิตตามสั่ง ดูแท็บเล็ตข้างไลน์ชิ้นส่วนในลังพลาสติก",
          en: "A supervisor in a make-to-order workshop reviews a tablet beside crates of parts",
        },
      },
    ],
    shots: ["stock", "purchase"],
    h2: {
      th: {
        pre: "รู้ว่างานถึงไหน",
        hl: "และแต่ละชิ้นต้นทุนเท่าไรจริง",
      },
      en: {
        pre: "Know where every job stands",
        hl: "and what each piece really costs",
      },
    },
    pains: [
      {
        q: {
          th: "ใบสั่งผลิตเป็นกระดาษ ไม่รู้ว่างานถึงไหน",
          en: "Work orders are on paper. Nobody knows how far a job has got.",
        },
        title: {
          th: "สูตรการผลิตและใบสั่งผลิต",
          en: "Bills of materials and work orders",
        },
        body: {
          th: "เปิดใบสั่งผลิตจากสูตร (BOM) ติดตามสถานะทีละใบ สถานีผลิตบนแท็บเล็ตให้หัวหน้าไลน์บันทึกงาน",
          en: "Open work orders from the BOM and track each one. A production station on a tablet lets the line lead record the work.",
        },
        result: {
          th: "เห็นสถานะงานทุกใบ ไม่ต้องเดินถาม",
          en: "See every job’s status without walking the floor.",
        },
      },
      {
        q: {
          th: "วัตถุดิบหมดกลางงาน หรือซื้อเกินจนล้นคลัง",
          en: "Materials run out mid-job, or we overbuy until the store overflows.",
        },
        title: {
          th: "เช็กวัตถุดิบก่อนผลิต",
          en: "Material check before production",
        },
        body: {
          th: "ใบสั่งผลิตเช็กวัตถุดิบตามสูตร แสดงส่วนที่ขาด และร่างใบขอซื้อให้ รองรับหลายคลัง ล็อต และต้นทุน FIFO",
          en: "The work order checks materials against the BOM, shows what is short and drafts purchase requests. Many warehouses, lots, FIFO cost.",
        },
        result: {
          th: "ไม่ขาดวัตถุดิบกลางงาน และไม่ซื้อเกิน",
          en: "No running dry mid-job, and no overbuying.",
        },
      },
      {
        q: {
          th: "ของเสียเท่าไรไม่เคยรู้ ต้นทุนต่อชิ้นใช้วิธีเดา",
          en: "We never know the scrap, so cost per piece is a guess.",
        },
        title: {
          th: "ผลผลิต ของเสีย และต้นทุนการผลิต",
          en: "Output, scrap and production cost",
        },
        body: {
          th: "บันทึกผลผลิตและของเสียต่อใบสั่งผลิต ต้นทุนวัตถุดิบและการผลิตไหลเข้าต้นทุนสินค้าและงานของลูกค้า",
          en: "Record output and scrap per work order. Material and production cost flow into the product and the customer’s job.",
        },
        result: {
          th: "รู้ต้นทุนต่อชิ้นจริง เสนอราคาครั้งหน้าได้แม่นขึ้น",
          en: "Real cost per piece, so the next quote is sharper.",
        },
      },
      {
        q: {
          th: "ส่งงานไปชุบหรือพ่นสีที่โรงช่วง แล้วตามของยาก",
          en: "Parts go out for plating or painting and we lose track of them.",
        },
        title: {
          th: "งานจ้างผลิตภายนอก",
          en: "Subcontract processing",
        },
        body: {
          th: "ออกใบสั่งจ้างให้ผู้รับจ้างช่วง ของที่อยู่โรงช่วงนับเป็นคลังภายนอกของเรา รับกลับพร้อมตรวจรับ",
          en: "Issue a subcontract PO. Parts at the subcontractor count as your external warehouse, and come back through a goods-in check.",
        },
        result: {
          th: "รู้ว่าของอยู่ที่ไหน กี่ชิ้น",
          en: "Know where the parts are, and how many.",
        },
      },
      {
        q: {
          th: "วัตถุดิบไม่ผ่านปนเข้าคลังดี ตามไม่ได้ว่ามาจากล็อตไหน",
          en: "Rejected material ends up mixed with good stock, and we can’t tell which lot it was.",
        },
        title: {
          th: "ตรวจรับ และล็อตกักกัน",
          en: "Goods-in check and quarantine lots",
        },
        body: {
          th: "การรับสินค้าบันทึกจำนวนรับและไม่ผ่าน ของไม่ผ่านแยกเป็นล็อตกักกัน ทุกล็อตตามย้อนถึงเอกสารรับเข้า",
          en: "Goods-in records accepted and rejected quantities; rejects go into a quarantine lot. Every lot traces back to its receipt.",
        },
        result: {
          th: "ของเสียไม่ปนของดี และตามล็อตย้อนกลับได้",
          en: "Rejects never mix with good stock, and lots trace back.",
        },
      },
    ],
    flow: [
      {
        th: "ใบสั่งซื้อลูกค้า",
        en: "Customer PO",
      },
      {
        th: "ใบสั่งผลิตจากสูตร",
        en: "Work order from the BOM",
      },
      {
        th: "เช็กวัตถุดิบ",
        en: "Material check",
      },
      {
        th: "เบิกตามสูตร",
        en: "Issue by the BOM",
      },
      {
        th: "ผลผลิต · ของเสีย",
        en: "Output · scrap",
      },
      {
        th: "ต้นทุนเข้าสินค้า",
        en: "Cost into the product",
      },
    ],
    channels: [],
    ai: {
      eyebrow: {
        th: "Tonbab AI ในโรงงาน",
        en: "Tonbab AI in the factory",
      },
      h1: {
        th: {
          pre: "ผู้ขายตอบเรื่องวันส่งวัตถุดิบ",
          hl: "Tonbab AI อ่านลงใบสั่งซื้อให้",
        },
        en: {
          pre: "A supplier replies about delivery dates?",
          hl: "Tonbab AI reads it into the PO",
        },
      },
      lead: {
        th: "วัตถุดิบมาช้าวันเดียว ไลน์ผลิตก็หยุด ให้ AI อ่านและกรอกในหน้าจอที่ใช้อยู่แล้ว แล้วคนตรวจและกดยืนยันเองทุกครั้ง",
        en: "One late delivery stops the line. The AI reads and fills inside the screens you already use, and a person checks and confirms every time.",
      },
      scenario: [
        {
          title: {
            th: "ผู้ขายตอบกลับ",
            en: "The supplier replies",
          },
          body: {
            th: "ยืนยันวันส่ง เลื่อนวันส่ง หรือแจ้งราคาใหม่",
            en: "Confirms, moves the date or changes the price",
          },
        },
        {
          title: {
            th: "Tonbab AI อ่านให้",
            en: "Tonbab AI reads it",
          },
          body: {
            th: "วันส่งและราคาใหม่ ลงใบสั่งซื้อที่ตรงกัน",
            en: "The new date and price go onto the matching PO",
          },
        },
        {
          title: {
            th: "จัดซื้อตรวจและยืนยัน",
            en: "Purchasing checks and confirms",
          },
          body: {
            th: "เห็นก่อนว่าใบสั่งผลิตใบไหนจะได้รับผลกระทบ",
            en: "Then sees which work orders it affects",
          },
        },
      ],
      uses: [
        {
          title: {
            th: "อ่านใบสั่งซื้อจากลูกค้า",
            en: "Read customer POs",
          },
          body: {
            th: "ลูกค้าส่ง PO เป็น PDF AI อ่านรายการและจำนวนลงเอกสารขายให้",
            en: "A customer sends a PO as a PDF; the AI reads the lines and quantities into a sales document.",
          },
          where: {
            th: "งานขาย",
            en: "Sales",
          },
        },
        {
          title: {
            th: "นับชิ้นส่วนจากรูปถ่าย",
            en: "Count parts from a photo",
          },
          body: {
            th: "ถ่ายรูปชั้นหรือกล่องชิ้นส่วน Tonbab AI นับให้ พนักงานตรวจก่อนบันทึกยอด",
            en: "Photograph a shelf or bin; Tonbab AI counts, and staff check before the count is saved.",
          },
          where: {
            th: "คลังสินค้า",
            en: "Stock",
          },
        },
        {
          title: {
            th: "ประเมินราคาในใบขอซื้อ",
            en: "Estimate a purchase request",
          },
          body: {
            th: "ก่อนซื้อวัตถุดิบ ได้ราคาประมาณการให้ผู้อนุมัติดู",
            en: "Before buying material, an estimated cost for the approver to see.",
          },
          where: {
            th: "จัดซื้อ",
            en: "Purchasing",
          },
        },
        {
          title: {
            th: "อ่านเอกสารรับคืน",
            en: "Read return documents",
          },
          body: {
            th: "ลูกค้าตีกลับชิ้นงาน AI อ่านเอกสารรับคืนลงระบบให้",
            en: "A customer sends parts back; the AI reads the return note into the system.",
          },
          where: {
            th: "คลังสินค้า",
            en: "Stock",
          },
        },
        {
          title: {
            th: "บิล ใบเสร็จ และ 50 ทวิ",
            en: "Bills, receipts and 50 Tawi",
          },
          body: {
            th: "ถ่ายรูปบิลแล้วกรอกค่าใช้จ่ายพร้อมแนะนำหมวดบัญชี และอ่านใบ 50 ทวิให้",
            en: "Photograph bills to fill expenses with a suggested account; 50 Tawi certificates are read too.",
          },
          where: {
            th: "บัญชี",
            en: "Accounting",
          },
        },
        {
          title: {
            th: "ถาม Tonbab",
            en: "Ask Tonbab",
          },
          body: {
            th: "ถามใบสั่งผลิตที่ค้าง หรือวัตถุดิบที่ขาด เป็นภาษาพูด ภายใต้สิทธิ์ของแต่ละคน",
            en: "Ask which work orders are open or which materials are short, in plain words, within each person’s permissions.",
          },
          where: {
            th: "ทุกหน้า",
            en: "Everywhere",
          },
        },
      ],
    },
    modules: [
      {
        title: {
          th: "ขายและวางบิล",
          en: "Selling and billing",
        },
        items: [
          {
            th: "ใบเสนอราคา → ใบส่งของ → ใบกำกับภาษี → ใบเสร็จ",
            en: "Quotation → delivery note → tax invoice → receipt",
          },
          {
            th: "ส่งของบางส่วนได้",
            en: "Partial deliveries",
          },
        ],
      },
      {
        title: {
          th: "งาน / ออเดอร์",
          en: "Jobs",
        },
        items: [
          {
            th: "งานต่อคำสั่งลูกค้า งบเทียบต้นทุนจริง",
            en: "A job per customer order, budget against real cost",
          },
        ],
      },
      {
        title: {
          th: "จัดซื้อ",
          en: "Purchasing",
        },
        items: [
          {
            th: "ใบขอซื้อ → ใบสั่งซื้อ → รับสินค้า เทียบราคาผู้ขาย",
            en: "Request → PO → goods in, compare suppliers",
          },
          {
            th: "ต้นทุนนำเข้าปันส่วนเข้าวัตถุดิบ",
            en: "Imported material cost spread in",
          },
        ],
      },
      {
        title: {
          th: "คีออสก์",
          en: "Kiosks",
        },
        items: [
          {
            th: "สถานีผลิต สถานีแพ็ก นับสต็อก",
            en: "Production station, pack station, stock count",
          },
          {
            th: "หลายคนใช้เครื่องเดียว เข้าด้วย PIN",
            en: "Many people on one device, PIN sign-in",
          },
        ],
      },
      {
        title: {
          th: "เครื่องจักร",
          en: "Machines",
        },
        items: [
          {
            th: "ทะเบียนสินทรัพย์ ค่าเสื่อม ผู้ถือครอง",
            en: "Asset register, depreciation, who holds what",
          },
          {
            th: "ใบงานซ่อม และแผนบำรุงรักษา",
            en: "Repair jobs and maintenance plans",
          },
        ],
      },
      {
        title: {
          th: "คลังสินค้า",
          en: "Stock",
        },
        items: [
          {
            th: "ล็อตและซีเรียล โอนย้าย",
            en: "Lots and serial numbers, transfers",
          },
          {
            th: "ซื้อเป็นลัง เบิกเป็นชิ้น",
            en: "Buy by the box, use by the piece",
          },
        ],
      },
      {
        title: {
          th: "บัญชีและภาษี",
          en: "Accounting and tax",
        },
        items: [
          {
            th: "VAT ภ.พ.30 หัก ณ ที่จ่าย 50 ทวิ",
            en: "VAT, PP.30, withholding tax, 50 Tawi",
          },
          {
            th: "ลูกหนี้ เจ้าหนี้ งบการเงิน",
            en: "Receivables, payables, statements",
          },
        ],
      },
      {
        title: {
          th: "บุคลากร",
          en: "People",
        },
        items: [
          {
            th: "เครื่องสแกนเวลา OT เงินเดือน ประกันสังคม",
            en: "Time scanners, OT, payroll, social security",
          },
          {
            th: "เงินเดือนแยกศูนย์ต้นทุน",
            en: "Payroll by cost centre",
          },
        ],
      },
    ],
    related: [
      {
        title: {
          th: "โรงพิมพ์และบรรจุภัณฑ์",
          en: "Print and packaging plants",
        },
        body: {
          th: "ใบสั่งผลิตต่องานลูกค้า เบิกกระดาษและหมึกตามสูตร บันทึกของเสีย",
          en: "Work orders per customer job, paper and ink by the BOM, scrap recorded.",
        },
      },
      {
        title: {
          th: "โรงงานเฟอร์นิเจอร์และงานไม้",
          en: "Furniture and woodwork",
        },
        body: {
          th: "สูตรการผลิตต่อรุ่น ล็อตไม้ และต้นทุนต่อชิ้น",
          en: "Bills of materials for each model, lots of timber, cost per piece.",
        },
      },
      {
        title: {
          th: "ผู้รับจ้างช่วง ชุบ พ่นสี ประกอบ",
          en: "Subcontract processors",
        },
        body: {
          th: "ของลูกค้าแยกเป็นคลังของลูกค้า ตรวจรับงาน และวางบิล",
          en: "Customer parts in a customer warehouse, work acceptance and billing.",
        },
      },
    ],
    ctaH1: {
      th: {
        pre: "ส่งของวันไหน",
        hl: "วางบิลได้วันนั้น",
      },
      en: {
        pre: "Deliver today,",
        hl: "bill today",
      },
    },
    ctaLead: {
      th: "ใบส่งของ ใบกำกับภาษี และใบเสร็จ อ้างอิงต่อกัน สต็อกและเงินเดือนลงบัญชีให้อัตโนมัติ",
      en: "Delivery note, tax invoice and receipt reference each other, and stock and payroll post to the books by themselves.",
    },
    steps: [
      {
        title: {
          th: "สมัครที่ app.tonbab.com",
          en: "Sign up at app.tonbab.com",
        },
        body: {
          th: "ด้วยอีเมล Google หรือ Microsoft มีตัวช่วยตั้งค่าบริษัท",
          en: "With email, Google or Microsoft; a guide sets up your company",
        },
      },
      {
        title: {
          th: "นำข้อมูลเข้า",
          en: "Bring your data in",
        },
        body: {
          th: "สินค้า สูตรการผลิต ผู้ขาย และยอดยกมา จากไฟล์ Excel",
          en: "Products, BOMs, suppliers and opening stock from Excel",
        },
      },
      {
        title: {
          th: "ชวนทีมเข้าใช้งาน",
          en: "Invite the team",
        },
        body: {
          th: "กำหนดบทบาทให้สำนักงาน และ PIN ให้สถานีในไลน์ผลิต",
          en: "Roles for the office; PIN sign-in for stations on the floor",
        },
      },
    ],
  },
  {
    slug: "importers",
    name: {
      th: "ผู้นำเข้าและผู้ค้าส่ง",
      en: "Importers & distributors",
    },
    line: {
      th: "ต้นทุนนำเข้า สต็อกหลายคลัง หลายช่องทาง",
      en: "Landed cost, many warehouses, many channels",
    },
    forWho: {
      th: "สำหรับผู้นำเข้า ตัวแทนจำหน่าย และผู้ค้าส่งหลายช่องทาง",
      en: "For importers, distributors and multi-channel wholesalers",
    },
    eyebrow: {
      th: "ผู้นำเข้าและผู้จัดจำหน่าย",
      en: "Importers and distributors",
    },
    h1: {
      th: {
        pre: "ของมาจากต่างประเทศ อยู่หลายคลัง",
        hl: "ต้นทุนต้องไม่เดา",
      },
      en: {
        pre: "Goods from abroad, stock in many places,",
        hl: "costs you never guess",
      },
    },
    lead: {
      th: "ติดตามชิปเมนต์ ปันส่วนค่าระวาง อากร และค่าใช้จ่ายนำเข้า เข้าต้นทุนสินค้า เห็นสต็อกทุกคลังและของฝากขาย แล้วส่งของถูก ครบ ตามเอกสาร",
      en: "Track each shipment, spread freight, duty and import charges into product cost, see stock in every warehouse and on consignment, then deliver right and complete against the paperwork.",
    },
    facts: [
      {
        num: {
          th: "ต้นทุนจริง",
          en: "Real cost",
        },
        lbl: {
          th: "ค่าระวาง อากร และค่าใช้จ่ายนำเข้า ปันส่วนเข้าต้นทุนสินค้าแต่ละตัว",
          en: "freight, duty and import charges spread into each product’s cost",
        },
      },
      {
        num: {
          th: "1",
          en: "1",
        },
        lbl: {
          th: "หน้าจอเห็นสต็อกทุกคลัง ทุกสาขา และของฝากขาย",
          en: "screen for stock in every warehouse, branch and on consignment",
        },
      },
      {
        num: {
          th: "HS code",
          en: "HS code",
        },
        lbl: {
          th: "Tonbab AI แนะนำพิกัดศุลกากร ให้ฝ่ายนำเข้าตรวจ",
          en: "Tonbab AI suggests the customs code; your import team checks it",
        },
      },
    ],
    photos: [
      {
        src: "/industries/importers-1.webp",
        alt: {
          th: "พนักงานคลังสองคนสแกนลังสินค้านำเข้าที่วางบนพาเลท",
          en: "Two warehouse staff scan imported cartons stacked on pallets",
        },
      },
      {
        src: "/industries/importers-2.webp",
        alt: {
          th: "คนงานตรวจนับสินค้าด้วยแท็บเล็ตหน้าตู้คอนเทนเนอร์ที่เปิดอยู่",
          en: "A worker counts goods on a tablet at an open shipping container",
        },
      },
    ],
    shots: ["stock", "purchase"],
    h2: {
      th: {
        pre: "ตั้งราคาจากต้นทุนที่ถึงคลังจริง",
        hl: "ไม่ใช่จากสเปรดชีตเก่า",
      },
      en: {
        pre: "Price from the real landed cost,",
        hl: "not last year’s spreadsheet",
      },
    },
    pains: [
      {
        q: {
          th: "ค่าระวาง อากร อัตราแลกเปลี่ยน คิดไม่ตรง ตั้งราคาขายพลาด",
          en: "Freight, duty and exchange rates never add up, so we price from the wrong cost.",
        },
        title: {
          th: "ชิปเมนต์นำเข้าและต้นทุนนำเข้า",
          en: "Import shipments and landed cost",
        },
        body: {
          th: "เปิดชิปเมนต์จากใบสั่งซื้อ ใส่ผู้ขนส่งและเอกสารนำเข้า ปันส่วนค่าระวาง อากร และค่าใช้จ่ายเข้าต้นทุนสินค้า รองรับสกุลเงินและอัตราแลกเปลี่ยน",
          en: "Open a shipment from the PO with its carrier and import documents. Freight, duty and charges are spread into product cost, in any currency and rate.",
        },
        result: {
          th: "ตั้งราคาจากต้นทุนจริง ไม่ใช่ต้นทุนเก่า",
          en: "Price from the real cost, not an old one.",
        },
      },
      {
        q: {
          th: "สต็อกกระจายหลายคลัง สาขา และของฝากขาย ไม่รู้ว่าอะไรอยู่ที่ไหน",
          en: "Stock is spread over warehouses, branches and consignment shops. Nobody knows what is where.",
        },
        title: {
          th: "หลายคลัง โอนย้าย และฝากขาย",
          en: "Warehouses, transfers, consignment",
        },
        body: {
          th: "ทุกคลังในหน้าเดียว โอนย้ายมีเอกสาร ของฝากขายยังเป็นสต็อกของเราจนร้านขายได้ รองรับล็อตและซีเรียล",
          en: "Every warehouse on one page, transfers with documents, and consignment stock stays yours until the shop sells it. Lots and serial numbers.",
        },
        result: {
          th: "รู้ว่าของทุกชิ้นอยู่ที่ไหน",
          en: "Know where every piece is.",
        },
      },
      {
        q: {
          th: "ลูกค้าแต่ละเจ้าใช้รหัสสินค้าของตัวเอง เอกสารไม่ตรงกัน",
          en: "Every customer uses their own item codes, and the paperwork never matches.",
        },
        title: {
          th: "รหัสสินค้าตามลูกค้า",
          en: "Customer item codes",
        },
        body: {
          th: "ผูกรหัสสินค้าของลูกค้าแต่ละรายกับสินค้าของเรา ใบสั่งซื้อของลูกค้ากับเอกสารของเราจึงตรงกัน",
          en: "Map each customer’s codes to your products, so their orders and your documents speak the same language.",
        },
        result: {
          th: "ใบส่งของตรงกับที่ลูกค้าสั่ง ลดงานแก้เอกสาร",
          en: "Deliveries match what the customer ordered.",
        },
      },
      {
        q: {
          th: "ร้านค้าย่อยเชื่อแล้วค้างจ่าย เราส่งของไปเพิ่มโดยไม่รู้ตัว",
          en: "Small shops buy on credit and fall behind, and we keep shipping without noticing.",
        },
        title: {
          th: "วงเงินเครดิต และลูกหนี้ตามอายุ",
          en: "Credit limits and AR ageing",
        },
        body: {
          th: "ตั้งวงเงินต่อลูกค้า ใบเสนอราคาและใบส่งของที่เกินวงเงินจะถูกพักไว้ จนกว่าผู้มีสิทธิ์อนุมัติ",
          en: "Set a limit per customer. Quotations and delivery notes over the limit wait for someone allowed to release them.",
        },
        result: {
          th: "คุมวงเงินก่อนส่ง หนี้ไม่บานปลาย",
          en: "Hold the goods before the debt grows.",
        },
      },
      {
        q: {
          th: "ส่งของหลายรอบ ส่งบางส่วน แพ็กผิด ตามเอกสารยาก",
          en: "Many runs, partial deliveries, wrong packs: the documents are impossible to follow.",
        },
        title: {
          th: "ส่งบางส่วน รอบรถ และสถานีแพ็ก",
          en: "Partial delivery, truck runs, pack station",
        },
        body: {
          th: "ใบส่งของส่งบางส่วนได้ จัดรอบรถ คนขับถ่ายรูปยืนยันรับของ สถานีแพ็กสแกนทีละชิ้น กันแพ็กเกิน",
          en: "Deliver in parts, plan truck runs, drivers photograph proof of delivery, and the pack station scans each piece and stops over-packing.",
        },
        result: {
          th: "ส่งถูก ครบ และตามย้อนได้ทุกรอบ",
          en: "Right and complete, traceable on every run.",
        },
      },
    ],
    flow: [
      {
        th: "ใบสั่งซื้อ",
        en: "PO",
      },
      {
        th: "ชิปเมนต์",
        en: "Shipment",
      },
      {
        th: "เอกสารนำเข้า",
        en: "Import docs",
      },
      {
        th: "รับสินค้า",
        en: "Goods in",
      },
      {
        th: "ต้นทุนเข้าสต็อก",
        en: "Cost in stock",
      },
    ],
    channels: [],
    ai: {
      eyebrow: {
        th: "Tonbab AI สำหรับผู้นำเข้า",
        en: "Tonbab AI for importers",
      },
      h1: {
        th: {
          pre: "สินค้าตัวใหม่",
          hl: "Tonbab AI แนะนำพิกัด HS ให้",
        },
        en: {
          pre: "A new product?",
          hl: "Tonbab AI suggests the HS code",
        },
      },
      lead: {
        th: "เอกสารนำเข้าและเอกสารขายมีมากทุกวัน ให้ AI อ่านและกรอกในหน้าจอที่ใช้อยู่แล้ว แล้วคนตรวจและกดยืนยันเองทุกครั้ง",
        en: "Import and sales paperwork piles up every day. The AI reads and fills inside the screens you already use, and a person checks and confirms every time.",
      },
      scenario: [
        {
          title: {
            th: "เปิดสินค้าใหม่",
            en: "Add a new product",
          },
          body: {
            th: "ชื่อ รายละเอียด และวัสดุของสินค้า",
            en: "Its name, description and material",
          },
        },
        {
          title: {
            th: "Tonbab AI แนะนำพิกัด",
            en: "Tonbab AI suggests a code",
          },
          body: {
            th: "พิกัด HS ที่น่าจะใช่ พร้อมเหตุผล",
            en: "A likely HS code, with the reason",
          },
        },
        {
          title: {
            th: "ฝ่ายนำเข้าตรวจและเลือก",
            en: "The import team decides",
          },
          body: {
            th: "ไม่มีอะไรบันทึก จนกว่าคนจะกดยืนยัน",
            en: "Nothing is saved until someone confirms",
          },
        },
      ],
      uses: [
        {
          title: {
            th: "อธิบายปัญหางานนำเข้า",
            en: "Explain import problems",
          },
          body: {
            th: "ชิปเมนต์ติดขั้นตอนไหน ขาดเอกสารอะไร AI อธิบายเป็นภาษาที่เข้าใจง่าย",
            en: "When a shipment is stuck or a document is missing, the AI explains it in plain words.",
          },
          where: {
            th: "นำเข้า",
            en: "Imports",
          },
        },
        {
          title: {
            th: "อ่านคำตอบของผู้ขาย",
            en: "Read supplier replies",
          },
          body: {
            th: "ผู้ขายต่างประเทศตอบใบสั่งซื้อด้วยวันส่งหรือราคา AI อ่านลงระบบให้ตรวจ",
            en: "A supplier abroad answers your PO with a date or price; the AI reads it in for you to check.",
          },
          where: {
            th: "จัดซื้อ",
            en: "Purchasing",
          },
        },
        {
          title: {
            th: "อ่านใบสั่งซื้อจากลูกค้า",
            en: "Read customer POs",
          },
          body: {
            th: "ร้านค้าส่งใบสั่งซื้อเป็นไฟล์หรือรูป AI อ่านรายการลงเอกสารขาย",
            en: "Shops send POs as a file or photo; the AI reads the lines into a sales document.",
          },
          where: {
            th: "งานขาย",
            en: "Sales",
          },
        },
        {
          title: {
            th: "อ่านเอกสารรับคืน",
            en: "Read return documents",
          },
          body: {
            th: "ร้านค้าคืนสินค้า AI อ่านเอกสารรับคืนลงระบบให้",
            en: "A shop sends goods back; the AI reads the return note into the system.",
          },
          where: {
            th: "คลังสินค้า",
            en: "Stock",
          },
        },
        {
          title: {
            th: "จับคู่ชื่อบริษัท",
            en: "Match company names",
          },
          body: {
            th: "ลูกค้าและผู้ขายที่ชื่อคล้ายกัน AI ช่วยจับคู่ กันเปิดข้อมูลซ้ำ",
            en: "Customers and suppliers with similar names are matched, so nobody opens a duplicate.",
          },
          where: {
            th: "ข้อมูลหลัก",
            en: "Master data",
          },
        },
        {
          title: {
            th: "ถาม Tonbab",
            en: "Ask Tonbab",
          },
          body: {
            th: "ถามชิปเมนต์ ต้นทุนนำเข้า หรือสต็อกรายคลัง เป็นภาษาพูด ภายใต้สิทธิ์ของแต่ละคน",
            en: "Ask about shipments, import costs or stock by warehouse, in plain words, within each person’s permissions.",
          },
          where: {
            th: "ทุกหน้า",
            en: "Everywhere",
          },
        },
      ],
    },
    modules: [
      {
        title: {
          th: "จัดซื้อ",
          en: "Purchasing",
        },
        items: [
          {
            th: "ใบขอซื้อ → ใบสั่งซื้อ → รับสินค้า",
            en: "Request → PO → goods in, with approvals",
          },
          {
            th: "ขอราคาหลายเจ้า เทียบในตารางเดียว",
            en: "Ask several suppliers, compare in one table",
          },
          {
            th: "รับของบางส่วนได้",
            en: "Receive in parts",
          },
        ],
      },
      {
        title: {
          th: "คลังสินค้า",
          en: "Stock",
        },
        items: [
          {
            th: "ต้นทุน FIFO ตามล็อต",
            en: "FIFO cost by lot",
          },
          {
            th: "นับสต็อกบนแท็บเล็ต",
            en: "Stock counts on a tablet",
          },
        ],
      },
      {
        title: {
          th: "มาร์เก็ตเพลส",
          en: "Marketplaces",
        },
        items: [
          {
            th: "ออเดอร์ Shopee Lazada Shopify และ LINE SHOPPING ในหน้าเดียว",
            en: "Shopee, Lazada, Shopify and LINE SHOPPING orders in one list",
          },
          {
            th: "กระทบยอดเงินโอน",
            en: "Payouts reconciled",
          },
        ],
      },
      {
        title: {
          th: "งานขาย",
          en: "Selling",
        },
        items: [
          {
            th: "ดีลและใบเสนอราคาใน CRM",
            en: "CRM deals and quotations",
          },
          {
            th: "เตือนเมื่อลูกค้าถึงรอบสั่งซ้ำ",
            en: "Reminders when customers are due to reorder",
          },
        ],
      },
      {
        title: {
          th: "เซลส์ภาคสนาม",
          en: "Field sales",
        },
        items: [
          {
            th: "แผนเยี่ยมร้านค้า เช็กอินด้วยรูปและ GPS",
            en: "Visit plans and map, check-in with photo and GPS",
          },
        ],
      },
      {
        title: {
          th: "บัญชีและภาษี",
          en: "Accounting and tax",
        },
        items: [
          {
            th: "สกุลเงินต่างประเทศ VAT ภ.พ.30 หัก ณ ที่จ่าย",
            en: "Foreign currency, VAT, PP.30, withholding tax",
          },
          {
            th: "เจ้าหนี้ตามอายุ งบการเงิน",
            en: "Payables ageing, statements",
          },
        ],
      },
      {
        title: {
          th: "หน้าร้าน",
          en: "Shops",
        },
        items: [
          {
            th: "POS ที่โชว์รูมหรือร้านของตัวเอง",
            en: "POS in your own showroom or outlet",
          },
        ],
      },
      {
        title: {
          th: "บุคลากร",
          en: "People",
        },
        items: [
          {
            th: "ลงเวลา เงินเดือน ประกันสังคม เบิกค่าใช้จ่าย",
            en: "Time, payroll, social security, expense claims",
          },
        ],
      },
    ],
    related: [
      {
        title: {
          th: "ผู้ค้าส่ง",
          en: "Wholesalers",
        },
        body: {
          th: "หลายคลัง วงเงินเครดิต รอบรถ และส่งของบางส่วน",
          en: "Many warehouses, credit limits, truck runs and partial deliveries.",
        },
      },
      {
        title: {
          th: "ผู้ขายฝากขาย",
          en: "Consignment sellers",
        },
        body: {
          th: "ของที่วางในห้างและร้านสาขา ยังเป็นสต็อกของเราจนกว่าจะขายได้",
          en: "Goods placed in department stores and branches stay your stock until sold.",
        },
      },
      {
        title: {
          th: "ผู้ขายมาร์เก็ตเพลสที่มีสต็อกเอง",
          en: "Marketplace sellers with stock",
        },
        body: {
          th: "ออเดอร์รวม สถานีแพ็ก ใบปะหน้า และกระทบยอดเงินโอน",
          en: "All orders in one list, pack station, shipping labels and payout checks.",
        },
      },
    ],
    ctaH1: {
      th: {
        pre: "จากผู้ขายต่างประเทศ",
        hl: "ถึงชั้นวางของลูกค้า",
      },
      en: {
        pre: "From the supplier abroad",
        hl: "to your customer’s shelf",
      },
    },
    ctaLead: {
      th: "ใบสั่งซื้อ ชิปเมนต์ รับสินค้า ใบส่งของ ใบกำกับภาษี และใบเสร็จ อ้างอิงต่อกัน ทุกบาทจึงย้อนกลับถึงต้นทางได้",
      en: "PO, shipment, goods-in, delivery note, tax invoice and receipt reference each other, so every baht traces back to its source.",
    },
    steps: [
      {
        title: {
          th: "สมัครที่ app.tonbab.com",
          en: "Sign up at app.tonbab.com",
        },
        body: {
          th: "ด้วยอีเมล Google หรือ Microsoft มีตัวช่วยตั้งค่าบริษัท",
          en: "With email, Google or Microsoft; a guide sets up your company",
        },
      },
      {
        title: {
          th: "นำข้อมูลเข้า",
          en: "Bring your data in",
        },
        body: {
          th: "สินค้า คลัง ลูกค้า ผู้ขาย และยอดยกมา จากไฟล์ Excel",
          en: "Products, warehouses, customers, suppliers and opening stock from Excel",
        },
      },
      {
        title: {
          th: "ชวนทีมเข้าใช้งาน",
          en: "Invite the team",
        },
        body: {
          th: "กำหนดบทบาทให้จัดซื้อ คลัง ขาย และบัญชี",
          en: "Give roles to purchasing, warehouse, sales and accounts",
        },
      },
    ],
  },
  {
    slug: "construction",
    name: {
      th: "ร้านวัสดุก่อสร้าง",
      en: "Building-materials shops",
    },
    line: {
      th: "เครดิตช่าง POS แชทรวม สมาชิก LINE",
      en: "Builder credit, POS, one chat inbox",
    },
    forWho: {
      th: "สำหรับร้านวัสดุก่อสร้าง ตัวแทนจำหน่าย และช่างประจำร้าน",
      en: "For building-materials shops, dealers and their builders",
    },
    eyebrow: {
      th: "ร้านวัสดุก่อสร้าง",
      en: "Building-materials shops",
    },
    h1: {
      th: {
        pre: "ปูน ทราย เหล็ก เงินสด เงินเชื่อ ช่างประจำ",
        hl: "ทั้งร้านอยู่ในระบบเดียว",
      },
      en: {
        pre: "Cement, sand, steel, cash, credit and builders:",
        hl: "the whole shop in one system",
      },
    },
    lead: {
      th: "หน้าร้าน ลาน รถส่งของ แชทลูกค้า บัญชี และสมาชิกช่าง บนข้อมูลชุดเดียว ขายเป็นถุง คิว หรือเส้น สต็อกตัดถูกหน่วย และคุมเครดิตผู้รับเหมาได้ก่อนของออกจากลาน",
      en: "Counter, yard, delivery trucks, chats, accounts and your builder members on one set of data. Sell by the bag, cubic metre or bar with stock cut in the right unit, and hold a contractor’s credit before goods leave the yard.",
    },
    facts: [
      {
        num: {
          th: "1",
          en: "1",
        },
        lbl: {
          th: "ข้อมูลชุดเดียว ทั้งหน้าร้าน ลาน รถส่งของ แชท บัญชี และสมาชิก",
          en: "set of data for the counter, yard, trucks, chats, accounts and members",
        },
      },
      {
        num: {
          th: "ตัน → ถุง",
          en: "Tonne → bag",
        },
        lbl: {
          th: "ซื้อเป็นตัน ขายเป็นถุง คิว หรือเส้น สต็อกตัดถูกหน่วยทุกบิล",
          en: "Buy by the tonne, sell by the bag, cubic metre or bar; stock is cut in the right unit",
        },
      },
      {
        num: {
          th: "1 รูป",
          en: "1 photo",
        },
        lbl: {
          th: "พอให้ Tonbab AI นับของบนชั้นหรือในกอง คนตรวจก่อนบันทึก",
          en: "is enough for Tonbab AI to count a shelf or a stack; a person checks before saving",
        },
      },
    ],
    photos: [
      {
        src: "/industries/construction-1.webp",
        alt: {
          th: "ลานร้านวัสดุก่อสร้าง กองปูน เหล็กเส้น ท่อ และอิฐ พนักงานถือแท็บเล็ต",
          en: "A building-materials yard with cement, rebar, pipes and bricks, a worker holding a tablet",
        },
      },
      {
        src: "/industries/construction-2.webp",
        alt: {
          th: "หน้าร้านวัสดุก่อสร้างและเครื่องมือ เจ้าของร้านเช็กสต็อกบนแท็บเล็ต",
          en: "A hardware and building-supply shop, the owner checking stock on a tablet",
        },
      },
    ],
    shots: ["pos", "orders"],
    h2: {
      th: {
        pre: "เรื่องที่ร้านวัสดุเจอทุกวัน",
        hl: "Tonbab ตอบทีละข้อ",
      },
      en: {
        pre: "Everyday problems,",
        hl: "answered one by one",
      },
    },
    pains: [
      {
        q: {
          th: "ลูกค้าเชื่อค้างเป็นแสน ตามไม่ได้ ของไปอยู่ในผนังบ้านเขาแล้ว",
          en: "Contractors owe us a fortune on credit, and the goods are already in their walls.",
        },
        title: {
          th: "วงเงินเครดิต และลูกหนี้ตามอายุ",
          en: "Credit limits and AR ageing",
        },
        body: {
          th: "ตั้งวงเงินต่อลูกค้า ใบเสนอราคาและใบส่งของที่เกินวงเงินจะถูกพักไว้ จนกว่าผู้มีสิทธิ์อนุมัติ ใบส่งของผูกกับใบกำกับภาษี",
          en: "Set a limit per customer. Quotations and delivery notes over the limit wait for someone allowed to release them. Each delivery note links to its tax invoice.",
        },
        result: {
          th: "รู้ว่าใครค้างเท่าไร กี่วัน และหยุดของได้ก่อนหนี้จะเพิ่ม",
          en: "See who owes what and for how long, and stop goods before the debt grows.",
        },
      },
      {
        q: {
          th: "สต็อกในสมุดไม่ตรงกับของในลาน ปูนขายเป็นถุง ทรายเป็นคิว เหล็กซื้อเป็นตัน",
          en: "The stock book never matches the yard. Cement by the bag, sand by the cubic metre, steel bought by the tonne.",
        },
        title: {
          th: "หลายคลัง หลายหน่วย และล็อต",
          en: "Many warehouses, many units, lots",
        },
        body: {
          th: "แยกคลังหน้าร้านกับลาน ซื้อเป็นตัน ขายเป็นถุง คิว หรือเส้น ระบบแปลงหน่วยให้ นับสต็อกบนแท็บเล็ตหรือจากรูปถ่าย",
          en: "Keep the shop and the yard as separate stock. Buy by the tonne, sell by the bag, cubic metre or bar, and Tonbab converts. Count on a tablet or from a photo.",
        },
        result: {
          th: "ตัวเลขตรงกับของจริง เห็นของใกล้หมดก่อนช่างมาถาม",
          en: "Numbers match the ground, and low stock shows before a builder asks.",
        },
      },
      {
        q: {
          th: "หน้าร้านรับเงินสด โอน เชื่อ ปนกัน ตอนเย็นเทียบกับลิ้นชักไม่เคยตรง",
          en: "Cash, transfers and credit get mixed at the counter, and the evening count never matches.",
        },
        title: {
          th: "POS หน้าร้าน",
          en: "Counter POS",
        },
        body: {
          th: "เงินสด PromptPay QR และบัตร แคชเชียร์เข้าด้วย PIN ปิดกะมีสรุปยอด ขายเชื่อออกใบส่งของ และเข้าลูกหนี้",
          en: "Cash, PromptPay QR and card, cashiers sign in with a PIN, and each shift closes with a summary. Credit sales go to receivables.",
        },
        result: {
          th: "ปิดวันได้ในไม่กี่นาที ตัดสต็อกชุดเดียวกับในลาน",
          en: "Close the day in minutes, from the same stock as the yard.",
        },
      },
      {
        q: {
          th: "ช่างสั่งของทาง LINE บ้าง Facebook บ้าง อยู่หลายเครื่อง ตอบช้าก็เสียงาน",
          en: "Builders order on LINE, on Facebook, on any phone. Reply late and the job goes elsewhere.",
        },
        title: {
          th: "กล่องแชทรวม",
          en: "One inbox for every chat",
        },
        body: {
          th: "LINE OA Messenger Instagram WhatsApp Shopee Lazada และ TikTok ในกล่องเดียว เห็นออเดอร์และแต้มของลูกค้าข้างแชท",
          en: "LINE OA , Messenger, Instagram, WhatsApp, Shopee, Lazada and TikTok in one inbox, with the customer’s orders and points beside each chat.",
        },
        result: {
          th: "ไม่มีข้อความตกหล่น ทุกคนในร้านตอบจากที่เดียว",
          en: "No message slips through, and the whole shop answers from one place.",
        },
      },
      {
        q: {
          th: "ช่างซื้อประจำ แต่ไปร้านใหญ่ เพราะที่นั่นมีบัตรช่าง",
          en: "Our regular builders buy at the big chains because they get a trade card there.",
        },
        title: {
          th: "สมาชิกออนไลน์ แต้ม และของรางวัล",
          en: "Online membership, points, rewards",
        },
        body: {
          th: "ช่าง ผู้รับเหมา และเจ้าของบ้าน สมัครผ่าน LINE สะสมแต้มทุกบิล แลกของที่ระลึกและของรางวัล และอ่านข่าวของร้าน",
          en: "Builders, contractors and homeowners join on LINE, earn points on every bill, redeem souvenirs and rewards, and read your news.",
        },
        result: {
          th: "ช่างกลับมาซื้อซ้ำ และร้านรู้ว่าใครซื้ออะไร",
          en: "Builders come back, and you know who buys what.",
        },
      },
    ],
    flow: [],
    channels: [
      "line",
      "messenger",
      "instagram",
      "whatsapp",
      "shopee",
      "lazada",
      "tiktok",
    ],
    ai: {
      eyebrow: {
        th: "Tonbab AI ในร้านวัสดุก่อสร้าง",
        en: "Tonbab AI in a materials shop",
      },
      h1: {
        th: {
          pre: "ถ่ายรูปกองปูน",
          hl: "Tonbab AI นับสต็อกให้",
        },
        en: {
          pre: "Snap the cement stack,",
          hl: "Tonbab AI counts the stock",
        },
      },
      lead: {
        th: "งานนับ อ่าน และพิมพ์ที่น่าเบื่อในร้าน ให้ AI ทำในหน้าจอที่ใช้อยู่แล้ว แล้วคนในร้านตรวจและกดยืนยันเองทุกครั้ง",
        en: "The counting, reading and typing nobody in the shop enjoys: the AI does it inside the screens you already use, and your staff check and confirm every time.",
      },
      scenario: [
        {
          title: {
            th: "ถ่ายรูปกองสินค้า",
            en: "Snap the stack",
          },
          body: {
            th: "พาเลทปูน ชั้นท่อ หรือกองบล็อก บนแท็บเล็ตนับสต็อก",
            en: "A pallet of cement, a rack of pipe or a stack of blocks, on the stock-count tablet",
          },
        },
        {
          title: {
            th: "Tonbab AI นับให้",
            en: "Tonbab AI counts",
          },
          body: {
            th: "นับจำนวนชิ้นในรูป แล้วใส่ยอดลงใบนับ",
            en: "Counts the pieces in the photo and fills the count sheet",
          },
        },
        {
          title: {
            th: "พนักงานตรวจและยืนยัน",
            en: "Staff check and confirm",
          },
          body: {
            th: "แก้ยอดได้ก่อนบันทึก ยอดเข้าสต็อกเมื่อกดยืนยัน",
            en: "Fix the number if needed; stock changes only on confirm",
          },
        },
      ],
      uses: [
        {
          title: {
            th: "อ่านใบสั่งซื้อจากผู้รับเหมา",
            en: "Read a contractor’s PO",
          },
          body: {
            th: "ใบสั่งซื้อมาเป็นไฟล์หรือรูป AI อ่านรายการลงเอกสารขายให้",
            en: "A PO arrives as a file or photo; the AI reads the lines into a sales document.",
          },
          where: {
            th: "งานขาย",
            en: "Sales",
          },
        },
        {
          title: {
            th: "แนะนำคำตอบแชท",
            en: "Suggest chat replies",
          },
          body: {
            th: "ช่างถามราคาทาง LINE AI ร่างคำตอบให้ พนักงานแก้แล้วกดส่ง",
            en: "A builder asks for a price on LINE; the AI drafts, staff edit and send.",
          },
          where: {
            th: "กล่องแชท",
            en: "Chat inbox",
          },
        },
        {
          title: {
            th: "อ่านบิลและใบเสร็จ",
            en: "Read bills and receipts",
          },
          body: {
            th: "บิลค่าน้ำมัน ค่าซ่อมรถ และบิลผู้ขาย ถ่ายรูปแล้วกรอกให้ พร้อมแนะนำหมวดบัญชี",
            en: "Truck fuel, repairs and supplier bills: snap it, the expense is filled with a suggested account.",
          },
          where: {
            th: "บัญชี",
            en: "Accounting",
          },
        },
        {
          title: {
            th: "อ่านหนังสือรับรอง 50 ทวิ",
            en: "Read 50 Tawi certificates",
          },
          body: {
            th: "ลูกค้างานโครงการที่หัก ณ ที่จ่าย ส่งใบ 50 ทวิมา AI อ่านลงบัญชีให้",
            en: "Project customers who withhold tax send a 50 Tawi; the AI reads it into the books.",
          },
          where: {
            th: "ภาษี",
            en: "Tax",
          },
        },
        {
          title: {
            th: "ช่วยงานจัดซื้อ",
            en: "Help with purchasing",
          },
          body: {
            th: "ประเมินราคาในใบขอซื้อ และอ่านคำตอบของผู้ขายต่อใบสั่งซื้อ",
            en: "Estimates the cost on a purchase request and reads supplier replies to your PO.",
          },
          where: {
            th: "จัดซื้อ",
            en: "Purchasing",
          },
        },
        {
          title: {
            th: "ถาม Tonbab",
            en: "Ask Tonbab",
          },
          body: {
            th: "ถามยอดขายวันนี้ หรือลูกค้าที่ค้างชำระ เป็นภาษาพูด ภายใต้สิทธิ์ของแต่ละคน",
            en: "Ask for today’s sales or who owes you, in plain words, within each person’s permissions.",
          },
          where: {
            th: "ทุกหน้า",
            en: "Everywhere",
          },
        },
      ],
    },
    modules: [
      {
        title: {
          th: "งานโครงการ",
          en: "Project sales",
        },
        items: [
          {
            th: "ใบเสนอราคาต่อไซต์งาน จากดีลใน CRM",
            en: "Quotation per site from a CRM deal",
          },
          {
            th: "งวดเรียกเก็บเงิน และเงินประกันผลงาน",
            en: "Billing milestones and retention",
          },
        ],
      },
      {
        title: {
          th: "งานภาครัฐ",
          en: "Government tenders",
        },
        items: [
          {
            th: "ประกาศ e-GP เข้ามาเป็นลีดเอง",
            en: "e-GP notices arrive as leads by themselves",
          },
          {
            th: "เปิดดีลต่อเป็นใบเสนอราคา",
            en: "Open a deal, then a quotation",
          },
        ],
      },
      {
        title: {
          th: "จัดซื้อ",
          en: "Purchasing",
        },
        items: [
          {
            th: "ใบขอซื้อ → ใบสั่งซื้อ → รับสินค้า",
            en: "Request → PO → goods in, with approvals",
          },
          {
            th: "ขอราคาหลายเจ้า เทียบในตารางเดียว",
            en: "Ask several suppliers, compare in one table",
          },
          {
            th: "ต้นทุนจริง FIFO ตามล็อต",
            en: "Real cost, FIFO by lot",
          },
        ],
      },
      {
        title: {
          th: "ส่งของ",
          en: "Delivery",
        },
        items: [
          {
            th: "ใบส่งของระบุรถและคนขับ ส่งบางส่วนได้",
            en: "Delivery note with truck and driver, partial shipments",
          },
          {
            th: "รอบรถ คนขับถ่ายรูปยืนยันการรับของ",
            en: "Truck runs; drivers photograph proof of delivery",
          },
        ],
      },
      {
        title: {
          th: "ยานพาหนะ",
          en: "Vehicles",
        },
        items: [
          {
            th: "เอกสารรถ และค่าใช้จ่ายต่อคัน",
            en: "Vehicle documents and cost per truck",
          },
        ],
      },
      {
        title: {
          th: "บัญชีและภาษี",
          en: "Accounting and tax",
        },
        items: [
          {
            th: "VAT ภ.พ.30 หัก ณ ที่จ่าย ภ.ง.ด.3/53 และ 50 ทวิ",
            en: "VAT, PP.30, withholding PND.3/53, 50 Tawi",
          },
          {
            th: "เจ้าหนี้ตามอายุ งบการเงิน",
            en: "Payables, statements",
          },
        ],
      },
      {
        title: {
          th: "บุคลากร",
          en: "People",
        },
        items: [
          {
            th: "ลงเวลา OT เงินเดือน ประกันสังคม",
            en: "Time, OT, payroll, social security",
          },
          {
            th: "แยกศูนย์ต้นทุน หน้าร้าน ลาน และรถ",
            en: "Cost centres for counter, yard and trucks",
          },
        ],
      },
      {
        title: {
          th: "หลายสาขา",
          en: "Branches",
        },
        items: [
          {
            th: "หลายร้าน หลายคลัง ข้อมูลชุดเดียว",
            en: "Several shops and warehouses, one set of data",
          },
          {
            th: "บทบาท สายอนุมัติ บันทึกการใช้งาน",
            en: "Roles, approvals, audit log",
          },
        ],
      },
    ],
    related: [
      {
        title: {
          th: "โรงงานคอนกรีตผสมเสร็จ",
          en: "Ready-mix concrete plants",
        },
        body: {
          th: "สูตรการผลิตเบิกปูน หิน ทรายจากสต็อก รอบรถ ใบส่งของ เครดิตผู้รับเหมา และวางบิล",
          en: "A bill of materials draws cement, stone and sand from stock; truck runs, delivery notes, contractor credit and billing.",
        },
      },
      {
        title: {
          th: "โรงงานพรีคาสต์และผลิตภัณฑ์คอนกรีต",
          en: "Precast and concrete products",
        },
        body: {
          th: "ใบสั่งผลิต บันทึกผลผลิตและของเสีย ต้นทุนต่อชิ้นจริง ส่งของเป็นรอบรถ",
          en: "Work orders, output and scrap recorded, real cost per piece, delivery by truck run.",
        },
      },
      {
        title: {
          th: "ผู้รับเหมารายย่อย",
          en: "Small contractors",
        },
        body: {
          th: "ใบเสนอราคาต่อไซต์ งบ BOQ งวดเรียกเก็บ เงินประกันผลงาน หัก ณ ที่จ่าย และงานประมูล e-GP",
          en: "Quotation per site, BOQ budget, billing milestones, retention, withholding tax and e-GP tenders.",
        },
      },
    ],
    ctaH1: {
      th: {
        pre: "ตั้งแต่ลานถึงงบการเงิน",
        hl: "ไม่ต้องคีย์ซ้ำข้ามโปรแกรม",
      },
      en: {
        pre: "From the yard to the financial statements,",
        hl: "with nothing typed twice",
      },
    },
    ctaLead: {
      th: "ใบเสนอราคา ใบส่งของ ใบกำกับภาษี และใบเสร็จ อ้างอิงต่อกันเป็นสาย สต็อก POS และเงินเดือนลงบัญชีให้อัตโนมัติ",
      en: "Quotation, delivery note, tax invoice and receipt reference each other in one chain. Stock, POS and payroll post to the books by themselves.",
    },
    steps: [
      {
        title: {
          th: "สมัครที่ app.tonbab.com",
          en: "Sign up at app.tonbab.com",
        },
        body: {
          th: "ด้วยอีเมล Google หรือ Microsoft มีตัวช่วยตั้งค่าบริษัท",
          en: "With email, Google or Microsoft; a guide sets up your company",
        },
      },
      {
        title: {
          th: "นำข้อมูลเข้า",
          en: "Bring your data in",
        },
        body: {
          th: "สินค้า หน่วยนับ ลูกค้า ผู้ขาย ยอดยกมา จากไฟล์ Excel",
          en: "Products, units, customers, suppliers and opening balances from Excel",
        },
      },
      {
        title: {
          th: "ชวนทีมเข้าใช้งาน",
          en: "Invite the team",
        },
        body: {
          th: "กำหนดบทบาท แต่ละคนเห็นเฉพาะเมนูที่ต้องใช้",
          en: "Give roles; each person sees only the menus they need",
        },
      },
    ],
  },
  {
    slug: "contractors",
    name: {
      th: "ผู้รับเหมา ระบบไฟและงานติดตั้ง",
      en: "Engineering & installation contractors",
    },
    line: {
      th: "กำไรโครงการระหว่างทาง งบเทียบต้นทุนจริง",
      en: "Project profit while it runs",
    },
    forWho: {
      th: "สำหรับผู้รับเหมางานระบบ ไฟฟ้า อินทิเกรเตอร์ และผู้ติดตั้ง",
      en: "For M&E, electrical and automation contractors and installers",
    },
    eyebrow: {
      th: "ผู้รับเหมาวิศวกรรมและงานติดตั้ง",
      en: "Engineering and installation contractors",
    },
    h1: {
      th: {
        pre: "ทุกโครงการ เห็นกำไรระหว่างทาง",
        hl: "ไม่ใช่ตอนปิดงาน",
      },
      en: {
        pre: "See every project’s profit while it runs,",
        hl: "not after it closes",
      },
    },
    lead: {
      th: "จากประกาศ e-GP ถึงใบเสนอราคา งบ BOQ ต้นทุนจริง งวดเรียกเก็บ เงินประกันผลงาน และงานบริการหลังส่งมอบ อยู่ในงานเดียวกัน บนข้อมูลชุดเดียว",
      en: "From the e-GP notice to the quotation, BOQ budget, real cost, billing milestones, retention and after-sales service: one job, one set of data.",
    },
    facts: [
      {
        num: {
          th: "1",
          en: "1",
        },
        lbl: {
          th: "หน้างานเดียว เห็นงบ BOQ การซื้อ การเบิก งานจ้างเหมาช่วง และงวดเงิน",
          en: "job page for the BOQ budget, purchases, stock issues, subcontracts and billing",
        },
      },
      {
        num: {
          th: "e-GP → ดีล",
          en: "e-GP → deal",
        },
        lbl: {
          th: "ประกาศประมูลภาครัฐเข้ามาเป็นลีดเอง ส่งถึงทีมที่ดูแล",
          en: "Government tender notices arrive as leads, sent to the right team",
        },
      },
      {
        num: {
          th: "พูด → บันทึก",
          en: "Speak → note",
        },
        lbl: {
          th: "เล่าผลการพบลูกค้าด้วยเสียง Tonbab AI เขียนบันทึก CRM ให้ตรวจ",
          en: "Tell Tonbab AI how the meeting went; it writes the CRM note for you to check",
        },
      },
    ],
    photos: [
      {
        src: "/industries/contractors-1.webp",
        alt: {
          th: "โฟร์แมนสวมหมวกนิรภัยถือแบบก่อสร้างและแท็บเล็ตที่หน้างาน",
          en: "A site foreman in a hard hat holds plans and a tablet on site",
        },
      },
      {
        src: "/industries/contractors-2.webp",
        alt: {
          th: "ผู้รับเหมาสองคนดูแบบที่โต๊ะใต้เต็นท์หน้างาน คนหนึ่งถือแท็บเล็ต",
          en: "Two contractors review drawings at a table under a site tent, one holding a tablet",
        },
      },
    ],
    shots: ["accounting", "crm"],
    h2: {
      th: {
        pre: "งานโครงการเงินหมุนช้า",
        hl: "เพราะข้อมูลกระจาย",
      },
      en: {
        pre: "Project cash moves slowly",
        hl: "when the data is scattered",
      },
    },
    pains: [
      {
        q: {
          th: "งบ BOQ อยู่ใน Excel ซื้อจริงเกินงบไม่รู้ จนจบงาน",
          en: "The BOQ lives in Excel. We only find out we overspent when the job ends.",
        },
        title: {
          th: "งาน / ออเดอร์ พร้อมงบ BOQ",
          en: "Job / order with a BOQ budget",
        },
        body: {
          th: "เปิดงานต่อโครงการ วางงบ BOQ แล้วใบสั่งซื้อ การเบิกจากคลัง และงานจ้างเหมาช่วงที่ผูกกับงาน รวมเทียบงบให้ทันที",
          en: "Open a job per project and set the BOQ budget. POs, stock issues and subcontracts tied to the job add up against it straight away.",
        },
        result: {
          th: "เห็นกำไรงานระหว่างทาง ไม่ใช่ตอนปิดงาน",
          en: "See the job’s profit while it runs, not at the end.",
        },
      },
      {
        q: {
          th: "วางบิลตามงวด ลืมเงินประกันผลงาน ลืมหัก ณ ที่จ่าย เงินค้างเป็นล้าน",
          en: "We bill by milestone, forget the retention, forget the withholding tax, and millions sit unpaid.",
        },
        title: {
          th: "งวดเรียกเก็บเงินและเงินประกันผลงาน",
          en: "Billing milestones and retention",
        },
        body: {
          th: "ตั้งงวดตามสัญญา วางบิลทีละงวด หักเงินประกันผลงานและหัก ณ ที่จ่าย ทั้งฝั่งลูกค้าและผู้รับเหมาช่วง",
          en: "Set milestones from the contract and bill one by one, with retention and withholding tax on both the customer and subcontractor side.",
        },
        result: {
          th: "วางบิลตรงงวด รู้ยอดเงินประกันที่ต้องได้คืน",
          en: "Bill on time, and know the retention you are owed back.",
        },
      },
      {
        q: {
          th: "ประกาศประมูลภาครัฐหลุดมือ เห็นช้ากว่าคู่แข่ง",
          en: "Government tenders slip past us; we see them later than our competitors.",
        },
        title: {
          th: "e-GP เป็นลีดอัตโนมัติ",
          en: "e-GP tenders as leads",
        },
        body: {
          th: "ประกาศจาก e-GP เข้ามาเป็นลีดเอง ส่งถึงทีมที่ดูแล แล้วเปิดเป็นดีลและใบเสนอราคาต่อได้เลย",
          en: "Notices from e-GP arrive as leads by themselves, go to the right team, then become a deal and a quotation.",
        },
        result: {
          th: "ไม่พลาดงาน และเสนอราคาจากต้นทุนจริง",
          en: "Miss no tender, and price it from real cost.",
        },
      },
      {
        q: {
          th: "ซื้อของเข้าไซต์ด้วยใบขอซื้อกระดาษ ผู้ขายหลายเจ้า ไม่เคยเทียบราคา",
          en: "Site purchases run on paper requests, many suppliers, and nobody compares prices.",
        },
        title: {
          th: "จัดซื้อเข้างาน",
          en: "Purchasing into the job",
        },
        body: {
          th: "ใบขอซื้อ → ใบสั่งซื้อ → รับสินค้า ผูกกับงาน ขอราคาหลายเจ้าแล้วเทียบในตารางเดียว อนุมัติจากมือถือ",
          en: "Request → PO → goods in, tied to the job. Ask several suppliers, compare in one table, approve from a phone.",
        },
        result: {
          th: "ซื้อถูกลง ทุกบาทลงงานที่ถูกต้อง",
          en: "Buy for less, and every baht lands on the right job.",
        },
      },
      {
        q: {
          th: "ช่างอยู่ไซต์ ลงเวลา ค่าเดินทาง เบิกค่าใช้จ่าย ปิดเดือนทีไรวุ่น",
          en: "Technicians on site: time, travel and expense claims make every month-end a mess.",
        },
        title: {
          th: "ทีมช่างภาคสนาม",
          en: "Field teams",
        },
        body: {
          th: "ลงเวลาทำงานเข้างาน เบิกค่าใช้จ่ายจากมือถือ ระยะทาง กม. × อัตรา และเบี้ยเลี้ยงต่อทริป เงินเดือนแยกศูนย์ต้นทุน",
          en: "Time logged to the job, expense claims from a phone, distance × rate and per-trip allowances, payroll by cost centre.",
        },
        result: {
          th: "ต้นทุนแรงงานเข้างาน ปิดเดือนเร็วขึ้น",
          en: "Labour cost lands on the job, and month-end closes faster.",
        },
      },
    ],
    flow: [],
    channels: [],
    ai: {
      eyebrow: {
        th: "Tonbab AI ในงานโครงการ",
        en: "Tonbab AI for project work",
      },
      h1: {
        th: {
          pre: "เล่าผลการพบลูกค้าด้วยเสียง",
          hl: "Tonbab AI จดลง CRM ให้",
        },
        en: {
          pre: "Talk through the site meeting,",
          hl: "Tonbab AI writes the CRM note",
        },
      },
      lead: {
        th: "เซลส์และวิศวกรอยู่หน้างานมากกว่าหน้าจอ ให้ AI จด อ่าน และกรอกให้ แล้วคนตรวจและกดยืนยันเองทุกครั้ง",
        en: "Sales engineers spend their day on site, not at a screen. The AI notes, reads and fills in for them, and a person checks and confirms every time.",
      },
      scenario: [
        {
          title: {
            th: "พูดหลังพบลูกค้า",
            en: "Speak after the meeting",
          },
          body: {
            th: "เล่าผลการคุยหน้าไซต์ด้วยเสียง จากมือถือ",
            en: "Talk through the site visit on your phone",
          },
        },
        {
          title: {
            th: "Tonbab AI เขียนบันทึก",
            en: "Tonbab AI writes the note",
          },
          body: {
            th: "สรุปเป็นบันทึก CRM ลงดีลที่คุยอยู่",
            en: "Turns it into a CRM note on the deal",
          },
        },
        {
          title: {
            th: "เซลส์ตรวจและบันทึก",
            en: "The salesperson checks and saves",
          },
          body: {
            th: "แก้ข้อความได้ก่อน บันทึกเมื่อกดยืนยัน",
            en: "Edit first; it is saved only on confirm",
          },
        },
      ],
      uses: [
        {
          title: {
            th: "สแกนนามบัตรเป็นลีด",
            en: "Business card to lead",
          },
          body: {
            th: "นามบัตรจากงานสัมมนาหรือหน้าไซต์ ถ่ายรูปเดียวเป็นลีด",
            en: "A card from a seminar or a site visit becomes a lead from one photo.",
          },
          where: {
            th: "CRM",
            en: "CRM",
          },
        },
        {
          title: {
            th: "แนะนำขั้นต่อไปของดีล",
            en: "Next step for a deal",
          },
          body: {
            th: "อธิบายว่าดีลอยู่ตรงไหน และแนะนำว่าควรทำอะไรต่อ",
            en: "Explains where a deal stands and suggests what to do next.",
          },
          where: {
            th: "CRM",
            en: "CRM",
          },
        },
        {
          title: {
            th: "ใบเสร็จหน้างานและ 50 ทวิ",
            en: "Site receipts and 50 Tawi",
          },
          body: {
            th: "ช่างถ่ายรูปใบเสร็จค่าของหน้างาน และ AI อ่านใบ 50 ทวิที่ลูกค้าส่งมา",
            en: "Technicians photograph receipts; the AI also reads the 50 Tawi your customer sends.",
          },
          where: {
            th: "บัญชี",
            en: "Accounting",
          },
        },
        {
          title: {
            th: "อ่านคำตอบของผู้ขาย",
            en: "Read supplier replies",
          },
          body: {
            th: "ผู้ขายตอบใบสั่งซื้อด้วยวันส่งหรือราคาใหม่ AI อ่านลงระบบให้ตรวจ",
            en: "A supplier answers a PO with a new date or price; the AI reads it in for you to check.",
          },
          where: {
            th: "จัดซื้อ",
            en: "Purchasing",
          },
        },
        {
          title: {
            th: "ประเมินราคาในใบขอซื้อ",
            en: "Estimate a purchase request",
          },
          body: {
            th: "ก่อนสั่งของเข้าไซต์ ได้ราคาประมาณการให้ผู้อนุมัติดู",
            en: "Before buying for a site, an estimated cost for the approver to see.",
          },
          where: {
            th: "จัดซื้อ",
            en: "Purchasing",
          },
        },
        {
          title: {
            th: "ถาม Tonbab",
            en: "Ask Tonbab",
          },
          body: {
            th: "ถามงบงาน งวดเงิน หรือเงินประกันค้างรับ เป็นภาษาพูด ภายใต้สิทธิ์ของแต่ละคน",
            en: "Ask for a job’s budget, milestones or retention owed, in plain words, within each person’s permissions.",
          },
          where: {
            th: "ทุกหน้า",
            en: "Everywhere",
          },
        },
      ],
    },
    modules: [
      {
        title: {
          th: "งานบริการหลังส่งมอบ",
          en: "Service after handover",
        },
        items: [
          {
            th: "ใบงาน ตารางช่าง อะไหล่ ใบรับงาน",
            en: "Service jobs, technician schedule, parts, job receipts",
          },
          {
            th: "แผนบำรุงรักษาตามสัญญา",
            en: "Maintenance plans by contract",
          },
        ],
      },
      {
        title: {
          th: "เช่าและยืมเครื่อง",
          en: "Rentals",
        },
        items: [
          {
            th: "ให้เช่าหรือให้ยืมอุปกรณ์",
            en: "Rent or lend equipment to customers",
          },
        ],
      },
      {
        title: {
          th: "งานจ้างเหมาช่วง",
          en: "Subcontracts",
        },
        items: [
          {
            th: "ใบสั่งจ้าง งวดงาน ใบตรวจรับงาน",
            en: "Subcontract POs, claims, work acceptance",
          },
          {
            th: "เงินประกันผลงานฝั่งจ่าย",
            en: "Retention payable",
          },
        ],
      },
      {
        title: {
          th: "เซลส์ภาคสนาม",
          en: "Field sales",
        },
        items: [
          {
            th: "แผนเยี่ยมลูกค้าและแผนที่",
            en: "Visit plans and map",
          },
          {
            th: "เช็กอินด้วยรูปและ GPS",
            en: "Check-in with photo and GPS",
          },
        ],
      },
      {
        title: {
          th: "คลังและซีเรียล",
          en: "Stock and serials",
        },
        items: [
          {
            th: "หลายคลัง ล็อตและซีเรียล",
            en: "Several warehouses, lots and serial numbers",
          },
          {
            th: "นับสต็อกบนแท็บเล็ต",
            en: "Stock counts on a tablet",
          },
        ],
      },
      {
        title: {
          th: "บัญชีและภาษี",
          en: "Accounting and tax",
        },
        items: [
          {
            th: "ใบเสนอราคา → ใบแจ้งหนี้/ใบกำกับภาษี → ใบเสร็จ",
            en: "Quotation → invoice / tax invoice → receipt",
          },
          {
            th: "VAT ภ.ง.ด.3/53 และ 50 ทวิ",
            en: "VAT, PND.3/53, 50 Tawi",
          },
        ],
      },
      {
        title: {
          th: "สินทรัพย์และรถ",
          en: "Assets and vehicles",
        },
        items: [
          {
            th: "ทะเบียนเครื่องมือ ค่าเสื่อม ผู้ถือครอง",
            en: "Tools and machines on a register, depreciation, who holds what",
          },
          {
            th: "เอกสารรถ ค่าใช้จ่ายต่อคัน",
            en: "Vehicle documents and cost",
          },
        ],
      },
      {
        title: {
          th: "การควบคุม",
          en: "Control",
        },
        items: [
          {
            th: "สายอนุมัติ บทบาท สิทธิ์รายฟิลด์",
            en: "Approval chains, roles, field-level permissions",
          },
          {
            th: "ลายเซ็นอิเล็กทรอนิกส์ และตราบริษัท",
            en: "Electronic signature and company seal",
          },
        ],
      },
    ],
    related: [
      {
        title: {
          th: "ผู้ติดตั้งโซลาร์ แอร์ และ CCTV",
          en: "Solar, air-con and CCTV installers",
        },
        body: {
          th: "งานติดตั้งเป็นงานพร้อมงบ แล้วต่อด้วยใบงานบริการและแผนบำรุงรักษา",
          en: "Install as a job with its budget, then service jobs and maintenance plans.",
        },
      },
      {
        title: {
          th: "ผู้รับเหมาก่อสร้างรายกลาง",
          en: "Mid-size building contractors",
        },
        body: {
          th: "BOQ งวดงาน เงินประกันผลงาน ผู้รับเหมาช่วง และงานประมูลภาครัฐ",
          en: "BOQ, milestones, retention, subcontractors and e-GP tenders on public work.",
        },
      },
      {
        title: {
          th: "ผู้รับงานบำรุงรักษาตามสัญญา",
          en: "Maintenance contractors",
        },
        body: {
          th: "รอบต่อสัญญา แผนบำรุงรักษา ตารางช่าง และวางบิล",
          en: "Contract renewals, maintenance plans, technician schedules and billing.",
        },
      },
    ],
    ctaH1: {
      th: {
        pre: "ส่งมอบแล้ว งานยังต่อได้",
        hl: "ในระบบเดียวกัน",
      },
      en: {
        pre: "After handover, the job goes on",
        hl: "in the same system",
      },
    },
    ctaLead: {
      th: "งานบริการ แผนบำรุงรักษา และการเช่าเครื่อง เก็บประวัติลูกค้าไว้ที่เดียว ตั้งแต่ใบเสนอราคาแรก",
      en: "Service jobs, maintenance plans and rentals keep the customer’s history in one place, from the first quotation onwards.",
    },
    steps: [
      {
        title: {
          th: "สมัครที่ app.tonbab.com",
          en: "Sign up at app.tonbab.com",
        },
        body: {
          th: "ด้วยอีเมล Google หรือ Microsoft มีตัวช่วยตั้งค่าบริษัท",
          en: "With email, Google or Microsoft; a guide sets up your company",
        },
      },
      {
        title: {
          th: "นำข้อมูลเข้า",
          en: "Bring your data in",
        },
        body: {
          th: "ลูกค้า ผู้ขาย สินค้า และงานที่ยังเปิดอยู่ จากไฟล์ Excel",
          en: "Customers, suppliers, products and open jobs from Excel",
        },
      },
      {
        title: {
          th: "ชวนทีมเข้าใช้งาน",
          en: "Invite the team",
        },
        body: {
          th: "กำหนดบทบาทและสายอนุมัติ ให้เซลส์ หน้างาน และบัญชี",
          en: "Give roles and approval chains to sales, site and accounts",
        },
      },
    ],
  },
  {
    slug: "beauty-food",
    name: {
      th: "แบรนด์ความงามและอาหาร",
      en: "Beauty & food brands",
    },
    line: {
      th: "ล็อต วันหมดอายุ ขายทุกช่องทาง สต็อกเดียว",
      en: "Lots, expiry, every channel, one stock",
    },
    forWho: {
      th: "สำหรับแบรนด์ที่ผลิตเองหรือจ้างผลิต และขายหลายช่องทาง",
      en: "For brands that make their own products or have them made, and sell everywhere",
    },
    eyebrow: {
      th: "แบรนด์ความงาม อาหารเสริม และอาหาร",
      en: "Beauty, supplement and food brands",
    },
    h1: {
      th: {
        pre: "ขายทุกช่องทาง ตอบทุกแชท",
        hl: "สต็อกกองเดียว ตามล็อตได้",
      },
      en: {
        pre: "Sell on every channel, answer every chat,",
        hl: "one stock, traced by lot",
      },
    },
    lead: {
      th: "ผลิตตามสูตร ติดตามล็อตและวันหมดอายุ ขายหน้าร้าน ออนไลน์ และมาร์เก็ตเพลส ตอบแชทลูกค้าจากกล่องเดียว และดูแลสมาชิกด้วยแต้มและคูปอง บนข้อมูลชุดเดียว",
      en: "Make to your formula, track lots and expiry dates, sell in your shop, online and on marketplaces, answer every customer chat from one inbox, and keep members coming back with points and coupons, all on one set of data.",
    },
    facts: [
      {
        num: {
          th: "1",
          en: "1",
        },
        lbl: {
          th: "สต็อกกองเดียว สำหรับหน้าร้าน ร้านออนไลน์ และมาร์เก็ตเพลส",
          en: "stock for your shop, online store and marketplaces, cut from one warehouse",
        },
      },
      {
        num: {
          th: "7",
          en: "7",
        },
        lbl: {
          th: "ช่องทางแชทในกล่องเดียว: LINE OA Messenger Instagram WhatsApp Shopee Lazada TikTok",
          en: "chat channels in one inbox: LINE OA, Messenger, Instagram, WhatsApp, Shopee, Lazada, TikTok",
        },
      },
      {
        num: {
          th: "ล็อต · วันหมดอายุ",
          en: "Lot · expiry",
        },
        lbl: {
          th: "บันทึกตั้งแต่รับเข้าและผลิต ตามย้อนกลับถึงเอกสารต้นทาง",
          en: "recorded from goods-in and production, traceable back to the document",
        },
      },
    ],
    photos: [
      {
        src: "/industries/beauty-food-1.webp",
        alt: {
          th: "ห้องผลิตเครื่องสำอางขนาดเล็ก พนักงานบรรจุครีมลงขวดแก้วบนโต๊ะสเตนเลส",
          en: "A small cosmetics production room, a worker filling glass jars of cream on a steel table",
        },
      },
      {
        src: "/industries/beauty-food-2.webp",
        alt: {
          th: "ครัวผลิตอาหารขนาดเล็ก แถวขวดแก้วและพนักงานตรวจแท็บเล็ต",
          en: "A small food production kitchen, rows of glass jars and a worker checking a tablet",
        },
      },
    ],
    shots: ["orders", "stock"],
    h2: {
      th: {
        pre: "ขายหลายช่องทางเหนื่อย",
        hl: "เพราะข้อมูลไม่ได้อยู่ที่เดียว",
      },
      en: {
        pre: "Selling everywhere is hard work,",
        hl: "until it all runs on one stock",
      },
    },
    pains: [
      {
        q: {
          th: "ออเดอร์เข้า Shopee Lazada และ LINE คนละที่ สต็อกไม่ตรง จนขายเกินของที่มี",
          en: "Orders come in on Shopee, Lazada and LINE, the stock never matches, and we oversell.",
        },
        title: {
          th: "ออเดอร์รวม สต็อกกองเดียว",
          en: "All orders, one stock",
        },
        body: {
          th: "ออเดอร์ Shopee Lazada Shopify และ LINE SHOPPING เข้าหน้าเดียวกับ POS ตัดสต็อกจากคลังเดียว แล้วส่งยอดคงเหลือกลับตามกฎที่ตั้งเอง",
          en: "Shopee, Lazada, Shopify and LINE SHOPPING orders land on the same page as your POS, cut from one warehouse, with stock sent back by your rules.",
        },
        result: {
          th: "ไม่ขายเกิน ไม่ต้องอัปเดตสต็อกทีละแอป",
          en: "No overselling, and no updating stock app by app.",
        },
      },
      {
        q: {
          th: "เลขล็อตและวันหมดอายุอยู่ในสมุด ลูกค้าถามย้อนกลับ ก็หาไม่เจอ",
          en: "Batch numbers and expiry dates live in a notebook. When a customer asks, we can’t trace it.",
        },
        title: {
          th: "ล็อตและวันหมดอายุ",
          en: "Lots and expiry dates",
        },
        body: {
          th: "รับเข้าและผลิตออกมาเป็นล็อต บันทึกวันผลิตและวันหมดอายุ ดูได้ว่าล็อตไหนอยู่คลังไหน มาจากเอกสารใด",
          en: "Goods in and production come out as lots with manufacture and expiry dates. See which lot sits in which warehouse and the document it came from.",
        },
        result: {
          th: "ตามล็อตย้อนกลับได้ และเรียงของตามวันหมดอายุ",
          en: "Trace any lot, and sort stock by expiry date.",
        },
      },
      {
        q: {
          th: "ต้นทุนขวด กล่อง และสูตร คิดในหัว ตั้งราคาขายแบบเดา",
          en: "Bottles, boxes and the formula are costed in our heads, so prices are a guess.",
        },
        title: {
          th: "สูตรการผลิตและใบสั่งผลิต",
          en: "Bill of materials and work orders",
        },
        body: {
          th: "สูตรระบุวัตถุดิบและบรรจุภัณฑ์ต่อชิ้น ใบสั่งผลิตเบิกตามสูตร บันทึกผลผลิตและของเสีย ต้นทุนผลิตไหลเข้าสินค้า",
          en: "The formula lists ingredients and packaging per piece. Work orders draw by the formula, record output and scrap, and production cost flows into the product.",
        },
        result: {
          th: "รู้ต้นทุนต่อชิ้นจริง ก่อนตั้งราคาหรือจัดโปร",
          en: "Know the real cost per piece before you price or run a promotion.",
        },
      },
      {
        q: {
          th: "แชทลูกค้าเข้ามาทุกช่องทาง แอดมินตอบไม่ทัน ไม่รู้ว่าใครเป็นลูกค้าประจำ",
          en: "Chats pour in from every channel. Admins can’t keep up or tell who our regulars are.",
        },
        title: {
          th: "กล่องแชทรวม",
          en: "One inbox for every chat",
        },
        body: {
          th: "7 ช่องทางในกล่องเดียว มอบหมายแอดมิน เห็นออเดอร์และแต้มของลูกค้าข้างแชท และให้ Tonbab AI ร่างคำตอบ",
          en: "Seven channels in one inbox. Assign an admin, see the customer’s orders and points beside the chat, and let Tonbab AI draft the reply.",
        },
        result: {
          th: "ตอบเร็วขึ้น ทุกแชทมีคนรับผิดชอบ",
          en: "Faster replies, and every chat has an owner.",
        },
      },
      {
        q: {
          th: "ลูกค้าซื้อครั้งเดียวแล้วหาย ไม่มีอะไรดึงให้กลับมาซื้อซ้ำ",
          en: "Customers buy once and vanish. We have nothing to bring them back.",
        },
        title: {
          th: "สมาชิก แต้ม และคูปอง",
          en: "Members, points, coupons",
        },
        body: {
          th: "สมัครผ่าน LINE ได้บัตรสมาชิก QR สะสมแต้มทุกบิล แลกของรางวัล ใช้คูปองที่ POS ของขวัญต้อนรับและวันเกิด ข่าวบนหน้าสมาชิก",
          en: "Join on LINE with a QR member card, earn points on every bill, redeem rewards, use coupons at the POS, welcome and birthday gifts, news on the LINE member page.",
        },
        result: {
          th: "ลูกค้ากลับมาซื้อซ้ำ และแบรนด์รู้จักลูกค้าตัวจริง",
          en: "Customers come back, and you know them by name.",
        },
      },
    ],
    flow: [],
    channels: [
      "line",
      "messenger",
      "instagram",
      "whatsapp",
      "shopee",
      "lazada",
      "tiktok",
    ],
    ai: {
      eyebrow: {
        th: "Tonbab AI สำหรับแบรนด์",
        en: "Tonbab AI for brands",
      },
      h1: {
        th: {
          pre: "อ่านใบสั่งซื้อจากตัวแทน",
          hl: "กรอกออเดอร์ให้",
        },
        en: {
          pre: "Reads your dealers’ POs,",
          hl: "fills in the order",
        },
      },
      lead: {
        th: "ทีมเล็กแต่ขายหลายช่องทาง ให้ AI อ่าน ร่าง และกรอกในหน้าจอที่ใช้อยู่แล้ว แล้วทีมตรวจและกดยืนยันเองทุกครั้ง",
        en: "A small team selling on many channels: the AI reads, drafts and fills inside the screens you already use, and your team checks and confirms every time.",
      },
      scenario: [
        {
          title: {
            th: "ตัวแทนส่งใบสั่งซื้อ",
            en: "A dealer sends a PO",
          },
          body: {
            th: "เป็นรูปถ่ายหรือไฟล์ จากร้านค้าและตัวแทนจำหน่าย",
            en: "As a photo or a file, from shops and resellers",
          },
        },
        {
          title: {
            th: "Tonbab AI อ่านและกรอก",
            en: "Tonbab AI reads and fills",
          },
          body: {
            th: "สินค้า จำนวน และราคา ลงเอกสารขายให้",
            en: "Items, quantities and prices go into the sales document",
          },
        },
        {
          title: {
            th: "ทีมขายตรวจและยืนยัน",
            en: "Sales checks and confirms",
          },
          body: {
            th: "ไม่มีอะไรบันทึก จนกว่าทีมจะกดยืนยัน",
            en: "Nothing is saved until your team confirms",
          },
        },
      ],
      uses: [
        {
          title: {
            th: "แนะนำคำตอบแชท",
            en: "Suggest chat replies",
          },
          body: {
            th: "ลูกค้าถามส่วนผสม วิธีใช้ หรือราคาส่ง AI ร่างคำตอบ แอดมินแก้แล้วกดส่ง",
            en: "A customer asks about ingredients, use or wholesale prices; the AI drafts, the admin edits and sends.",
          },
          where: {
            th: "กล่องแชท",
            en: "Chat inbox",
          },
        },
        {
          title: {
            th: "กฎตอบกลับอัตโนมัติ",
            en: "Auto-reply rules",
          },
          body: {
            th: "ตั้งกฎตอบคำถามที่เจอทุกวัน เช่น เวลาทำการ และค่าส่ง",
            en: "Set rules for the questions you get every day, such as opening hours and shipping fees.",
          },
          where: {
            th: "กล่องแชท",
            en: "Chat inbox",
          },
        },
        {
          title: {
            th: "หาลูกค้าซ้ำ",
            en: "Find duplicate customers",
          },
          body: {
            th: "ลูกค้าคนเดียวทักมาหลายช่องทาง AI ชี้รายชื่อที่น่าจะซ้ำ ให้ทีมตัดสินใจ",
            en: "One person writes from several channels; the AI flags likely duplicates for your team to decide.",
          },
          where: {
            th: "ลูกค้า",
            en: "Customers",
          },
        },
        {
          title: {
            th: "อ่านบิลและใบเสร็จ",
            en: "Read bills and receipts",
          },
          body: {
            th: "ค่าขนส่ง ค่าวัตถุดิบ และบิลผู้ขาย ถ่ายรูปแล้วกรอกให้ พร้อมแนะนำหมวดบัญชี",
            en: "Shipping, materials and supplier bills: snap it, the expense is filled with a suggested account.",
          },
          where: {
            th: "บัญชี",
            en: "Accounting",
          },
        },
        {
          title: {
            th: "แนะนำพิกัดศุลกากร",
            en: "Suggest HS codes",
          },
          body: {
            th: "นำเข้าขวด หัวน้ำหอม หรือวัตถุดิบ AI แนะนำพิกัด HS ให้ทีมตรวจ",
            en: "Importing bottles, fragrance or ingredients? The AI suggests an HS code for your team to check.",
          },
          where: {
            th: "นำเข้า",
            en: "Imports",
          },
        },
        {
          title: {
            th: "ถาม Tonbab",
            en: "Ask Tonbab",
          },
          body: {
            th: "ถามยอดขายแต่ละช่องทาง หรือล็อตที่ใกล้หมดอายุ เป็นภาษาพูด ภายใต้สิทธิ์ของแต่ละคน",
            en: "Ask for sales by channel or lots close to expiry, in plain words, within each person’s permissions.",
          },
          where: {
            th: "ทุกหน้า",
            en: "Everywhere",
          },
        },
      ],
    },
    modules: [
      {
        title: {
          th: "POS หน้าร้าน",
          en: "Shop POS",
        },
        items: [
          {
            th: "หลายร้าน หลายแบรนด์ PromptPay QR ใบเสร็จ 80 มม.",
            en: "Several shops and brands, PromptPay QR , 80 mm receipts",
          },
          {
            th: "ปิดกะมีสรุปยอด",
            en: "Shift close with a summary",
          },
        ],
      },
      {
        title: {
          th: "แพ็กและส่ง",
          en: "Pack and ship",
        },
        items: [
          {
            th: "สถานีแพ็กสแกนทีละชิ้น กันแพ็กเกิน พิมพ์ใบปะหน้า",
            en: "Pack station scans each piece, stops over-packing, prints labels",
          },
          {
            th: "ติดตามขนส่ง รับคืนสินค้า",
            en: "Tracking and returns",
          },
        ],
      },
      {
        title: {
          th: "การตลาด",
          en: "Marketing",
        },
        items: [
          {
            th: "แคมเปญ QR วัดว่าลูกค้าใหม่มาจากไหน",
            en: "QR campaigns show where new customers come from",
          },
          {
            th: "แบบฟอร์มลงทะเบียน",
            en: "Sign-up forms",
          },
        ],
      },
      {
        title: {
          th: "จัดซื้อและจ้างผลิต",
          en: "Purchasing and OEM",
        },
        items: [
          {
            th: "ใบขอซื้อ → ใบสั่งซื้อ → รับสินค้า และจ้างผลิตภายนอก",
            en: "Request → PO → goods in, contract manufacturing",
          },
          {
            th: "ต้นทุนนำเข้าปันส่วนเข้าสินค้า",
            en: "Import cost spread into product cost",
          },
        ],
      },
      {
        title: {
          th: "คลังสินค้า",
          en: "Warehouses",
        },
        items: [
          {
            th: "หลายคลัง โอนย้าย สต็อกฝากขาย",
            en: "Several warehouses, transfers, consignment stock",
          },
          {
            th: "นับสต็อกบนแท็บเล็ต",
            en: "Stock counts on a tablet",
          },
        ],
      },
      {
        title: {
          th: "บัญชีและภาษี",
          en: "Accounting and tax",
        },
        items: [
          {
            th: "ใบกำกับภาษี VAT ภ.พ.30 หัก ณ ที่จ่าย",
            en: "Tax invoices, VAT, PP.30, withholding tax",
          },
          {
            th: "งบการเงิน ลูกหนี้ เจ้าหนี้",
            en: "Statements, receivables, payables",
          },
        ],
      },
      {
        title: {
          th: "บุคลากร",
          en: "People",
        },
        items: [
          {
            th: "ลงเวลา ลา เงินเดือน ประกันสังคม",
            en: "Time, leave, payroll, social security",
          },
          {
            th: "เบิกค่าใช้จ่ายจากมือถือ",
            en: "Expense claims from a phone",
          },
        ],
      },
      {
        title: {
          th: "การควบคุม",
          en: "Control",
        },
        items: [
          {
            th: "บทบาท สายอนุมัติ บันทึกการใช้งาน",
            en: "Roles, approvals, audit log",
          },
          {
            th: "หลายบริษัทในบัญชีเดียว",
            en: "Several companies in one account",
          },
        ],
      },
    ],
    related: [
      {
        title: {
          th: "โรงงานรับผลิต OEM และ ODM",
          en: "OEM and ODM factories",
        },
        body: {
          th: "ใบสั่งผลิตต่อลูกค้า ล็อตและวันหมดอายุ ต้นทุนต่อชิ้นจริง วางบิลเมื่อส่งของ",
          en: "Work orders per customer, lots and expiry dates, real cost per piece, billing on delivery.",
        },
      },
      {
        title: {
          th: "แบรนด์ที่จ้างผลิต",
          en: "Brands that outsource production",
        },
        body: {
          th: "ใบสั่งจ้างผลิตภายนอก รับเข้าเป็นล็อต แล้วขายทุกช่องทาง",
          en: "Contract-manufacturing POs, goods received as lots, then sold in every channel.",
        },
      },
      {
        title: {
          th: "ร้านแบรนด์หลายสาขา",
          en: "Brand shops with branches",
        },
        body: {
          th: "POS ทุกสาขา โอนสต็อกระหว่างร้าน สมาชิกสะสมแต้มที่เคาน์เตอร์",
          en: "POS in every branch, transfers between shops, members earning points at the counter.",
        },
      },
    ],
    ctaH1: {
      th: {
        pre: "ตั้งแต่สูตรถึงงบการเงิน",
        hl: "บนข้อมูลชุดเดียว",
      },
      en: {
        pre: "From the formula to the statements,",
        hl: "on one set of data",
      },
    },
    ctaLead: {
      th: "การผลิต การขายทุกช่องทาง เงินเดือน และภาษี ใช้สินค้า ลูกค้า และสต็อกชุดเดียวกัน POS และสต็อกลงบัญชีให้อัตโนมัติ",
      en: "Production, sales in every channel, payroll and tax share the same products, customers and stock. POS and stock post to the books by themselves.",
    },
    steps: [
      {
        title: {
          th: "สมัครที่ app.tonbab.com",
          en: "Sign up at app.tonbab.com",
        },
        body: {
          th: "ด้วยอีเมล Google หรือ Microsoft มีตัวช่วยตั้งค่าบริษัท",
          en: "With email, Google or Microsoft; a guide sets up your company",
        },
      },
      {
        title: {
          th: "นำข้อมูลเข้า",
          en: "Bring your data in",
        },
        body: {
          th: "สินค้า สูตรการผลิต ลูกค้า และยอดยกมา จากไฟล์ Excel",
          en: "Products, formulas, customers and opening stock from Excel",
        },
      },
      {
        title: {
          th: "เชื่อมช่องทาง ชวนทีม",
          en: "Connect channels, invite the team",
        },
        body: {
          th: "เชื่อมร้านค้าและแชท กำหนดบทบาทให้แอดมิน",
          en: "Link your shops and chats, give each admin a role",
        },
      },
    ],
  },
];

export const industryBySlug = (slug: string) =>
  industries.find((i) => i.slug === slug);

/** Brochure PDFs served from static/brochures, in the visitor's language. */
export const brochureHref = (
  slug: IndustrySlug | "main",
  locale: "th" | "en",
) =>
  slug === "main"
    ? `/brochures/tonbab-brochure-${locale}.pdf`
    : `/brochures/tonbab-${slug}-${locale}.pdf`;
