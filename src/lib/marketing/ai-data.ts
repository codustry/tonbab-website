/**
 * /[locale]/ai content, plus the AI block on the home page. The page, its
 * Markdown twin (/md/<locale>/ai, llms-full.txt) and the FAQPage JSON-LD all
 * read from here, so they can never disagree.
 *
 * HONESTY RULES (CLAUDE.md). Every claim was checked on 2026-11-19 against the
 * app repo (codustry/workflow, origin/main) or the assistant's own docs:
 *
 *  Built-in AI = "Tonbab AI" (the main story). Owner, 2026-11-19: customer-facing
 *  copy never names the AI vendor — call it Tonbab AI. Never claim Tonbab built
 *  or trained its own model. Internally it
 *   - runs on Cloudflare Workers AI (same platform that hosts the app): $lib/server/ai/run.ts is the only code that
 *     calls the AI binding (unit test enforces it); models in
 *     $lib/shared/ai/models.ts. Optional AI Gateway with cache + logging OFF
 *     (skipCache, collectLog: false). Cloudflare: Workers AI keeps no customer
 *     content and doesn't train on it (developers.cloudflare.com/workers-ai/
 *     platform/data-usage/). No data-residency claim — there is no Thailand-only
 *     option.
 *   - weighted credits from one table ($lib/shared/ai/features.ts): receipt
 *     capture 1, AI Count 1 (2 when tiled). Refund on failure. Plan credits in
 *     plans.ts / PLAN_FACTS.
 *   - receipt capture: PR #1517 (/api/receipt-capture, ReceiptCapture.svelte,
 *     $lib/shared/ai/receipt-capture.ts): photo or PDF; Buddhist-era dates,
 *     tax-ID check digit, subtotal + VAT = total; input VAT only from a full tax
 *     invoice; vendor matched by tax ID then name; unsure fields highlighted;
 *     always a draft. My expenses (expense.self) and new vendor bill
 *     (accounting.post).
 *   - AI mark: AiBadge / AiCostNote on every AI feature (PR #1499).
 *   - builtInMore = the other live features in $lib/shared/ai/features.ts
 *     (checked 2026-12-30, each has a UI in the app; credits from that table).
 *   - Coming soon = docs/CLOUDFLARE-AI-PLAN.md (AI-5 slips, AI-6 Docs Q&A,
 *     AI-9 nameplate OCR). No dates.
 *
 *  Your own assistant (secondary)
 *   - MCP: src/routes/mcp, $lib/server/api/mcp.ts (Streamable HTTP), OAuth 2.1
 *     with Client ID Metadata Documents + Dynamic Client Registration, PKCE
 *     ($lib/server/api/oauth.ts), or a company API key as a Bearer header.
 *   - Tools = the operation registry (ops-read.ts / ops-read-more.ts /
 *     ops-write.ts / ops-phase1.ts / ops-phase2.ts / ops-sales.ts /
 *     ops-migration.ts and the ops-*.ts files listed in executor.ts OPS):
 *     278 tools = 171 reads + 74 writes + 33 migration writes (recounted
 *     2026-12-30 by running OPS on codustry/tonbab main @ ff1643e90, which
 *     added the Docs database tools; was 275 = 171 + 71 + 33 on 2026-12-18,
 *     219 = 136 + 50 + 33 on 2026-11-29 and 107 = 70 + 21 + 16 on
 *     2026-11-21). Writes
 *     create drafts (PR, stock count, expense claim, quotation, stock
 *     adjustment, stock transfer, delivery note), requests a person approves
 *     (leave), CRM records / updates within the person's CRM scope (company,
 *     deal, activity, lead, work update, deal stage move, close won/lost), or
 *     master data (create/edit product + product photo, create/edit
 *     warehouse; plan limits enforced). Some writes take effect at once (chat
 *     reply, assign / close a chat, reject a points claim, move / close own
 *     deals, saved records): see INSTRUCTIONS in $lib/server/api/mcp.ts.
 *     Nothing is approved, posted to the books or paid, except inside a
 *     data-migration job a person opens. Only send_chat_reply and
 *     decide_points_claim tell the assistant to ask first. Every write takes client_request_id (24 h retry key, same store as
 *     REST Idempotency-Key). Scopes re-checked against the person's role
 *     every call. API keys act as their
 *     creator with live permissions (#1524); CRM rows follow the reporting tree;
 *     tenant-guard.ts refuses any query not filtered to the caller's company.
 *   - Multi-company (#1530): the consent screen has a default company plus
 *     "Also allow these companies" (each ticked). Every tool takes `company`;
 *     each call re-checks membership + role in THAT company. Summary tools
 *     (sales_summary, ar_aging, ap_aging, profit_and_loss, stock_valuation)
 *     accept company "all" and answer per-company sections, never summed.
 *     API keys stay single-company. Payroll/salary/commission never exposed.
 *   - MCP never spends AI credits (mcp.ts has no credit call); it shares the
 *     plan's API quota (plans.ts API_LIMITS). Every plan and the trial can read; writes from Standard (Starter read-only); after a
 *     trial or plan ends the company is read-only. There is no Free plan.
 *   - Clients: Claude (support.claude.com custom connectors), Claude Code
 *     (code.claude.com/docs/en/mcp), ChatGPT developer mode / custom apps
 *     (OAuth only; Business/Enterprise/Edu), Gemini CLI (httpUrl + OAuth
 *     discovery). Left out: the Gemini app (custom apps limited to Spark tasks,
 *     OAuth problems reported) and Grok (auth for custom connectors not
 *     documented).
 */
import type { Bi } from "./compare-data";

export const MCP_URL = "https://api.tonbab.com/mcp";

export type AiState = "live" | "soon";

export interface BuiltInAi {
  key: string;
  title: Bi;
  body: Bi;
  /** Credits one use takes, as the app's weight table says. */
  credits: Bi;
  where: Bi;
  href?: string;
}

/** Live today. */
export const builtInLive: BuiltInAi[] = [
  {
    key: "receipt",
    title: {
      th: "สแกนใบเสร็จและใบกำกับภาษี",
      en: "Receipt and tax-invoice scan",
    },
    body: {
      th: "ถ่ายรูปหรืออัปโหลด PDF แล้ว AI กรอกผู้ขาย เลขผู้เสียภาษี เลขที่เอกสาร วันที่ ยอดก่อน VAT, VAT และยอดรวมให้ ระบบตรวจเลขผู้เสียภาษีและยอดรวมเอง ช่องที่ไม่แน่ใจจะไฮไลต์ให้ตรวจ แล้วคุณกดส่งเอง",
      en: "Take a photo or upload a PDF and AI fills in the vendor, tax ID, document number, date, subtotal, VAT and total. Tonbab checks the tax ID and the totals itself, highlights anything it isn't sure of, and you submit.",
    },
    credits: { th: "1 เครดิตต่อใบ", en: "1 credit per document" },
    where: {
      th: "เบิกค่าใช้จ่ายของฉัน (People) · บันทึกบิลซื้อ (บัญชี)",
      en: "My expenses (People) · new vendor bill (Accounting)",
    },
    href: "/features/ai-receipt-scan",
  },
  {
    key: "count",
    title: {
      th: "นับของจากรูปถ่าย (AI Count)",
      en: "Count stock from a photo (AI Count)",
    },
    body: {
      th: "ในสถานีแพ็ก ถ่ายรูปกองท่อ กล่อง หรือขวด AI จุดบนทุกชิ้นที่เห็น พนักงานแตะแก้ แล้วเก็บจำนวนพร้อมรูปหลักฐาน ไม่ปรับสต็อกเอง",
      en: "In the pack station, photograph a pile of pipes, boxes or bottles. AI puts a dot on every item it sees, staff tap to correct, and the count is saved with a proof photo. It never changes stock by itself.",
    },
    credits: { th: "1–2 เครดิตต่อรูป", en: "1–2 credits per photo" },
    where: {
      th: "สถานีแพ็ก (คีออสก์คลังสินค้า)",
      en: "Pack station (warehouse kiosk)",
    },
    href: "/features/ai-count",
  },
];

/** Also live today (listed compactly on /ai and in the Markdown twin). */
export const builtInMore: BuiltInAi[] = [
  {
    key: "chat",
    title: {
      th: "แนะนำคำตอบในกล่องแชท",
      en: "Reply suggestions in the chat inbox",
    },
    body: {
      th: "กด “แนะนำคำตอบ” แล้ว AI ร่างคำตอบจากข้อความในแชท คำตอบที่ร้านตั้งไว้ และสินค้าจริงพร้อมราคา พนักงานแก้และกดส่งเอง ไม่ส่งอัตโนมัติ",
      en: "Tap “Suggest reply” and AI drafts an answer from the conversation, your saved answers and your real products and prices. Staff edit and send; nothing is sent automatically.",
    },
    credits: { th: "1 เครดิตต่อครั้ง", en: "1 credit per tap" },
    where: { th: "กล่องแชท (Commerce)", en: "Chat inbox (Commerce)" },
  },
  {
    key: "schedule",
    title: {
      th: "อธิบายแผนการผลิตและงานซ่อม",
      en: "Explain the production and service schedule",
    },
    body: {
      th: "บนกระดานแผนแบบ Gantt กด “AI อธิบายแผน” เพื่อสรุปว่างานไหนจะช้าและติดตรงไหน พร้อมข้อเสนอการย้ายงานให้คุณตัดสินใจ",
      en: "On the Gantt-style schedule board, “AI explain the plan” says in plain words which jobs will be late and why, and suggests moves for you to decide.",
    },
    credits: { th: "1 เครดิตต่อครั้ง", en: "1 credit per run" },
    where: {
      th: "ตารางงาน (งานผลิตและงานบริการ)",
      en: "Schedule board (manufacturing and service)",
    },
  },
  {
    key: "crm-chat",
    title: { th: "ถาม Tonbab ในหน้า CRM", en: "Ask Tonbab on CRM pages" },
    body: {
      th: "ถามเรื่องลูกค้าและดีลด้วยภาษาของคุณ คำตอบมาจากข้อมูลที่คุณมีสิทธิ์เห็น ถ้าเสนอให้บันทึกอะไร คุณต้องกดยืนยันทุกครั้ง",
      en: "Ask about customers and deals in your own words. Answers come from what you're allowed to see, and anything it proposes to save waits for your confirmation.",
    },
    credits: { th: "2 เครดิตต่อคำถาม", en: "2 credits per question" },
    where: { th: "CRM", en: "CRM" },
  },
  {
    key: "voice",
    title: { th: "บันทึกเยี่ยมลูกค้าด้วยเสียง", en: "Voice visit notes" },
    body: {
      th: "พูดสรุปหลังเข้าพบ (ไม่เกิน 3 นาที) AI ถอดเสียงและกรอกช่องบันทึกให้ คุณตรวจแล้วกดบันทึก",
      en: "Talk through the visit (up to 3 minutes). AI transcribes it and fills in the activity fields for you to check and save.",
    },
    credits: { th: "2 เครดิตต่อครั้ง", en: "2 credits per note" },
    where: { th: "CRM", en: "CRM" },
  },
  {
    key: "card",
    title: { th: "สแกนนามบัตร", en: "Business-card scan" },
    body: {
      th: "ถ่ายรูปนามบัตร ได้ผู้ติดต่อและบริษัท พร้อมเช็กว่ามีอยู่ในระบบแล้วหรือยังก่อนสร้างใหม่",
      en: "Photograph a card to get the contact and company, checked against your records before anything new is created.",
    },
    credits: { th: "1 เครดิตต่อใบ", en: "1 credit per card" },
    where: { th: "CRM", en: "CRM" },
  },
  {
    key: "customer-po",
    title: { th: "อ่านใบสั่งซื้อของลูกค้า", en: "Customer PO reading" },
    body: {
      th: "อัปโหลดใบสั่งซื้อของลูกค้าที่รูปแบบไม่ตายตัว AI อ่านรายการสินค้าเพื่อเตรียมใบส่งของให้คุณตรวจ",
      en: "Upload a customer's purchase order in a layout Tonbab doesn't already know; AI reads the lines so you can check them into delivery notes.",
    },
    credits: { th: "1 เครดิตต่อเอกสาร", en: "1 credit per document" },
    where: { th: "นำเข้าใบส่งของ", en: "Delivery note import" },
  },
  {
    key: "quote",
    title: { th: "อ่านใบเสนอราคาของผู้ขาย", en: "Supplier quotation reading" },
    body: {
      th: "อัปโหลดใบเสนอราคา (PDF ตารางคำนวณ หรือรูป) แล้ว AI กรอกราคาลงตารางเปรียบเทียบให้ตรวจ",
      en: "Upload a supplier's quote (PDF, spreadsheet or photo) and AI fills the price comparison for you to check.",
    },
    credits: { th: "1 เครดิตต่อไฟล์", en: "1 credit per file" },
    where: {
      th: "เทียบราคาในใบขอซื้อ",
      en: "Price comparison on a purchase request",
    },
  },
  {
    key: "hs",
    title: { th: "แนะนำพิกัดศุลกากร (HS code)", en: "HS code suggestions" },
    body: {
      th: "AI เสนอพิกัดที่น่าจะใช่ 3 อันดับจากชื่อและรายละเอียดสินค้า คุณเป็นคนเลือก ไม่บันทึกเอง",
      en: "AI proposes three likely HS codes from the product's name and description. You pick; nothing is saved by itself.",
    },
    credits: { th: "1 เครดิตต่อสินค้า", en: "1 credit per product" },
    where: { th: "สินค้า", en: "Products" },
  },
  {
    key: "account",
    title: { th: "แนะนำบัญชีค่าใช้จ่าย", en: "Expense account suggestions" },
    body: {
      th: "ประวัติเดิมและกฎคำค้นทำงานก่อนโดยไม่เสียเครดิต บรรทัดที่ยังว่างให้ AI แนะนำบัญชีได้ในครั้งเดียว",
      en: "Past choices and keyword rules run first, free. AI can suggest accounts for the lines still blank in one go.",
    },
    credits: { th: "1 เครดิตต่อชุด", en: "1 credit per batch" },
    where: { th: "เอกสารบัญชี", en: "Accounting documents" },
  },
  {
    key: "wht",
    title: {
      th: "อ่านหนังสือรับรองหัก ณ ที่จ่าย (50 ทวิ)",
      en: "Withholding certificate reading",
    },
    body: {
      th: "อัปโหลด 50 ทวิ ที่ลูกค้าส่งมา แล้ว AI กรอกรายละเอียดภาษีหัก ณ ที่จ่ายให้ตรวจ",
      en: "Upload a customer's withholding tax certificate (50 Tawi) and AI fills in the details for you to check.",
    },
    credits: { th: "1 เครดิตต่อเอกสาร", en: "1 credit per document" },
    where: { th: "รับชำระเงิน (บัญชี)", en: "Customer receipts (Accounting)" },
  },
];

/** In progress — shown as "coming soon" only, never with a date. */
export const builtInSoon: { key: string; title: Bi; body: Bi; module: Bi }[] = [
  {
    key: "docs",
    module: { th: "Docs", en: "Docs" },
    title: { th: "ถาม-ตอบจากเอกสารบริษัท", en: "Q&A over your company docs" },
    body: {
      th: "ถามเช่น “คืนของให้ซัพพลายเออร์ทำยังไง” แล้วได้คำตอบพร้อมลิงก์ไปหน้า SOP ของบริษัทเอง เฉพาะหน้าที่คุณเปิดได้",
      en: "Ask “how do we return goods to a supplier?” and get an answer linked to your own SOP pages — only pages you can open.",
    },
  },
  {
    key: "slip",
    module: { th: "Commerce · บัญชี", en: "Commerce · Accounting" },
    title: { th: "อ่านสลิปโอนเงิน", en: "Payment-slip reading" },
    body: {
      th: "อ่านยอด เวลา และธนาคารจากสลิปที่ลูกค้าส่งมา AI ไม่เปลี่ยนสถานะเป็นจ่ายแล้วเอง",
      en: "Read the amount, time and bank from slips customers send. AI never marks anything paid by itself.",
    },
  },
  {
    key: "nameplate",
    module: { th: "Service · Operation", en: "Service · Operation" },
    title: {
      th: "อ่านป้ายรุ่นและหมายเลขซีเรียล",
      en: "Nameplate and serial reading",
    },
    body: {
      th: "ถ่ายรูปป้ายเครื่อง แล้วกรอกยี่ห้อ รุ่น และซีเรียลให้ พร้อมไฮไลต์ช่องที่ต้องตรวจ",
      en: "Photograph a machine's nameplate and the brand, model and serial are filled in, with fields to check highlighted.",
    },
  },
];

/** Privacy & safety — each line maps to code or the AI platform's own data-usage docs (see header). */
export const aiSafety: { key: string; title: Bi; body: Bi }[] = [
  {
    key: "infrastructure",
    title: {
      th: "ประมวลผลบนโครงสร้างพื้นฐานของเรา",
      en: "Processed on our infrastructure",
    },
    body: {
      th: "Tonbab AI ประมวลผลบนแพลตฟอร์มคลาวด์เดียวกับที่ระบบ Tonbab ทำงานอยู่ ไม่ส่งเอกสารของคุณไป ChatGPT, Claude, Gemini หรือแอป AI อื่น และไม่ต้องมีบัญชีกับบริการเหล่านั้น",
      en: "Tonbab AI runs on the same cloud platform that runs Tonbab. Your documents aren't sent to ChatGPT, Claude, Gemini or any other AI app, and no account with them is needed.",
    },
  },
  {
    key: "logging",
    title: { th: "ปิดการเก็บ log", en: "Logging off" },
    body: {
      th: "Tonbab AI ไม่เก็บ log และไม่แคชคำขอ เงื่อนไขของแพลตฟอร์มที่ใช้ประมวลผลระบุว่าไม่เก็บข้อมูลของลูกค้าหลังตอบคำขอ และไม่นำไปเทรนโมเดล ประวัติการใช้งานเก็บแค่ผลที่ได้ ไม่เก็บข้อความในเอกสาร",
      en: "Tonbab AI keeps no prompt logs and no cache, and the platform it runs on doesn't keep customer content after answering or use it to train models. The usage log records the outcome, not the document text.",
    },
  },
  {
    key: "tenant",
    title: { th: "แยกข้อมูลแต่ละบริษัท", en: "Each company kept apart" },
    body: {
      th: "ทุกการเรียก AI ผูกกับบริษัทของคุณ ผลลัพธ์ลงได้เฉพาะในข้อมูลของบริษัทนั้น ซึ่งฐานข้อมูลแยกแต่ละบริษัทออกจากกัน",
      en: "Every AI call is tied to your company, and results land only in that company's records, which the database keeps separate from every other company.",
    },
  },
  {
    key: "permissions",
    title: { th: "ทำได้ไม่เกินสิทธิ์ของคุณ", en: "Your permissions apply" },
    body: {
      th: "ปุ่ม AI แสดงเฉพาะคนที่มีสิทธิ์ทำงานนั้นอยู่แล้ว และผู้ช่วย AI ที่เชื่อมเองก็เห็นได้แค่ที่บทบาทของคุณเห็น",
      en: "An AI button only appears for people already allowed to do that job, and an assistant you connect sees only what your role can see.",
    },
  },
  {
    key: "drafts",
    title: { th: "เป็นฉบับร่างเสมอ", en: "Drafts, never auto-posted" },
    body: {
      th: "ใบเสร็จที่สแกนกลายเป็นฉบับร่างให้คุณตรวจก่อนส่ง AI Count ไม่ปรับสต็อก และไม่มี AI ตัวไหนอนุมัติ ลงบัญชี หรือจ่ายเงินแทนคน",
      en: "A scanned receipt becomes a draft you check before submitting, AI Count never changes stock, and no AI approves, posts or pays anything for you.",
    },
  },
  {
    key: "refund",
    title: { th: "ไม่สำเร็จ คืนเครดิต", en: "Failed? Credits back" },
    body: {
      th: "ถ้า AI อ่านไม่ออกหรือนับไม่สำเร็จ ระบบคืนเครดิตให้อัตโนมัติ เครดิตหมดก็ยังกรอกเองได้ตามปกติ",
      en: "If AI can't read a document or finish a count, the credits are given back automatically. Out of credits? You can still fill the form by hand.",
    },
  },
];

/** Real counts from the registry (see header): 171 reads + 74 writes + 33 migration writes = 278. */
export const MCP_TOOL_TOTAL = 278;
export const MCP_READ_TOTAL = 171;
/** Everyday writes: drafts, requests a person approves, and records or actions that take effect at once inside a person's permissions. */
export const MCP_WRITE_TOTAL = 74;
/** Writes that move history from the previous system, inside a migration job a person opens. */
export const MCP_MIGRATION_TOTAL = 33;

/**
 * What a connected assistant can reach, by area. `tools` = registry ops in
 * that area (the areas add up to MCP_TOOL_TOTAL). `writes` = what it can create
 * or change there. Area = registry tag, except: Events joins "account",
 * Commerce joins "sales", Parties joins "crm", Products joins "stock",
 * Documents (document flow) joins "accounting", Import issues joins
 * "migration", Workshop joins "make-service", vehicle tools (Logistics tag)
 * join "assets-fleet". Members and Chat are their own areas.
 */
export const mcpCoverage: {
  key: string;
  area: Bi;
  reads: Bi;
  tools: number;
  writes?: Bi;
}[] = [
  {
    key: "accounting",
    area: { th: "บัญชีและควบคุมต้นทุน", en: "Accounting and cost control" },
    reads: {
      th: "สรุปยอดขาย ลูกหนี้และเจ้าหนี้ค้างชำระตามอายุ กำไรขาดทุน งบทดลอง งบดุล รายงาน VAT บัญชีแยกประเภท ใบสำคัญ ใบแจ้งหนี้ บิลซื้อ ใบเสนอราคา รับ-จ่ายเงิน ผังบัญชี บัญชีธนาคาร (แสดงเลข 4 ตัวท้าย) สินทรัพย์ถาวรและมูลค่าตามบัญชี รหัส VAT และอัตราภาษีหัก ณ ที่จ่าย ปีบัญชีและสถานะการล็อกงวด เงินประกันผลงานคงค้าง เส้นทางเอกสารตั้งแต่ใบเสนอราคาถึงใบเสร็จ และกำไรขาดทุนแยกตามแผนกและศูนย์กำไร พร้อมรายการที่ยังไม่ได้ระบุแผนก และยอดโอนจากมาร์เก็ตเพลส (ยอดขาย ค่าธรรมเนียม และยอดที่ได้รับจริง)",
      en: "Sales summary, receivables and payables aging, profit and loss, trial balance, balance sheet, VAT report, general ledger, vouchers, invoices, bills, quotations, receipts and payments, chart of accounts, bank accounts (last 4 digits only), fixed assets and book value, VAT codes and withholding-tax rates, fiscal years and period locks, retention balances, the document trail from quotation to receipt, profit and loss by department and by profit center, with spend not yet assigned to a department, and marketplace payouts (sales, fees and what actually arrived)",
    },
    writes: {
      th: "ฉบับร่างใบเสนอราคา ใบแจ้งหนี้ บิลซื้อ และใบสำคัญรายวัน (คนตรวจและลงบัญชีเอง) บันทึกกฎจัดสรรค่าใช้จ่ายเข้าแผนก และระบุศูนย์ต้นทุน ศูนย์กำไร หรืองานให้รายการกำไรขาดทุนที่ลงบัญชีแล้ว (แสดงผลก่อนทำ ยอดและบัญชีไม่เปลี่ยน)",
      en: "Draft quotations, invoices, bills and journal vouchers (a person reviews and posts them); save a cost-center allocation rule; apply a cost center, profit center or job to posted P&L lines (previews first, amounts and accounts don't change)",
    },
    tools: 42,
  },
  {
    key: "stock",
    area: { th: "สินค้าและสต็อก", en: "Products and stock" },
    reads: {
      th: "สินค้า หน่วยนับ ยอดคงเหลือ คลัง ความเคลื่อนไหว ใบปรับยอดและเหตุผลการปรับยอด ใบโอนย้าย ล็อต ซีเรียล มูลค่าสต็อก (เฉพาะคนที่เห็นต้นทุน)",
      en: "Products, units of measure, stock levels, warehouses, movements, stock adjustments and their reason codes, transfers, lots, serials, stock valuation (only for people who can see costs)",
    },
    writes: {
      th: "เพิ่มและแก้ไขสินค้า (พร้อมรูปสินค้า) และคลัง ฉบับร่างใบตรวจนับ ใบปรับยอด และใบโอนย้ายสต็อก (คนกดบันทึกเอง)",
      en: "Add and edit products (with a product photo) and warehouses; draft stock counts, stock adjustments and stock transfers (a person posts them)",
    },
    tools: 26,
  },
  {
    key: "procurement",
    area: { th: "จัดซื้อและสัญญา", en: "Purchasing and contracts" },
    reads: {
      th: "ใบขอซื้อ ใบสั่งซื้อ ใบรับสินค้า การนำเข้า (บัตรต้นทุนนำเข้า ค่าใช้จ่ายหน้างาน ใบขนสินค้า และต้นทุนต่อรายการ) ใบตรวจรับงานบริการ ใบเบิกงวดงาน การขนส่งขาเข้า และกระดานจัดหาสินค้า",
      en: "Purchase requests, purchase orders, goods receipts, imports (the import cost card with charges, customs declarations and landed cost per line), service acceptances, progress claims, inbound shipments and the sourcing board",
    },
    writes: {
      th: "ฉบับร่างใบขอซื้อ ใบสั่งซื้อ ใบรับสินค้า ใบตรวจรับงานบริการ และใบเบิกงวดงาน แก้ใบขอซื้อ และแนบไฟล์เข้ากับเอกสารที่คุณแก้ไขได้ (คนอนุมัติและบันทึกเอง) วางแผนการขนส่งขาเข้าและเพิ่มเลขติดตาม รับ มอบหมาย ปล่อย และส่งต่อรายการจัดหา",
      en: "Draft purchase requests, purchase orders, goods receipts, service acceptances and progress claims; edit a purchase request; attach a file to a record you can edit (a person approves and posts); plan inbound shipments and add tracking numbers; claim, assign, release and hand over sourcing lines",
    },
    tools: 32,
  },
  {
    key: "sales",
    area: { th: "งานขาย", en: "Sales" },
    reads: {
      th: "ออเดอร์ ใบส่งของ และรายงานยอดขายหน้าร้านรายวัน",
      en: "Sales orders, delivery notes and the daily shop sales report",
    },
    writes: {
      th: "สร้างและแก้ไขฉบับร่างใบส่งของ (คนออกเอกสารเอง)",
      en: "Create and edit delivery note drafts (a person issues them)",
    },
    tools: 7,
  },
  {
    key: "logistics",
    area: { th: "การส่งของและขนส่ง", en: "Logistics and shipping" },
    reads: {
      th: "การคืนสินค้า รายการหยิบและแพ็ก พัสดุและไทม์ไลน์การติดตาม เที่ยววิ่ง และผู้ให้บริการขนส่ง",
      en: "Returns, pick and pack lists, shipments and their tracking timeline, trips and carriers",
    },
    writes: {
      th: "ฉบับร่างใบรับคืน ฉบับร่างเที่ยววิ่ง และบันทึกเหตุการณ์ของพัสดุ",
      en: "Draft returns and trips; add a shipment tracking event",
    },
    tools: 12,
  },
  {
    key: "crm",
    area: { th: "ลูกค้า ผู้ขาย และ CRM", en: "Customers, vendors and CRM" },
    reads: {
      th: "บริษัทคู่ค้าและสาขา ผู้ติดต่อ ลีด ดีล ไปป์ไลน์และขั้นตอนการขาย กิจกรรม แคมเปญหาลีด รหัสสินค้าของลูกค้า ฟิลด์ CRM ที่กำหนดเอง ประกาศประมูลภาครัฐ (e-GP) และรายงานไปป์ไลน์ ทั้งมูลค่าดีลที่เปิดอยู่ ยอดคาดการณ์ อัตราปิดการขาย และเหตุผลที่แพ้ดีล (ดีลและลีดเห็นตามสายงานเหมือนในแอป)",
      en: "Companies and their branches, contacts, leads, deals, pipelines and stages, activities, lead campaigns, customer part codes, CRM custom fields, public-tender notices (e-GP), and the pipeline report: open value, forecast, win rate and lost reasons (deals and leads follow your reporting line, like the app)",
    },
    writes: {
      th: "ลูกค้า/ผู้ขาย ลีด ดีล กิจกรรม อัปเดตงาน ย้ายขั้นตอนหรือปิดดีลที่คุณดูแลเป็นได้หรือแพ้ ค่าฟิลด์ที่กำหนดเอง รหัสสินค้าของลูกค้า และโอนข้อมูล CRM ของคนหนึ่งให้อีกคน (แสดงผลก่อนทำ)",
      en: "Customer/vendor, lead, deal, activity, work update; move a deal you're responsible for to another stage, or close it won or lost; custom field values; customer part codes; transfer one person's CRM records to another (previews first)",
    },
    tools: 31,
  },
  {
    key: "people",
    area: { th: "บุคลากร", en: "People" },
    reads: {
      th: "รายชื่อพนักงาน (ข้อมูลติดต่อเท่านั้น) วันลาคงเหลือของฉัน ใบลา ใบเบิกค่าใช้จ่าย เวลาเข้า-ออกงานของฉันและทีม รถส่วนตัวที่ฉันลงทะเบียนไว้ (สำหรับเบิกค่าเดินทาง) ผู้ที่อยู่ในช่วงทดลองงาน ทรัพย์สินที่พนักงานยืมไป และเช็กลิสต์การลาออก ไม่มีเงินเดือนรายคน การจ่ายเงินเดือน หรือเลขบัตรประชาชน",
      en: "Employee directory (contact details only), my leave balance, leave requests, expense claims, attendance for me and my team, my own registered cars (for mileage claims), people in probation, company items on loan to staff, and the offboarding checklist. Never individual salaries, payroll runs or ID numbers",
    },
    writes: {
      th: "ใบลาของตัวเอง (ผู้อนุมัติเป็นคนตัดสิน) ยกเลิกใบลาของตัวเอง ฉบับร่างใบเบิกค่าใช้จ่ายของตัวเอง และแนบใบเสร็จ",
      en: "Your own leave request (your approver decides) and cancelling it, your own expense claim draft, and attaching a receipt",
    },
    tools: 17,
  },
  {
    key: "make-service",
    area: { th: "การผลิตและงานบริการ", en: "Manufacturing and service" },
    reads: {
      th: "ใบสั่งผลิต Job Control พร้อมงบ ต้นทุน BOQ ความคืบหน้า งวดวางบิล และเวลาทำงาน (ต้นทุนเฉพาะคนที่เห็นต้นทุน) สูตรการผลิต (BOM) งานซ่อมบริการ ตารางงานช่าง และปฏิทินเวิร์กช็อป",
      en: "Work orders, job controls with budget, cost, bill of quantities, progress, billing milestones and time logs (cost only for people who can see costs), bills of materials, service jobs, the technician schedule and the workshop calendar",
    },
    writes: {
      th: "บันทึกชั่วโมงทำงานของตัวเองในงาน (ผู้จัดการงานอนุมัติ) บันทึกความคืบหน้า แก้ฉบับร่าง BOQ และงวดวางบิล สร้างและแก้ไขงานซ่อมบริการ (พร้อมรูป)",
      en: "Log your own hours on a job (the job's manager approves), record job progress, edit the draft BOQ and billing milestones, create and update service jobs (with photos)",
    },
    tools: 23,
  },
  {
    key: "assets-fleet",
    area: { th: "ทรัพย์สินและยานพาหนะ", en: "Assets and fleet" },
    reads: {
      th: "ทะเบียนทรัพย์สิน ประเภททรัพย์สิน เอกสารที่ใกล้หมดอายุ เลขไมล์และชั่วโมงใช้งาน งานบำรุงรักษาที่ถึงกำหนด ต้นทุนต่อทรัพย์สิน รวมถึงรถ บัตรรถ (บัตรน้ำมัน ทางด่วน) และรายการเติมน้ำมัน",
      en: "Asset register, asset classes, documents about to expire, meter readings, maintenance that is due, cost per asset, plus vehicles, vehicle cards (fuel, toll) and fuel transactions",
    },
    writes: {
      th: "แจ้งปัญหาของทรัพย์สิน และบันทึกเลขไมล์หรือชั่วโมงใช้งาน",
      en: "Report an asset problem; add a meter reading",
    },
    tools: 16,
  },
  {
    key: "docs",
    area: { th: "Docs", en: "Docs" },
    reads: {
      th: "ค้นหน้าเอกสาร อ่านหน้า และแถวในฐานข้อมูล",
      en: "Search pages, read a page, database rows",
    },
    writes: {
      th: "สร้างและแก้ไขหน้า สร้างฐานข้อมูล เพิ่มคอลัมน์ มุมมอง และแถว",
      en: "Create and edit pages; create databases and add columns, views and rows",
    },
    tools: 9,
  },
  {
    key: "account",
    area: {
      th: "งานรออนุมัติ คุณ และบริษัท",
      en: "Approvals, you and your companies",
    },
    reads: {
      th: "งานที่รอคุณอนุมัติ (ใบขอซื้อ ใบเบิกค่าใช้จ่าย ใบลา โอที และอื่น ๆ) รอนานสุดกี่วันพร้อมลิงก์ไปตัดสินใจใน Tonbab ฉันเป็นใคร บริษัทที่เชื่อมไว้และบทบาทในแต่ละบริษัท สมาชิกในบริษัท (ให้ผู้ช่วยเรียกชื่อคนได้ถูก) ประกาศของบริษัท เหตุการณ์ล่าสุด",
      en: "What's waiting for your approval (purchase requests, expense claims, leave, overtime and more), how long the oldest has waited and a link to decide it in Tonbab; who am I, the companies connected and your role in each, company members (so the assistant can name people), company announcements, recent events",
    },
    tools: 6,
  },
  {
    key: "members",
    area: { th: "สมาชิกและแต้มสะสม", en: "Members and loyalty" },
    reads: {
      th: "ค้นหาสมาชิกจากเบอร์โทร แต้มคงเหลือและประวัติแต้ม คำขอแต้มที่รอตรวจ ของรางวัล คูปอง แคมเปญการตลาด และฟอร์มกับคำตอบที่ส่งเข้ามา",
      en: "Find a member by phone, points balance and history, points claims waiting for review, rewards, coupons, marketing campaigns, and forms with their submissions",
    },
    writes: {
      th: "ปฏิเสธคำขอแต้ม (การอนุมัติทำใน Tonbab)",
      en: "Reject a points claim (approving stays in Tonbab)",
    },
    tools: 10,
  },
  {
    key: "chat",
    area: { th: "กล่องแชทรวมของทีม", en: "Shared chat inbox" },
    reads: {
      th: "แชทลูกค้าจาก LINE, Facebook, Instagram และร้านออนไลน์ ข้อความในแต่ละแชท และข้อความตอบกลับที่บันทึกไว้",
      en: "Customer chats from LINE, Facebook, Instagram and online shops, the messages in each chat, and saved replies",
    },
    writes: {
      th: "ส่งข้อความตอบลูกค้า (ผู้ช่วยแสดงข้อความและถามก่อน เฉพาะแชทที่ลูกค้าทักมาก่อน) มอบหมายแชทและปิดแชท (มีผลทันที)",
      en: "Send a reply to the customer (the assistant shows the text and asks first; only in chats the customer started), assign a chat and close it (effective at once)",
    },
    tools: 6,
  },
  {
    key: "migration",
    area: {
      th: "ย้ายข้อมูลจากระบบเดิม",
      en: "Moving from your previous system",
    },
    reads: {
      th: "ผู้ติดต่อ สินค้า บัญชีธนาคาร ยอดยกมา บัญชีแยกประเภท เอกสาร รับ-จ่ายเงิน ภาษีหัก ณ ที่จ่าย สินทรัพย์ถาวร และประวัติการซื้อ รวมถึงข้อมูล CRM ทำภายในงานย้ายข้อมูลที่คนเปิดไว้ มีการทดลองนำเข้า ดูก่อนย้อนกลับ และกระทบยอดก่อนมีคนอนุมัติ พร้อมรายงานและตรวจรายการที่นำเข้าติดปัญหา",
      en: "Contacts, products, bank accounts, opening balances, the ledger, documents, payments, withholding tax, fixed assets, purchase history and CRM data, inside a migration job a person opens, with dry runs, a rollback preview and a reconciliation before anyone signs off, plus reporting and reviewing import issues",
    },
    tools: 41,
  },
];

export interface ExamplePrompt {
  prompt: Bi;
  /** MCP tools (operation registry) the assistant calls. */
  tools: string[];
  draft?: boolean;
  /** Uses company: "all" — one answer section per company, never summed. */
  multiCompany?: boolean;
}

/** Each prompt is answerable with operations in ops-read.ts / ops-read-more.ts / ops-write.ts. */
export const examplePrompts: ExamplePrompt[] = [
  {
    prompt: {
      th: "สรุปยอดขายเดือนนี้ตามลูกค้า",
      en: "Summarize this month's sales by customer",
    },
    tools: ["sales_summary"],
  },
  {
    prompt: {
      th: "ลูกค้าคนไหนค้างจ่ายเกิน 30 วัน",
      en: "Which customers are more than 30 days overdue?",
    },
    tools: ["ar_aging"],
  },
  {
    prompt: {
      th: "กำไรขาดทุนเดือนนี้",
      en: "What's our profit and loss this month?",
    },
    tools: ["profit_and_loss"],
  },
  {
    prompt: {
      th: "ใบลาของฉันเหลือกี่วัน",
      en: "How many leave days do I have left?",
    },
    tools: ["my_leave_balance"],
  },
  {
    prompt: {
      th: "ยอดขายเดือนนี้ของทุกบริษัทที่ฉันดูแล แยกให้ดูทีละบริษัท",
      en: "This month's sales for each of my companies, one by one",
    },
    tools: ["list_my_companies", "sales_summary"],
    multiCompany: true,
  },
  {
    prompt: {
      th: "PO ไหนค้างรับของบ้าง",
      en: "Which POs are still waiting for delivery?",
    },
    tools: ["list_purchase_orders", "get_purchase_order"],
  },
  {
    prompt: {
      th: "สกรู M6 เหลือคลังไหนเท่าไหร่",
      en: "How many M6 screws are left in each warehouse?",
    },
    tools: ["get_stock_levels"],
  },
  {
    prompt: {
      th: "สร้างใบขอซื้อสกรู M6 500 ตัว",
      en: "Create a purchase request for 500 M6 screws",
    },
    tools: ["list_products", "create_purchase_request_draft"],
    draft: true,
  },
  {
    prompt: {
      th: "ร่างใบโอนสกรู M6 200 ตัวจากโรงงานไปหน้าร้าน",
      en: "Draft a transfer of 200 M6 screws from the factory to the shop",
    },
    tools: ["list_warehouses", "list_products", "create_stock_transfer_draft"],
    draft: true,
  },
  {
    prompt: {
      th: "SOP การคืนของให้ซัพพลายเออร์เขียนไว้ว่าอะไร",
      en: "What does our SOP say about returning goods to a supplier?",
    },
    tools: ["search_docs", "get_doc"],
  },
  {
    prompt: {
      th: "มีอะไรรอฉันอนุมัติบ้าง",
      en: "What's waiting for my approval?",
    },
    tools: ["list_my_approvals"],
  },
  {
    prompt: {
      th: "ไปป์ไลน์เดือนนี้เป็นยังไง อัตราปิดการขายเท่าไหร่",
      en: "How does our pipeline look, and what's our win rate?",
    },
    tools: ["crm_pipeline_report"],
  },
  {
    prompt: {
      th: "เปิดใบเบิกค่าแท็กซี่ไปหาลูกค้าเมื่อวาน 450 บาท",
      en: "Start an expense claim for yesterday's 450-baht taxi to a customer",
    },
    tools: ["create_expense_claim_draft"],
    draft: true,
  },
  {
    prompt: {
      th: "กำไรขาดทุนเดือนนี้แยกตามแผนก แผนกไหนมีค่าใช้จ่ายที่ยังไม่ได้ระบุ",
      en: "Profit and loss this month by department, and which spend isn't assigned to one yet?",
    },
    tools: ["department_profit_and_loss", "list_unassigned_spend"],
  },
  {
    prompt: {
      th: "ใบสั่งซื้อนำเข้าใบนี้ต้นทุนรวมต่อชิ้นเท่าไหร่ มีค่าใช้จ่ายอะไรบ้าง",
      en: "What's the landed cost per unit on this import PO, and which charges are in it?",
    },
    tools: ["get_import_costs"],
  },
  {
    prompt: {
      th: "เงินประกันผลงานที่เรายังถือไว้และที่ลูกค้าถือไว้ ตอนนี้เท่าไหร่ แยกตามงาน",
      en: "How much retention are we holding, and how much do customers hold from us, by job?",
    },
    tools: ["get_retention_balances"],
  },
  {
    prompt: {
      th: "รถคันไหนประกันหรือ พ.ร.บ. ใกล้หมด และเครื่องจักรตัวไหนถึงรอบบำรุงรักษา",
      en: "Which vehicle documents expire soon, and which machines are due for maintenance?",
    },
    tools: ["list_expiring_asset_documents", "list_maintenance_due"],
  },
  {
    prompt: {
      th: "เช็กลิสต์การลาออกของพนักงานคนนี้เหลือรายการไหนยังไม่เสร็จ และมีของบริษัทที่ต้องคืนอะไรบ้าง",
      en: "What's left on the offboarding checklist for this leaver, including company items to return?",
    },
    tools: ["get_offboarding_checklist", "list_employee_custody"],
  },
];

export interface AssistantGuide {
  key: "claude" | "chatgpt" | "gemini" | "claude-code";
  name: string;
  where: Bi;
  steps: Bi[];
  code?: string;
  note: Bi;
  doc: string;
}

/** Only clients that can really connect to Tonbab's MCP (see header). */
export const assistants: AssistantGuide[] = [
  {
    key: "claude",
    name: "Claude",
    where: {
      th: "claude.ai · แอปเดสก์ท็อป · มือถือ",
      en: "claude.ai · desktop app · mobile",
    },
    steps: [
      {
        th: "ใน Claude เปิด Settings › Connectors (บางเวอร์ชันอยู่ใต้ Customize) แล้วกด Add custom connector",
        en: "In Claude, open Settings › Connectors (under Customize in some versions) and choose Add custom connector.",
      },
      {
        th: "ตั้งชื่อ Tonbab แล้ววาง URL ด้านล่าง",
        en: "Name it Tonbab and paste the URL below.",
      },
      {
        th: "กด Connect เข้าสู่ระบบ Tonbab เลือกบริษัทหลัก ติ๊กบริษัทอื่นที่ให้ใช้ได้ (ถ้ามี) เลือกสิทธิ์ แล้วกดอนุญาต",
        en: "Click Connect, sign in to Tonbab, pick your default company, tick any other companies it may use, choose permissions, then allow.",
      },
    ],
    code: MCP_URL,
    note: {
      th: "แพ็กเกจ Team/Enterprise ของ Claude ให้เจ้าของบัญชีองค์กรเพิ่มตัวเชื่อมก่อน แพ็กเกจฟรีของ Claude เพิ่มตัวเชื่อมแบบกำหนดเองได้ 1 ตัว ตัวเชื่อมที่เพิ่มบนเว็บใช้ในแอปมือถือได้ด้วย",
      en: "On Claude Team or Enterprise an organization owner adds the connector first. Claude's free plan allows one custom connector. A connector added on the web also works in the mobile apps.",
    },
    doc: "https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp",
  },
  {
    key: "chatgpt",
    name: "ChatGPT",
    where: { th: "chatgpt.com (เว็บ)", en: "chatgpt.com (web)" },
    steps: [
      {
        th: "ผู้ดูแล workspace เปิด Developer mode / การสร้างตัวเชื่อม MCP แบบกำหนดเอง",
        en: "A workspace admin turns on Developer mode / custom MCP connectors.",
      },
      {
        th: "ใน ChatGPT ไปที่ Settings › Apps (Connectors) › Create แล้ววาง URL ด้านล่าง เลือกเข้าสู่ระบบแบบ OAuth",
        en: "In ChatGPT go to Settings › Apps (Connectors) › Create, paste the URL below and choose OAuth sign-in.",
      },
      {
        th: "เข้าสู่ระบบ Tonbab เลือกบริษัทหลัก ติ๊กบริษัทอื่นที่ให้ใช้ได้ (ถ้ามี) เลือกสิทธิ์ แล้วกดอนุญาต",
        en: "Sign in to Tonbab, pick your default company, tick any other companies it may use, choose permissions, then allow.",
      },
    ],
    code: MCP_URL,
    note: {
      th: "ตามเอกสารของ OpenAI ตอนนี้เปิดให้ workspace แบบ Business, Enterprise และ Edu เชื่อมได้ด้วย OAuth เท่านั้น (ใช้ API key ไม่ได้) และ ChatGPT อาจถามยืนยันก่อนสร้างฉบับร่าง",
      en: "Per OpenAI's docs this is available to Business, Enterprise and Edu workspaces today, OAuth only (API keys don't work here), and ChatGPT may ask you to confirm before it creates a draft.",
    },
    doc: "https://help.openai.com/en/articles/12584461",
  },
  {
    key: "gemini",
    name: "Gemini CLI",
    where: {
      th: "เทอร์มินัล (สำหรับนักพัฒนา)",
      en: "Terminal (for developers)",
    },
    steps: [
      {
        th: "เพิ่ม Tonbab ในไฟล์ ~/.gemini/settings.json ตามตัวอย่างด้านล่าง",
        en: "Add Tonbab to ~/.gemini/settings.json as below.",
      },
      {
        th: "เปิด gemini แล้วพิมพ์ /mcp auth tonbab เพื่อเข้าสู่ระบบ Tonbab ในเบราว์เซอร์",
        en: "Start gemini and run /mcp auth tonbab to sign in to Tonbab in your browser.",
      },
      {
        th: "เลือกบริษัทหลัก ติ๊กบริษัทอื่นที่ให้ใช้ได้ (ถ้ามี) เลือกสิทธิ์ แล้วกดอนุญาต",
        en: "Pick your default company, tick any other companies it may use, choose permissions, then allow.",
      },
    ],
    code: `{\n  "mcpServers": {\n    "tonbab": { "httpUrl": "${MCP_URL}" }\n  }\n}`,
    note: {
      th: "ใช้ httpUrl (ไม่ใช่ url) Gemini CLI ค้นหาการเข้าสู่ระบบ OAuth ของ Tonbab ให้เอง ส่วนแอป Gemini บนเว็บและมือถือยังเพิ่มตัวเชื่อมเองแบบนี้ไม่ได้ทั่วไป เราจึงไม่ได้ระบุไว้",
      en: "Use httpUrl (not url); Gemini CLI discovers Tonbab's OAuth sign-in by itself. The Gemini web and mobile app doesn't generally let you add your own connector like this yet, so we don't list it.",
    },
    doc: "https://geminicli.com/docs/tools/mcp-server/",
  },
  {
    key: "claude-code",
    name: "Claude Code",
    where: {
      th: "เทอร์มินัล (สำหรับนักพัฒนา)",
      en: "Terminal (for developers)",
    },
    steps: [
      { th: "รันคำสั่งด้านล่างครั้งเดียว", en: "Run the command below once." },
      {
        th: "ใน Claude Code พิมพ์ /mcp แล้วเลือก tonbab เพื่อเข้าสู่ระบบ",
        en: "In Claude Code, run /mcp and pick tonbab to sign in.",
      },
      {
        th: "เลือกบริษัทหลัก ติ๊กบริษัทอื่นที่ให้ใช้ได้ (ถ้ามี) เลือกสิทธิ์ แล้วกดอนุญาต",
        en: "Pick your default company, tick any other companies it may use, choose permissions, then allow.",
      },
    ],
    code: `claude mcp add --transport http tonbab ${MCP_URL}`,
    note: {
      th: "สคริปต์ที่ทำงานเองใช้ API key ของบริษัทแทนได้ โดยส่งเป็น header Authorization: Bearer",
      en: "For unattended scripts you can use a company API key instead, sent as an Authorization: Bearer header.",
    },
    doc: "https://code.claude.com/docs/en/mcp",
  },
];

export const aiFaq: { q: Bi; a: Bi }[] = [
  {
    q: {
      th: "ต้องสมัคร ChatGPT, Claude หรือ Gemini เพิ่มไหม?",
      en: "Do I need a ChatGPT, Claude or Gemini subscription?",
    },
    a: {
      th: "ไม่ต้อง Tonbab AI อย่างสแกนใบเสร็จและ AI Count อยู่ในระบบแล้ว และรวมอยู่ในแพ็กเกจผ่านเครดิต AI รายเดือน การเชื่อมผู้ช่วย AI ของคุณเองเป็นทางเลือกเสริมเท่านั้น",
      en: "No. Tonbab AI, such as receipt scan and AI Count, is built in and included in your plan through monthly AI credits. Connecting your own assistant is optional.",
    },
  },
  {
    q: {
      th: "เครดิต AI คืออะไร หมดแล้วเป็นยังไง?",
      en: "What are AI credits, and what if they run out?",
    },
    a: {
      th: "ทุกแพ็กเกจได้เครดิต AI ทุกเดือน: Starter 200, Standard 500, Business 2,000 และ Enterprise 5,000 (เพิ่มได้ตามตกลง) งาน AI ส่วนใหญ่ใช้ 1 เครดิต งานที่หนักกว่าใช้มากกว่านั้น สแกนใบเสร็จใช้ 1 เครดิต AI Count ใช้ 1–2 เครดิตต่อรูป ปุ่ม AI บอกจำนวนเครดิตก่อนกด เครดิตหมดแล้วยังกรอกเองได้ตามปกติ และเริ่มนับใหม่ทุกเดือนตามเวลาประเทศไทย",
      en: "Every plan gets monthly AI credits: Starter 200, Standard 500, Business 2,000, and Enterprise 5,000 (more as agreed). Most AI actions use 1 credit and heavier ones more: a receipt scan is 1, AI Count is 1–2 per photo. The AI button shows the cost before you tap. If credits run out you can still fill things in by hand, and they reset every month on Bangkok time.",
    },
  },
  {
    q: {
      th: "เชื่อม Claude หรือ ChatGPT แล้วใช้เครดิต AI ของ Tonbab ไหม?",
      en: "Does connecting Claude or ChatGPT use Tonbab AI credits?",
    },
    a: {
      th: "ไม่ใช้ ผู้ช่วยคิดและตอบด้วยบัญชี AI ของคุณเอง ฝั่ง Tonbab นับแค่จำนวนครั้งที่เรียกข้อมูลตามโควตา API ของแพ็กเกจ (Starter 1,000 ครั้งต่อวัน) ทุกแพ็กเกจและช่วงทดลองอ่านข้อมูลได้ ตั้งแต่ Standard และช่วงทดลองเขียนข้อมูลได้ด้วย ส่วน Starter อ่านได้อย่างเดียว เมื่อหมดช่วงทดลองหรือแพ็กเกจ บริษัทจะเป็นแบบอ่านอย่างเดียว",
      en: "No. The assistant thinks and answers on your own AI account. Tonbab only counts the data calls against your plan's API quota (Starter 1,000 calls a day). Every plan and the trial can read; Standard and up, and the trial, can also write (Starter is read-only); after a trial or plan ends, the company is read-only.",
    },
  },
  {
    q: {
      th: "Claude เห็นบริษัทไหนบ้าง?",
      en: "Which companies can Claude see?",
    },
    a: {
      th: "เฉพาะบริษัทที่คุณติ๊กตอนเชื่อมต่อ ทั้งบริษัทหลักและบริษัทอื่นที่เลือกเพิ่ม และในแต่ละบริษัทจะเห็นได้แค่ที่บทบาทของคุณในบริษัทนั้นเห็น เป็นแอดมินในบริษัทหนึ่งไม่ได้แปลว่าเป็นแอดมินในอีกบริษัท ทุกครั้งที่ถาม ระบบตรวจสิทธิ์ใหม่ในบริษัทนั้น ถ้าถามรวมทุกบริษัท คำตอบจะแยกเป็นทีละบริษัท ไม่รวมยอดข้ามบริษัท ผู้ช่วยไม่มีสิทธิ์เกินกว่าที่คุณมี ใช้ได้เหมือนกันกับ ChatGPT และ Gemini CLI",
      en: "Only the companies you tick when you connect: your default company plus any others you choose. In each one it sees only what your role in that company can see — being an admin in one company gives nothing in another — and every call is re-checked there. Ask across all your companies and the answer comes back one company at a time, never added together. It never gets more permission than you have. The same applies to ChatGPT and Gemini CLI.",
    },
  },
  {
    q: { th: "AI แม่นแค่ไหน?", en: "How accurate is the AI?" },
    a: {
      th: "เราไม่อ้างตัวเลขความแม่นยำ เพราะทุกงานออกแบบให้คนตรวจ สแกนใบเสร็จตรวจเลขผู้เสียภาษีและยอดรวมให้ และไฮไลต์ช่องที่ไม่แน่ใจ AI Count แสดงทุกจุดให้แก้ก่อนเก็บ และทุกอย่างเป็นฉบับร่างจนกว่าคุณจะส่ง",
      en: "We don't quote an accuracy figure, because every feature is built for a person to check. Receipt scan checks the tax ID and totals and highlights fields it isn't sure of, AI Count shows every dot to correct before saving, and everything stays a draft until you submit it.",
    },
  },
  {
    q: {
      th: "AI อนุมัติ ลงบัญชี หรือจ่ายเงินแทนเราได้ไหม?",
      en: "Can AI approve, post or pay anything?",
    },
    a: {
      th: "ไม่ได้ Tonbab AI ในตัวเตรียมข้อมูลและข้อเสนอให้คนตรวจ ส่วนผู้ช่วยที่เชื่อมผ่าน MCP การเขียนส่วนใหญ่เป็นฉบับร่างหรือคำขอให้คนตรวจและอนุมัติ แต่บางอย่างมีผลทันทีภายใต้สิทธิ์ของคุณ คือ ส่งข้อความตอบลูกค้า มอบหมายหรือปิดแชท ปฏิเสธคำขอแต้ม (อนุมัติไม่ได้) ย้ายหรือปิดดีลของคุณ และบันทึกข้อมูล เช่น บริษัท ลีด สินค้า คลัง หน้าเอกสาร กิจกรรม เวลาทำงาน ไม่มีการอนุมัติ ลงบัญชี หรือจ่ายเงินให้ ยกเว้นภายในงานย้ายข้อมูลที่คนเปิดไว้ ซึ่งนำเข้าประวัติเดิมและอาจสร้างใบสำคัญกลับรายการ (ต้องมีสิทธิ์บัญชี) ถ้าการเชื่อมต่อหลุดแล้วส่งซ้ำ ระบบบันทึกเพียงครั้งเดียว",
      en: "Nothing is approved, posted to the books or paid. Built-in Tonbab AI prepares data and suggestions for a person to check. With an assistant connected over MCP, most writes are drafts or requests a person reviews and approves, but some take effect at once under your permissions: a chat reply is sent to the customer, chats are assigned or closed, points claims are rejected (never approved), your deals are moved or closed, and records such as companies, leads, products, warehouses, doc pages, activities and time are saved. The one exception to posting is a data-migration job a person opens: it imports history and may create reversal vouchers (needs accounting permission). If a connection drops and a request is sent twice, it is saved once.",
    },
  },
  {
    q: {
      th: "ข้อมูลของเราถูกนำไปฝึก AI ไหม?",
      en: "Is our data used to train AI?",
    },
    a: {
      th: "Tonbab AI ไม่นำข้อมูลไปเทรนโมเดล แพลตฟอร์มที่ใช้ประมวลผลไม่เก็บข้อมูลของลูกค้าหลังตอบคำขอ และเราปิดการเก็บ log ไว้ ถ้าเชื่อมผู้ช่วยของคุณเอง ข้อมูลที่ผู้ช่วยดึงไปจะอยู่ภายใต้เงื่อนไขของผู้ให้บริการนั้น ควรตรวจการตั้งค่าข้อมูลในแพ็กเกจที่คุณใช้",
      en: "Not with Tonbab AI: your data isn't used to train models, the platform it runs on doesn't keep customer content after answering, and our logging is off. If you connect your own assistant, what it reads falls under that provider's terms — check the data settings of your plan with them.",
    },
  },
  {
    q: {
      th: "ปิดการเชื่อมผู้ช่วย AI ทั้งบริษัทได้ไหม?",
      en: "Can we turn assistant connections off for the whole company?",
    },
    a: {
      th: "ได้ ผู้ดูแลระบบปิดสวิตช์ “อนุญาตการเชื่อมต่อ AI (MCP)” ในหน้าตั้งค่า API ได้ทันที และแต่ละคนยกเลิกการเชื่อมต่อของตัวเองได้ทุกเมื่อในแท็บแอปที่เชื่อมต่อ",
      en: "Yes. An admin can switch off “Allow AI connectors (MCP)” in API settings and it takes effect immediately, and each person can disconnect their own connections any time from the Connected apps tab.",
    },
  },
];
