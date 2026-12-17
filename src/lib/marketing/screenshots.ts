/**
 * Real app screenshots — captured from app.tonbab.com running against the
 * demo company "Thongdee Homeware (Demo)" (generated sample data only; no
 * real customer, tenant or person appears). Files live in static/screens as
 * <file>-<width>.{avif,webp}; regenerate with scripts/screens/optimize.mjs.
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
    en: "Tonbab home screen: today's sales, open orders, stock alerts and approvals waiting, on one page",
    th: "หน้าแรกของ Tonbab: ยอดขายวันนี้ ออเดอร์ที่ค้าง สต็อกที่ต้องเติม และงานที่รออนุมัติ ในหน้าเดียว",
  }),
  pos: desktop("pos", "/kiosk/pos", {
    en: "Tonbab POS on a counter screen: product grid on the left, the cart with total and PromptPay payment on the right",
    th: "หน้าจอ POS ของ Tonbab ที่หน้าร้าน: ตารางสินค้าด้านซ้าย ตะกร้าพร้อมยอดรวมและชำระด้วยพร้อมเพย์ด้านขวา",
  }),
  orders: desktop("orders", "/commerce/orders", {
    en: "Commerce orders list: orders from the shop, LINE and marketplaces in one table with channel, status and total",
    th: "รายการออเดอร์ในโมดูล Commerce: ออเดอร์จากหน้าร้าน LINE และมาร์เก็ตเพลสในตารางเดียว พร้อมช่องทาง สถานะ และยอดรวม",
  }),
  stock: desktop("stock", "/inventory/stock", {
    en: "Stock on hand by warehouse: quantity, reserved and available for every product, with low-stock items flagged",
    th: "สต็อกคงเหลือแยกตามคลัง: จำนวนคงเหลือ จอง และพร้อมขายของสินค้าทุกตัว พร้อมไฮไลต์สินค้าที่ใกล้หมด",
  }),
  crm: desktop("crm", "/crm/deals", {
    en: "CRM sales pipeline: deal cards in columns by stage, each with value, customer and owner",
    th: "ไปป์ไลน์การขายใน CRM: การ์ดดีลเรียงตามขั้นตอน แต่ละใบมีมูลค่า ลูกค้า และผู้รับผิดชอบ",
  }),
  chat: desktop("chat", "/commerce/chat", {
    en: "Shared chat inbox: conversations from LINE, Facebook and Instagram on the left, the open chat with the customer's orders on the right",
    th: "กล่องแชทรวม: บทสนทนาจาก LINE Facebook และ Instagram ด้านซ้าย แชทที่เปิดอยู่พร้อมออเดอร์ของลูกค้าด้านขวา",
  }),
  members: desktop("members", "/commerce/marketing/members", {
    en: "Members list for a shop loyalty programme: member tier, points balance and last visit for every member",
    th: "รายชื่อสมาชิกของร้าน: ระดับสมาชิก แต้มคงเหลือ และการมาใช้บริการล่าสุดของสมาชิกแต่ละคน",
  }),
  accounting: desktop("accounting", "/accounting", {
    en: "Accounting overview: income, expenses, money owed to you and money you owe, with the documents that need attention",
    th: "ภาพรวมบัญชี: รายรับ รายจ่าย ลูกหนี้ เจ้าหนี้ และเอกสารที่ต้องจัดการ",
  }),
  vat: desktop("vat", "/accounting/tax", {
    en: "Thai VAT report: output tax and input tax for the month, ready for the PP.30 return",
    th: "รายงานภาษีมูลค่าเพิ่ม: ภาษีขายและภาษีซื้อของเดือน พร้อมสำหรับยื่น ภ.พ.30",
  }),
  purchase: desktop("purchase", "/purchase-orders", {
    en: "Purchase orders list: each PO with supplier, status, amount and the request it came from",
    th: "รายการใบสั่งซื้อ: แต่ละใบมีผู้ขาย สถานะ ยอดเงิน และใบขอซื้อต้นทาง",
  }),
  leave: desktop("leave", "/people/leave", {
    en: "Leave requests in the People module: who is off, which leave type and the approval status",
    th: "คำขอลางานในโมดูล People: ใครลา ลาประเภทไหน และสถานะการอนุมัติ",
  }),
  ai: desktop("ai", "/commerce/chat", {
    en: "Tonbab AI suggesting a reply inside the chat inbox, marked with the AI badge and its credit cost",
    th: "Tonbab AI ช่วยร่างคำตอบในกล่องแชท พร้อมเครื่องหมาย AI และจำนวนเครดิตที่ใช้",
  }),
  service: desktop("service", "/service", {
    en: "Service module: today's service jobs with technician, customer site and status",
    th: "โมดูล Service: ใบงานบริการของวันนี้ พร้อมช่าง สถานที่ลูกค้า และสถานะ",
  }),
  docs: desktop("docs", "/docs", {
    en: "Docs module: the company wiki with spaces, pages and SOPs in Thai and English",
    th: "โมดูล Docs: คลังความรู้ของบริษัท แบ่งเป็นพื้นที่ หน้าเอกสาร และ SOP ภาษาไทยและอังกฤษ",
  }),
  "m-home": phone("m-home", "/dashboard", {
    en: "Tonbab on a phone: the home screen with today's numbers and shortcuts",
    th: "Tonbab บนมือถือ: หน้าแรกพร้อมตัวเลขของวันนี้และทางลัด",
  }),
  "m-leave": phone("m-leave", "/people/me", {
    en: "Employee self-service on a phone: leave balance and a button to request leave",
    th: "บริการตนเองของพนักงานบนมือถือ: วันลาคงเหลือ และปุ่มขอลางาน",
  }),
  "m-pos": phone("m-pos", "/kiosk/pos", {
    en: "Tonbab POS on a phone: tap products, see the total and take payment",
    th: "POS ของ Tonbab บนมือถือ: แตะเลือกสินค้า ดูยอดรวม และรับชำระเงิน",
  }),
  "m-orders": phone("m-orders", "/commerce/orders", {
    en: "Orders on a phone: every channel's orders in one list with status",
    th: "ออเดอร์บนมือถือ: ออเดอร์จากทุกช่องทางในรายการเดียวพร้อมสถานะ",
  }),
} satisfies Record<string, Shot>;

export type ShotKey = keyof typeof SHOTS;

/** Hero screen (desktop) + companion phone screen for each module page. */
export const MODULE_SHOTS: Record<string, { main: ShotKey; phone: ShotKey; more?: ShotKey }> = {
  operation: { main: "purchase", phone: "m-home", more: "stock" },
  commerce: { main: "orders", phone: "m-pos", more: "chat" },
  crm: { main: "crm", phone: "m-home" },
  people: { main: "leave", phone: "m-leave" },
  service: { main: "service", phone: "m-home" },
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
  "omnichannel-chat": "chat",
  "members-loyalty": "members",
  "crm-lead-campaigns": "crm",
};
