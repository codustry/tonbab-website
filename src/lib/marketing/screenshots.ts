/**
 * Real app screenshots — captured from app.tonbab.com running against the
 * demo company "Thongdee Homeware (Demo)" (generated sample data only; no
 * real customer, tenant or person appears). Files live in static/screens as
 * <file>-<width>.{avif,webp} (captured at 2x in headless Chrome, resized and
 * encoded with sharp: webp q80, avif q55).
 *
 * width/height are the intrinsic size of the largest file so <img> reserves
 * its box before loading (no layout shift). alt is bilingual and describes
 * what the screen shows, not just its name.
 */
import type { Bi } from "./compare-data";

export interface Shot {
  file: string;
  /** Path shown in the browser-frame address bar. */
  path: string;
  widths: number[];
  width: number;
  height: number;
  alt: Bi;
}

const desktop = (file: string, path: string, alt: Bi): Shot => ({
  file,
  path,
  widths: [960, 1600],
  width: 1600,
  height: 1000,
  alt,
});
const phone = (file: string, path: string, alt: Bi): Shot => ({
  file,
  path,
  widths: [390, 780],
  width: 780,
  height: 1688,
  alt,
});

export const SHOTS = {
  dashboard: desktop("dashboard", "/dashboard", {
    en: "Tonbab home screen: a greeting, quick actions such as scan a receipt or open the POS, today's to-dos and key numbers with trend charts",
    th: "หน้าแรกของ Tonbab: คำทักทาย ปุ่มลัดอย่างสแกนใบเสร็จหรือเปิดหน้าร้าน POS งานที่ต้องทำวันนี้ และตัวเลขสำคัญพร้อมกราฟแนวโน้ม",
  }),
  pos: desktop("pos", "/kiosk/pos", {
    en: "Tonbab POS at a shop counter: product tiles with stock counts on the left, the cart with VAT and a ฿950 total on the right",
    th: "หน้าจอ POS ของ Tonbab ที่หน้าร้าน: การ์ดสินค้าพร้อมจำนวนคงเหลือด้านซ้าย ตะกร้าพร้อม VAT และยอดรวม ฿950 ด้านขวา",
  }),
  orders: desktop("orders", "/commerce/orders", {
    en: "Commerce orders list: every order with its number, channel, total and payment status, filtered by stage",
    th: "รายการออเดอร์ในโมดูล Commerce: ทุกออเดอร์พร้อมเลขที่ ช่องทาง ยอดรวม และสถานะการชำระ กรองตามขั้นตอนได้",
  }),
  stock: desktop("stock", "/inventory/stock", {
    en: "Stock on hand: SKU count, low-stock and out-of-stock totals, stock value, and on-hand, reserved and available quantity per product and warehouse",
    th: "สต็อกคงเหลือ: จำนวน SKU สินค้าใกล้หมดและหมด มูลค่าสต็อก และจำนวนคงเหลือ จอง และพร้อมขาย แยกตามสินค้าและคลัง",
  }),
  crm: desktop("crm", "/crm", {
    en: "CRM home: follow-ups the system found from customer history, open deal value and won deals, with a Tonbab AI button to summarise",
    th: "หน้าแรก CRM: เรื่องที่ควรตามต่อจากประวัติลูกค้า มูลค่าดีลที่เปิดอยู่และดีลที่ปิดได้ พร้อมปุ่ม Tonbab AI ช่วยสรุป",
  }),
  "crm-accounts": desktop("crm-accounts", "/crm/accounts", {
    en: "CRM customer accounts: each business customer with contact, province, sales this year and last order date",
    th: "ลูกค้าองค์กรใน CRM: ลูกค้าแต่ละรายพร้อมผู้ติดต่อ จังหวัด ยอดขายปีนี้ และวันที่สั่งซื้อล่าสุด",
  }),
  accounting: desktop("accounting", "/accounting", {
    en: "Accounting overview: income, expenses, net profit, cash, receivables and payables with 12-month trend lines",
    th: "ภาพรวมบัญชี: รายได้ ค่าใช้จ่าย กำไรสุทธิ เงินสด ลูกหนี้ และเจ้าหนี้ พร้อมกราฟย้อนหลัง 12 เดือน",
  }),
  vat: desktop("vat", "/accounting/tax", {
    en: "Tax filing screen: the PP.30 VAT return for the month with output tax, input tax and tax to pay, plus a Tonbab AI document check",
    th: "หน้ายื่นภาษี: แบบ ภ.พ.30 ของเดือน แสดงภาษีขาย ภาษีซื้อ และภาษีที่ต้องชำระ พร้อมการตรวจเอกสารด้วย Tonbab AI",
  }),
  purchase: desktop("purchase", "/purchase-orders", {
    en: "Purchase orders list: each PO with supplier, date, amount and status",
    th: "รายการใบสั่งซื้อ: แต่ละใบมีผู้ขาย วันที่ ยอดเงิน และสถานะ",
  }),
  leave: desktop("leave", "/people/leave", {
    en: "Leave management in the People module: pending approvals and every leave request with type, date, days and status",
    th: "การจัดการวันลาในโมดูล People: คำขอที่รออนุมัติ และคำขอลาทั้งหมดพร้อมประเภท วันที่ จำนวนวัน และสถานะ",
  }),
  docs: desktop("docs", "/docs", {
    en: "Docs module: the company wiki home with recent pages such as SOPs and product specs, templates and spaces",
    th: "โมดูล Docs: หน้าแรกคลังความรู้ของบริษัท มีหน้าล่าสุดอย่าง SOP และสเปกสินค้า เทมเพลต และพื้นที่ทำงาน",
  }),
  commerce: desktop("commerce", "/commerce", {
    en: "Commerce dashboard: net sales, gross profit, orders and items for the last 7 days, with sales by channel",
    th: "แดชบอร์ด Commerce: ยอดขายสุทธิ กำไรขั้นต้น จำนวนออเดอร์และชิ้น 7 วันล่าสุด พร้อมยอดขายแยกตามช่องทาง",
  }),
  people: desktop("people", "/people", {
    en: "People module home: shortcuts for leave, profile, calendar and approvals, with headcount and upcoming deadlines",
    th: "หน้าแรกโมดูล People: ทางลัดขอลา โปรไฟล์ ปฏิทิน และอนุมัติ พร้อมจำนวนพนักงานและกำหนดการที่ใกล้ถึง",
  }),
  "m-home": phone("m-home", "/dashboard", {
    en: "Tonbab on a phone: the home screen with quick actions, today's to-dos and key numbers",
    th: "Tonbab บนมือถือ: หน้าแรกพร้อมปุ่มลัด งานที่ต้องทำวันนี้ และตัวเลขสำคัญ",
  }),
  "m-orders": phone("m-orders", "/commerce/orders", {
    en: "Orders on a phone: a list of orders with totals and paid status",
    th: "ออเดอร์บนมือถือ: รายการออเดอร์พร้อมยอดรวมและสถานะชำระแล้ว",
  }),
  "m-crm": phone("m-crm", "/crm", {
    en: "CRM on a phone: follow-ups to make today, each with an Open button and a reminder",
    th: "CRM บนมือถือ: เรื่องที่ควรตามวันนี้ แต่ละเรื่องมีปุ่มเปิดดูและการเตือน",
  }),
  "m-leave": phone("m-leave", "/people/leave", {
    en: "Leave on a phone: pending approvals and approved leave with type, date and days",
    th: "วันลาบนมือถือ: คำขอรออนุมัติ และวันลาที่อนุมัติแล้วพร้อมประเภท วันที่ และจำนวนวัน",
  }),
  "m-pos": phone("m-pos", "/kiosk/pos", {
    en: "Tonbab POS on a phone: tap product tiles to add them, then pay — four items, ฿950",
    th: "POS ของ Tonbab บนมือถือ: แตะการ์ดสินค้าเพื่อเพิ่มลงตะกร้า แล้วรับชำระ — 4 รายการ ฿950",
  }),
  "m-people": phone("m-people", "/people", {
    en: "People on a phone: big buttons to request leave, view your profile and approve requests",
    th: "People บนมือถือ: ปุ่มใหญ่สำหรับขอลา ดูโปรไฟล์ และอนุมัติคำขอ",
  }),
} satisfies Record<string, Shot>;

export type ShotKey = keyof typeof SHOTS;

/** Hero screen (desktop) + companion phone screen for each module page. */
export const MODULE_SHOTS: Record<
  string,
  { main: ShotKey; phone: ShotKey; more?: ShotKey }
> = {
  operation: { main: "stock", phone: "m-home", more: "purchase" },
  commerce: { main: "commerce", phone: "m-pos", more: "orders" },
  crm: { main: "crm", phone: "m-crm", more: "crm-accounts" },
  people: { main: "people", phone: "m-leave", more: "leave" },
  docs: { main: "docs", phone: "m-home" },
  accounting: { main: "accounting", phone: "m-home", more: "vat" },
};

/** Real screen for a /features page (falls back to the drawn visual). */
export const FEATURE_SHOTS: Record<string, ShotKey> = {
  pos: "pos",
  inventory: "stock",
  "international-procurement": "purchase",
  "thai-tax": "vat",
  "sales-channels": "orders",
  "crm-lead-campaigns": "crm",
};
