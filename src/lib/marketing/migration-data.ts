import type { Bi } from "./compare-data";

/** Visible FAQ on /migration — also emitted as FAQPage JSON-LD. */
export const migrationFaq: { q: Bi; a: Bi }[] = [
  {
    q: {
      th: "ย้ายข้อมูลจากโปรแกรมบัญชีเดิมมา Tonbab ได้ไหม?",
      en: "Can I move from my current accounting software to Tonbab?",
    },
    a: {
      th: "ได้ นำเข้าจากไฟล์ Excel หรือ CSV ที่ส่งออกจากโปรแกรมเดิม หรือเชื่อมต่อโปรแกรมเดิมกับ Tonbab ผ่าน API และผู้ช่วย AI เพื่อย้ายข้อมูลหลักและประวัติย้อนหลัง",
      en: "Yes. Import the Excel or CSV exports of your current software, or connect it to Tonbab through the API with an AI assistant to move master data and history.",
    },
  },
  {
    q: { th: "ย้ายอะไรได้บ้าง?", en: "What can be migrated?" },
    a: {
      th: "รายชื่อลูกค้าและผู้ขาย สินค้าและยอดยกมาพร้อมต้นทุน ผังบัญชี สมุดรายวันย้อนหลัง เอกสารขายและใบเสร็จ ค่าใช้จ่าย การจ่ายเงิน และภาษีหัก ณ ที่จ่าย — เอกสารที่นำเข้าเชื่อมกับรายการบัญชีโดยไม่ลงบัญชีซ้ำ",
      en: "Customers and vendors, products and opening stock with cost, chart of accounts, past journals, sales documents and receipts, expenses, payments and withholding tax — imported documents link to their vouchers without being posted twice.",
    },
  },
  {
    q: {
      th: "ใช้สองระบบคู่กันก่อนย้ายจริงได้ไหม?",
      en: "Can I run both systems until the switch?",
    },
    a: {
      th: "ได้ สำหรับบัญชี ผู้ช่วย AI ที่เชื่อมทั้งสองระบบซิงก์รายการใหม่และการแก้ไขเข้า Tonbab ได้ทุกวันจนถึงวันตัดยอด โดยตรวจด้วยการทดลองรันก่อนบันทึก",
      en: "Yes. For accounting, an AI assistant connected to both systems can sync new records and changes into Tonbab daily until your cut-over date, with a dry run before anything is saved.",
    },
  },
  {
    q: { th: "มีค่าใช้จ่ายไหม?", en: "Does it cost anything?" },
    a: {
      th: "นำเข้าจาก Excel ด้วยตัวเองได้ฟรี ถ้าต้องการให้ทีมเราตั้งค่าและย้ายข้อมูลให้ มีบริการตั้งค่าและย้ายข้อมูล ฿30,000–100,000 ครั้งเดียว (ประเมินตามขอบเขตงาน ก่อน VAT) ติดต่อทีมงานได้เลยครับ บริการนี้แยกจาก Priority support",
      en: "Self-service Excel import is free. If you want our team to set up and migrate for you, our setup service is ฿30,000–100,000 once (quoted by scope, before VAT) — contact us. It is separate from Priority support.",
    },
  },
  {
    q: {
      th: "ต้องหยุดใช้โปรแกรมเดิมทันทีไหม?",
      en: "Do I have to stop using my current software straight away?",
    },
    a: {
      th: "ไม่ต้อง เปิดใช้ Tonbab ทีละโมดูล เริ่มจากจุดที่เจ็บที่สุด เช่น จัดซื้อหรือสต็อก แล้วค่อยย้ายส่วนอื่นเมื่อพร้อม",
      en: "No. Turn Tonbab on one module at a time — start where it hurts most, such as purchasing or stock — and move the rest when you're ready.",
    },
  },
];
