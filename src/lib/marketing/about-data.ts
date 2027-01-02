import { MCP_TOOL_TOTAL } from "./ai-data";
import type { Bi } from "./compare-data";

export const whatFaq: { q: Bi; a: Bi }[] = [
  {
    q: { th: "Tonbab (ต้นแบบ) คืออะไร?", en: "What is Tonbab (ต้นแบบ)?" },
    a: {
      th: "Tonbab (ต้นแบบ) คือระบบ ERP ออนไลน์ภาษาไทยสำหรับ SME พัฒนาโดยบริษัท โคดัสทรี (ประเทศไทย) จำกัด รวมจัดซื้อ สต็อก การผลิต POS CRM งานบริการ บุคคลและเงินเดือน คลังความรู้ และบัญชีไทย ไว้ในฐานข้อมูลเดียว ใช้งานที่ app.tonbab.com บนเว็บ มือถือ และแท็บเล็ต ทดลองใช้ฟรี 30 วัน",
      en: "Tonbab (ต้นแบบ) is a Thai-first cloud ERP for SMEs, built by Codustry (Thailand) Co., Ltd. It keeps purchasing, inventory, manufacturing, POS, CRM, service, HR & payroll, a company wiki and Thai accounting in one database, at app.tonbab.com on web, phone and tablet. There is a 30-day free trial.",
    },
  },
  {
    q: { th: "ชื่อ ต้นแบบ แปลว่าอะไร?", en: "What does the name mean?" },
    a: {
      th: "ต้นแบบ แปลว่า Master Plan — แบบแปลนหลักที่ทุกฝ่ายทำงานตาม",
      en: 'ต้นแบบ (Tonbab) means "master plan" in Thai — the blueprint every team works from.',
    },
  },
  {
    q: { th: "Tonbab ราคาเท่าไร?", en: "How much does Tonbab cost?" },
    a: {
      th: "มี Starter ฿9,900/ปี, Standard ฿24,900/ปี, Business ฿49,900/ปี และ Enterprise เริ่มต้น ฿120,000/ปี ราคาก่อน VAT 7% ชำระรายปีเท่านั้น (เฉลี่ยประมาณ ฿825, ฿2,075 และ ฿4,158 ต่อเดือนสำหรับ Starter, Standard และ Business) ทุกแพ็กเกจได้ครบทุกโมดูลหลัก ผู้ใช้ไม่จำกัด และภาษีไทยครบ ส่วน Business ขึ้นไปเพิ่มการควบคุมสำหรับบริษัทที่โตขึ้น เช่น อนุมัติตามวงเงิน ทีมขายตามเขต ศูนย์ต้นทุน SSO งานคุณภาพ และมาตรฐานและการตรวจประเมิน ไม่มีแพ็กเกจฟรี แต่บริษัทใหม่ทดลองใช้ Business ฟรี 30 วัน (สูงสุด 90 วันเมื่อมีทีมขายดูแล) ไม่ต้องใช้บัตร หลังจากนั้นบัญชีเป็นแบบอ่านอย่างเดียวจนกว่าจะเลือกแพ็กเกจ เครดิต AI ต่อเดือน Starter 200, Standard 500, Business 2,000 และ Enterprise 5,000 (เพิ่มได้ตามตกลง) ทุกแพ็กเกจมีซัพพอร์ตทางโทรศัพท์ แชท และ LINE ส่วนสาขามีเฉพาะ Enterprise",
      en: "Starter ฿9,900/yr, Standard ฿24,900/yr, Business ฿49,900/yr and Enterprise from ฿120,000/yr, before 7% VAT, billed yearly only (about ฿825, ฿2,075 and ฿4,158 a month for Starter, Standard and Business). Every plan has every core module, unlimited users and full Thai tax; Business and up add control for growing companies, such as approval rules by amount, sales territories, cost centres, SSO, Quality, and Compliance & Audits. There is no free plan, but every new company gets a free 30-day Business trial (up to 90 days with a sales rep) with no card needed; afterwards the account is read-only until a plan is chosen. Monthly AI credits: Starter 200, Standard 500, Business 2,000, Enterprise 5,000 (more as agreed). Support by phone, chat and LINE is on every plan, and branches come with Enterprise.",
    },
  },
  {
    q: {
      th: "Tonbab ต่างจากโปรแกรมบัญชีออนไลน์อย่างไร?",
      en: "How is Tonbab different from online accounting software?",
    },
    a: {
      th: "โปรแกรมบัญชีเน้นเอกสารขาย-ซื้อและภาษี Tonbab เป็น ERP ที่ครอบคลุมงานก่อนถึงบัญชีด้วย เช่น จัดซื้อพร้อมเทียบราคาต้นทุนถึงคลัง การผลิตตาม BOM ต้นทุนงาน POS แอปหน้างาน CRM และเงินเดือน และมีโมดูลบัญชีไทยของ Tonbab เองในทุกแพ็กเกจ",
      en: "Accounting software focuses on sales/purchase documents and tax. Tonbab is an ERP that also covers the work before the books — landed-cost purchasing, BOM manufacturing, job costing, POS, floor kiosks, CRM and payroll. Tonbab's own Thai Accounting module is included in every plan.",
    },
  },
  {
    q: {
      th: "ใช้กับ AI อย่าง ChatGPT หรือ Claude ได้ไหม?",
      en: "Does it work with AI assistants like ChatGPT or Claude?",
    },
    a: {
      th: `ได้ Tonbab มี MCP server ที่ผู้ช่วย AI ซึ่งรองรับ MCP เชื่อมต่อด้วย OAuth เฉพาะบริษัทที่ผู้ใช้ติ๊กและตามบทบาทของผู้ใช้ในแต่ละบริษัท (${MCP_TOOL_TOTAL} เครื่องมือ รวมถึงบัญชีและกำไรขาดทุนตามแผนก ยอดโอนจากมาร์เก็ตเพลส สต็อก จัดซื้อและต้นทุนนำเข้า สัญญาและเงินประกันผลงาน CRM สมาชิกและแต้มสะสม กล่องแชทรวมของทีม ทรัพย์สินและยานพาหนะ งานรออนุมัติ และวันลา สร้างฉบับร่างเอกสารต่าง ๆ เช่น ใบเสนอราคา ใบส่งของ ใบปรับยอดและใบโอนย้ายสต็อก และเพิ่มหรือแก้ไขสินค้าและคลังได้) และมี REST API สำหรับ Zapier, Make หรือระบบภายใน การเขียนส่วนใหญ่เป็นฉบับร่างหรือคำขอให้คนตรวจและอนุมัติ บางอย่างมีผลทันทีภายใต้สิทธิ์ของผู้ใช้ เช่น ตอบแชทลูกค้าและปฏิเสธคำขอแต้ม (ผู้ช่วยถามก่อน) มอบหมายแชท และบันทึกข้อมูล ไม่มีการอนุมัติ ลงบัญชี หรือจ่ายเงินให้ (ยกเว้นงานย้ายข้อมูลที่คนเปิดไว้)`,
      en: `Yes. Tonbab has an MCP server that MCP-capable assistants connect to with OAuth, limited to the companies the user ticks and their role in each (${MCP_TOOL_TOTAL} tools, including accounting and profit and loss by department, marketplace payouts, stock, purchasing and import costs, contracts and retention, CRM, members and loyalty, the shared chat inbox, assets and fleet, approvals and leave; it can draft documents such as quotations, delivery notes, stock adjustments and transfers, and add or edit products and warehouses), plus a REST API for Zapier, Make or in-house systems. Most writes are drafts or requests for a person to review and approve; some take effect at once under the user's permissions, such as sending a chat reply or rejecting a points claim (the assistant asks first), assigning a chat, and saving records. Nothing is approved, posted or paid, except inside a data-migration job a person opens.`,
    },
  },
];
