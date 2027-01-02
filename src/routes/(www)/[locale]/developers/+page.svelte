<script lang="ts">
	/**
	 * Developers & AI — the public face of the Tonbab API (api.tonbab.com/v1)
	 * and the MCP AI connector (api.tonbab.com/mcp). Endpoint details live in
	 * the API reference (api.tonbab.com/docs) — this page explains, it never
	 * duplicates endpoint docs. Limits mirror the product's plans.ts API_LIMITS.
	 */
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import type { Bi } from '$lib/marketing/compare-data';
	import {
		ArrowRight, Bot, KeyRound, FlaskConical, Webhook, ListTree, FileCode2, ShieldCheck, FilePen, UserCheck,
		Unplug, Check, Eye, Building2, RotateCcw
	} from 'lucide-svelte';
	import { MCP_TOOL_TOTAL } from '$lib/marketing/ai-data';

	let { data } = $props();
	const locale = $derived.by(() => toLocale(data.locale));
	const t = $derived.by(() => (b: Bi) => (locale === 'th' ? b.th : b.en));

	const API_DOCS = 'https://api.tonbab.com/docs';
	const MCP_URL = 'https://api.tonbab.com/mcp';

	const steps: { title: Bi; body: Bi; code?: string }[] = [
		{
			title: { en: 'Add Tonbab by URL', th: 'เพิ่ม Tonbab ด้วย URL' },
			body: {
				en: 'In Claude, ChatGPT or Gemini CLI, add a custom connector and paste this address:',
				th: 'ใน Claude, ChatGPT หรือ Gemini CLI เพิ่มตัวเชื่อมแบบกำหนดเอง (custom connector) แล้ววางที่อยู่นี้:'
			},
			code: MCP_URL
		},
		{
			title: { en: 'Sign in and choose', th: 'เข้าสู่ระบบและเลือกสิทธิ์' },
			body: {
				en: 'Sign in with your Tonbab account, pick your default company, tick any other companies it may use, and choose what the assistant may see and do.',
				th: 'เข้าสู่ระบบด้วยบัญชี Tonbab เลือกบริษัทหลัก ติ๊กบริษัทอื่นที่ให้ใช้ได้ (ถ้ามี) แล้วเลือกว่าจะให้ผู้ช่วยเห็นและทำอะไรได้บ้าง'
			}
		},
		{
			title: { en: 'Ask in your own words', th: 'ถามด้วยภาษาของคุณเอง' },
			body: {
				en: '“Which customers are more than 30 days overdue?” · “Profit and loss this month?” · “Draft a purchase request for 200 cartons from our usual supplier.”',
				th: '“ลูกค้าคนไหนค้างจ่ายเกิน 30 วัน” · “กำไรขาดทุนเดือนนี้” · “ร่างใบขอซื้อกล่อง 200 ใบจากผู้ขายเจ้าประจำให้หน่อย”'
			}
		}
	];

	const canRead: Bi[] = [
		{ en: 'Your approvals inbox — what is waiting for you to approve, how long it has waited, and a link to decide it in Tonbab', th: 'งานรออนุมัติ — มีอะไรรอคุณอนุมัติ รอมานานเท่าไหร่ พร้อมลิงก์ไปตัดสินใจใน Tonbab' },
		{ en: 'Accounting and cost control — sales summary, receivables and payables aging, profit and loss (also by department and profit center), balance sheet, trial balance, ledger, invoices, bills, payments, retention balances, marketplace payouts', th: 'บัญชีและควบคุมต้นทุน — สรุปยอดขาย ลูกหนี้/เจ้าหนี้ตามอายุ กำไรขาดทุน (แยกตามแผนกและศูนย์กำไรได้) งบดุล งบทดลอง บัญชีแยกประเภท ใบแจ้งหนี้ บิลซื้อ รับ-จ่ายเงิน เงินประกันผลงานคงค้าง ยอดโอนจากมาร์เก็ตเพลส' },
		{ en: 'Products and stock — levels, movements, lots, serials, valuation (cost-gated)', th: 'สินค้าและสต็อก — ยอดคงเหลือ ความเคลื่อนไหว ล็อต ซีเรียล มูลค่า (เฉพาะคนที่เห็นต้นทุน)' },
		{ en: 'Purchasing and contracts — PRs, POs, goods receipts, import cost cards, service acceptances, progress claims', th: 'จัดซื้อและสัญญา — PR, PO, ใบรับสินค้า บัตรต้นทุนนำเข้า ใบตรวจรับงานบริการ ใบเบิกงวดงาน' },
		{ en: 'Sales and logistics — orders, delivery notes, returns, shipments and tracking, trips', th: 'งานขายและการขนส่ง — ออเดอร์ ใบส่งของ การคืนสินค้า พัสดุและการติดตาม เที่ยววิ่ง' },
		{ en: 'CRM — customers, contacts, leads, deals, activities, and the pipeline report (forecast, win rate, lost reasons)', th: 'CRM — ลูกค้า ผู้ติดต่อ ลีด ดีล กิจกรรม และรายงานไปป์ไลน์ (ยอดคาดการณ์ อัตราปิดการขาย เหตุผลที่แพ้ดีล)' },
		{ en: 'People — my leave balance, leave requests, expense claims, attendance, probation and offboarding checklists', th: 'บุคลากร — วันลาคงเหลือของฉัน ใบลา ใบเบิกค่าใช้จ่าย เวลาเข้า-ออกงาน ช่วงทดลองงาน และเช็กลิสต์การลาออก' },
		{ en: 'Manufacturing and service — work orders, job controls with budget, cost and BOQ, BOMs, service jobs and schedule', th: 'การผลิตและงานบริการ — ใบสั่งผลิต Job Control พร้อมงบ ต้นทุน และ BOQ BOM งานซ่อมบริการและตารางงาน' },
		{ en: 'Assets and fleet — asset register, due maintenance, expiring documents, meter readings, vehicles, fuel and toll cards', th: 'ทรัพย์สินและยานพาหนะ — ทะเบียนทรัพย์สิน งานบำรุงรักษาที่ถึงกำหนด เอกสารใกล้หมดอายุ เลขไมล์ รถ บัตรน้ำมันและทางด่วน' },
		{ en: 'Members and loyalty — find a member by phone, points and their history, points claims, rewards, coupons', th: 'สมาชิกและแต้มสะสม — ค้นสมาชิกจากเบอร์โทร แต้มและประวัติแต้ม คำขอแต้ม ของรางวัล คูปอง' },
		{ en: 'Shared chat inbox — customer chats from LINE, Facebook, Instagram and online shops, and saved replies', th: 'กล่องแชทรวมของทีม — แชทลูกค้าจาก LINE, Facebook, Instagram และร้านออนไลน์ และข้อความตอบกลับที่บันทึกไว้' },
		{ en: 'Docs — search pages, read database rows', th: 'Docs — ค้นหน้าเอกสาร อ่านแถวในฐานข้อมูล' },
		{ en: 'Inbound shipments, the sourcing board, customer part codes and CRM custom fields', th: 'การขนส่งขาเข้า กระดานจัดหาสินค้า รหัสสินค้าของลูกค้า และฟิลด์ CRM ที่กำหนดเอง' },
		{ en: 'Lookups — company members, CRM pipelines and stages, units of measure, VAT and withholding-tax rates', th: 'ข้อมูลอ้างอิง — สมาชิกในบริษัท ไปป์ไลน์และขั้นตอนการขาย หน่วยนับ อัตรา VAT และภาษีหัก ณ ที่จ่าย' }
	];
	const canDraft: Bi[] = [
		{ en: 'A purchase request, a stock count or your own expense claim (as drafts)', th: 'ใบขอซื้อ ใบตรวจนับสต็อก หรือใบเบิกค่าใช้จ่ายของตัวเอง (เป็นฉบับร่าง)' },
		{ en: 'A quotation, a stock adjustment, a stock transfer or a delivery note (as drafts — a person posts or issues them)', th: 'ใบเสนอราคา ใบปรับยอดสต็อก ใบโอนย้ายสต็อก หรือใบส่งของ (เป็นฉบับร่าง — คนบันทึกหรือออกเอกสารเอง)' },
		{ en: 'An invoice, a supplier bill, a journal voucher, a purchase order, a goods receipt, a service acceptance, a progress claim, a return or a trip (as drafts — a person reviews and posts them)', th: 'ใบแจ้งหนี้ บิลซื้อ ใบสำคัญรายวัน ใบสั่งซื้อ ใบรับสินค้า ใบตรวจรับงานบริการ ใบเบิกงวดงาน ใบรับคืน หรือเที่ยววิ่ง (เป็นฉบับร่าง — คนตรวจและลงบัญชีเอง)' },
		{ en: 'Your own job hours (the job manager approves), asset meter readings and problem reports, shipment tracking events and Docs pages', th: 'ชั่วโมงทำงานของคุณเองในงาน (ผู้จัดการงานอนุมัติ) เลขไมล์และการแจ้งปัญหาทรัพย์สิน เหตุการณ์ติดตามพัสดุ และหน้า Docs' },
		{ en: 'Docs databases — create one, then add columns, views and rows', th: 'ฐานข้อมูลใน Docs — สร้างใหม่ แล้วเพิ่มคอลัมน์ มุมมอง และแถว' },
		{ en: 'Inbound shipments and their tracking numbers', th: 'การขนส่งขาเข้าและเลขติดตาม' },
		{ en: 'Claim, assign, release or hand over sourcing lines', th: 'รับ มอบหมาย ปล่อย หรือส่งต่อรายการจัดหาสินค้า' },
		{ en: 'Customer part codes and CRM custom field values', th: 'รหัสสินค้าของลูกค้า และค่าฟิลด์ CRM ที่กำหนดเอง' },
		{ en: 'Transfer one person’s CRM records to another (previews first)', th: 'โอนข้อมูล CRM ของคนหนึ่งให้อีกคน (แสดงผลก่อนทำ)' },
		{ en: 'Re-tag posted P&L lines with a cost centre, profit centre or job (previews first; amounts don’t change)', th: 'ระบุศูนย์ต้นทุน ศูนย์กำไร หรืองานให้รายการกำไรขาดทุนที่ลงบัญชีแล้ว (แสดงผลก่อนทำ ยอดเงินไม่เปลี่ยน)' },
		{ en: 'New or edited products (with a product photo) and warehouses', th: 'เพิ่มหรือแก้ไขสินค้า (พร้อมรูปสินค้า) และคลัง' },
		{ en: 'A leave request for yourself — your approver decides', th: 'ใบลาของตัวเอง — ผู้อนุมัติเป็นคนตัดสิน' },
		{ en: 'A CRM lead, deal, activity or work update', th: 'ลีด ดีล กิจกรรม หรืออัปเดตงานใน CRM' },
		{ en: 'Moving a deal you are responsible for to the next stage, or closing it won or lost', th: 'ย้ายขั้นตอนดีลที่คุณดูแล หรือปิดดีลเป็นได้หรือแพ้' },
		{ en: 'A customer or vendor record', th: 'ข้อมูลลูกค้าหรือผู้ขาย' },
		{ en: 'Reject a members’ points claim — the assistant asks first; approving stays in Tonbab', th: 'ปฏิเสธคำขอแต้มของสมาชิก — ผู้ช่วยถามก่อน ส่วนการอนุมัติทำใน Tonbab' },
		{ en: 'Send a reply to a customer — the assistant shows the text and asks first; only in chats the customer started', th: 'ส่งข้อความตอบลูกค้า — ผู้ช่วยแสดงข้อความและถามก่อน เฉพาะแชทที่ลูกค้าทักมาก่อน' },
		{ en: 'Assign or close a customer chat (takes effect at once)', th: 'มอบหมายหรือปิดแชทลูกค้า (มีผลทันที)' }
	];
	const guards: { icon: typeof Bot; title: Bi; body: Bi }[] = [
		{
			icon: FilePen,
			title: { en: 'No approving, posting or paying', th: 'ไม่อนุมัติ ไม่ลงบัญชี ไม่จ่ายเงิน' },
			body: {
				en: 'Most writes are drafts and requests; some, such as a chat reply or a saved record, take effect at once. Nothing is approved, posted to the books or paid, except inside a data-migration job a person opens.',
				th: 'การเขียนส่วนใหญ่เป็นฉบับร่างและคำขอ บางอย่าง เช่น ข้อความตอบลูกค้าหรือการบันทึกข้อมูล มีผลทันที ไม่มีการอนุมัติ ลงบัญชี หรือจ่ายเงินแทนคุณ ยกเว้นภายในงานย้ายข้อมูลที่คนเปิดไว้'
			}
		},
		{
			icon: UserCheck,
			title: { en: 'Never more than your role', th: 'ไม่เกินสิทธิ์ของคุณ' },
			body: {
				en: "A connection gets what you consented to and what your role allows — today. If you can't see costs, neither can your assistant.",
				th: 'การเชื่อมต่อได้สิทธิ์เท่าที่คุณยินยอมและเท่าที่บทบาทของคุณอนุญาต ณ ตอนนั้น ถ้าคุณมองไม่เห็นต้นทุน ผู้ช่วยของคุณก็มองไม่เห็นเช่นกัน'
			}
		},
		{
			icon: Building2,
			title: { en: 'Only the companies you tick', th: 'เฉพาะบริษัทที่คุณติ๊ก' },
			body: {
				en: 'Belong to several companies? Tick the ones a connection may use. Each call is re-checked against your role in that company, and summaries across companies come back one company at a time.',
				th: 'ถ้าคุณอยู่หลายบริษัท ติ๊กเฉพาะบริษัทที่ให้การเชื่อมต่อใช้ได้ ทุกการเรียกตรวจสิทธิ์ใหม่ตามบทบาทของคุณในบริษัทนั้น และการสรุปหลายบริษัทจะตอบแยกทีละบริษัท'
			}
		},
		{
			icon: Unplug,
			title: { en: 'Disconnect any time', th: 'ยกเลิกการเชื่อมต่อได้ทุกเมื่อ' },
			body: {
				en: 'Every connected app is listed in your API settings; disconnect it and its access ends.',
				th: 'แอปที่เชื่อมต่อทั้งหมดแสดงอยู่ในหน้าตั้งค่า API กดยกเลิกแล้วสิทธิ์จะหมดทันที'
			}
		}
	];

	const apiFeatures: { icon: typeof Bot; title: Bi; body: Bi }[] = [
		{
			icon: KeyRound,
			title: { en: 'API keys with scopes', th: 'API key กำหนดขอบเขตได้' },
			body: {
				en: 'Admins create company keys limited to the scopes an integration needs. A key acts as its creator: if their permissions shrink, so does the key, and it stops when they leave the company.',
				th: 'ผู้ดูแลระบบสร้าง key ของบริษัทที่จำกัดเฉพาะขอบเขตที่การเชื่อมต่อนั้นต้องใช้ key ทำงานในนามคนที่สร้าง ถ้าสิทธิ์ของคนนั้นลดลง key ก็ลดตาม และหยุดทำงานเมื่อเขาออกจากบริษัท'
			}
		},
		{
			icon: FlaskConical,
			title: { en: 'Test keys that never save', th: 'test key ที่ไม่บันทึกจริง' },
			body: {
				en: 'A tnb_test_ key runs every check on write requests and returns the result — but saves nothing. Build against real data safely.',
				th: 'key แบบ tnb_test_ ตรวจคำขอเขียนข้อมูลครบทุกขั้นและส่งผลลัพธ์กลับ — แต่ไม่บันทึกอะไรเลย พัฒนาบนข้อมูลจริงได้อย่างปลอดภัย'
			}
		},
		{
			icon: Webhook,
			title: { en: 'Signed webhooks', th: 'webhook ที่ลงลายเซ็น' },
			body: {
				en: 'Subscribe to events. Each delivery carries a timestamped HMAC-SHA256 signature, and failed deliveries retry with backoff.',
				th: 'สมัครรับเหตุการณ์ที่ต้องการ ทุกการส่งมีลายเซ็น HMAC-SHA256 พร้อมเวลา และส่งซ้ำอัตโนมัติแบบเว้นระยะเมื่อส่งไม่สำเร็จ'
			}
		},
		{
			icon: ListTree,
			title: { en: 'Events feed', th: 'ฟีดเหตุการณ์' },
			body: {
				en: 'Prefer polling? Read the same events from the events endpoint and pick up where you left off.',
				th: 'ถ้าสะดวกดึงข้อมูลเอง อ่านเหตุการณ์ชุดเดียวกันได้จาก events endpoint แล้วต่อจากจุดที่อ่านค้างไว้'
			}
		},
		{
			icon: FileCode2,
			title: { en: 'OpenAPI reference', th: 'เอกสาร OpenAPI' },
			body: {
				en: 'Interactive docs generated from the same spec the API runs on — always in step with what ships.',
				th: 'เอกสารแบบลองเรียกได้จริง สร้างจากสเปกเดียวกับที่ API ใช้ทำงาน — ตรงกับของจริงเสมอ'
			}
		},
		{
			icon: ShieldCheck,
			title: { en: 'Same rules as the app', th: 'กติกาเดียวกับในแอป' },
			body: {
				en: 'Every call is checked against the same permissions as a person using Tonbab, and drafts and requests wait for the usual approvals.',
				th: 'ทุกการเรียกถูกตรวจสิทธิ์แบบเดียวกับคนที่ใช้งาน Tonbab และฉบับร่างกับคำขอยังต้องผ่านการอนุมัติตามปกติ'
			}
		},
		{
			icon: RotateCcw,
			title: { en: 'Safe to retry', th: 'ส่งซ้ำได้ไม่ซ้ำซ้อน' },
			body: {
				en: 'If a connection drops and the assistant sends the same request again, Tonbab saves it once and returns the first result.',
				th: 'ถ้าการเชื่อมต่อหลุดแล้วผู้ช่วยส่งคำขอเดิมซ้ำ Tonbab บันทึกเพียงครั้งเดียวและคืนผลครั้งแรกให้'
			}
		}
	];

	// Mirrors the product's plans.ts API_LIMITS (codustry/workflow, checked 2027-01-02). Enterprise quotas are
	// "as agreed" per contract, never published (owner 2027-01-01).
	const PLAN_COLS = [m.pr_plan_starter, m.pr_plan_standard, m.pr_plan_business, m.pr_plan_enterprise];
	const RW: Bi = { en: 'Read + drafts and requests', th: 'อ่าน + สร้างฉบับร่างและคำขอ' };
	const RO: Bi = { en: 'Read only', th: 'อ่านอย่างเดียว' };
	const AGREED: Bi = { en: 'As agreed', th: 'ตามตกลง' };
	const limits: { label: Bi; v: (Bi | string)[] }[] = [
		{ label: { en: 'Access', th: 'การใช้งาน' }, v: [RO, RW, RW, RW] },
		{ label: { en: 'API keys', th: 'API key' }, v: ['1', '3', '5', AGREED] },
		{ label: { en: 'Webhook endpoints', th: 'ปลายทาง webhook' }, v: ['0', '2', '3', AGREED] },
		{ label: { en: 'Requests per minute', th: 'คำขอต่อนาที' }, v: ['30', '60', '60', AGREED] },
		{ label: { en: 'Calls per day', th: 'จำนวนเรียกต่อวัน' }, v: ['1,000', '10,000', '20,000', AGREED] }
	];
	const OPENAPI = 'https://api.tonbab.com/v1/openapi.json';
	const quick: { title: Bi; body: Bi; code: string }[] = [
		{
			title: { en: '1 · Create a key', th: '1 · สร้าง API key' },
			body: { en: 'An admin creates a company key in Settings → API, choosing only the scopes the integration needs. Use a tnb_test_ key while you build — writes are validated but never saved.', th: 'ผู้ดูแลระบบสร้าง key ของบริษัทในหน้าตั้งค่า API เลือกเฉพาะขอบเขตที่ต้องใช้ ระหว่างพัฒนาใช้ key แบบ tnb_test_ — คำขอเขียนถูกตรวจครบแต่ไม่บันทึกจริง' },
			code: 'export TONBAB_API_KEY=tnb_test_…'
		},
		{
			title: { en: '2 · Call the REST API', th: '2 · เรียก REST API' },
			body: { en: 'Send the key as a Bearer token. Most writes create drafts or requests for a person to review; add an Idempotency-Key so retries never duplicate.', th: 'ส่ง key เป็น Bearer token การเขียนส่วนใหญ่เป็นฉบับร่างหรือคำขอให้คนตรวจ ใส่ Idempotency-Key เพื่อให้การส่งซ้ำไม่สร้างรายการซ้ำ' },
			code: 'curl https://api.tonbab.com/v1/products \\\n  -H "Authorization: Bearer $TONBAB_API_KEY"'
		},
		{
			title: { en: '3 · Connect an AI assistant (MCP)', th: '3 · เชื่อมผู้ช่วย AI (MCP)' },
			body: { en: 'MCP clients such as Claude, ChatGPT or Gemini CLI connect to the MCP endpoint and sign in with OAuth — the user ticks the companies and consents to scopes; every tool takes a company argument and access never exceeds their role there. Writes accept a client_request_id, so a retried call is saved once.', th: 'ไคลเอนต์ MCP เช่น Claude, ChatGPT หรือ Gemini CLI เชื่อมที่ MCP endpoint แล้วเข้าสู่ระบบด้วย OAuth — ผู้ใช้ติ๊กบริษัทและยินยอมขอบเขต ทุกเครื่องมือรับอาร์กิวเมนต์ company และสิทธิ์ไม่เกินบทบาทของผู้ใช้ในบริษัทนั้น การเขียนรับ client_request_id ได้ เรียกซ้ำก็บันทึกเพียงครั้งเดียว' },
			code: 'https://api.tonbab.com/mcp'
		}
	];
	const cellText = (v: Bi | string) => (typeof v === 'string' ? v : t(v));
</script>

<!-- Hero -->
<section class="container mx-auto max-w-6xl px-4 pb-14 pt-16 sm:pt-24">
	<p class="text-sm font-semibold uppercase tracking-wider text-tnb-blue">{m.mkt_nav_developers()}</p>
	<h1 class="mt-3 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-tnb-ink text-balance sm:text-6xl">
		{t({ en: 'Connect Tonbab to your tools — and to your AI.', th: 'เชื่อม Tonbab กับเครื่องมือของคุณ และกับ AI ของคุณ' })}
	</h1>
	<p class="mt-5 max-w-2xl text-lg leading-relaxed text-tnb-ink-soft">
		{t({
			en: `A REST API with scoped keys and signed webhooks, and an AI connector with ${MCP_TOOL_TOTAL} tools that brings your company data into Claude, ChatGPT or Gemini CLI — always within each person’s own permissions.`,
			th: `REST API ที่กำหนดขอบเขตของ key ได้ พร้อม webhook ที่ลงลายเซ็น และตัวเชื่อม AI ${MCP_TOOL_TOTAL} เครื่องมือที่พาข้อมูลบริษัทเข้าไปใช้ใน Claude, ChatGPT หรือ Gemini CLI — ภายใต้สิทธิ์ของแต่ละคนเสมอ`
		})}
	</p>
	<div class="mt-8 flex flex-wrap gap-3">
		<a href={API_DOCS} class="btn-primary px-5 py-2.5">{t({ en: 'Read the API reference', th: 'อ่านเอกสาร API' })}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
		<a href="https://app.tonbab.com/signup" class="btn-soft px-5 py-2.5">{m.mkt_start_free()}</a>
	</div>
	<p class="mt-4 text-sm text-tnb-ink-soft">{t({ en: 'Included on every plan.', th: 'มีในทุกแพ็กเกจ' })}</p>
</section>

<!-- AI connector -->
<section class="bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-20">
		<p class="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-tnb-ink-soft"><Bot class="h-4 w-4" aria-hidden="true" />{t({ en: 'AI connector (MCP)', th: 'ตัวเชื่อม AI (MCP)' })}</p>
		<h2 class="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-tnb-ink text-balance sm:text-4xl">{t({ en: 'Tonbab inside Claude, ChatGPT and Gemini CLI', th: 'ใช้ Tonbab ได้ใน Claude, ChatGPT และ Gemini CLI' })}</h2>
		<p class="mt-4 max-w-2xl leading-relaxed text-tnb-ink-soft">
			{t({
				en: 'Ask about sales, receivables, profit, stock, purchasing, customers, your sales pipeline and leave in plain Thai or English — in every company you tick. See what is waiting for your approval, log leads and work updates, and let the assistant prepare drafts, leave requests and expense claims for you to check. It uses your plan’s API quota, not AI credits.',
				th: 'ถามเรื่องยอดขาย ลูกหนี้ กำไรขาดทุน สต็อก การจัดซื้อ ลูกค้า ไปป์ไลน์การขาย และวันลา ด้วยภาษาไทยหรืออังกฤษธรรมดา ๆ ได้ทุกบริษัทที่คุณติ๊ก ดูว่ามีอะไรรอคุณอนุมัติ บันทึกลีดและอัปเดตงาน แล้วให้ผู้ช่วยเตรียมฉบับร่าง ใบลา และใบเบิกค่าใช้จ่ายไว้ให้คุณตรวจ ใช้โควตา API ของแพ็กเกจ ไม่ใช้เครดิต AI'
			})}
		</p>

		<ol class="mt-10 grid gap-4 md:grid-cols-3">
			{#each steps as s, i (i)}
				<li class="flex min-w-0 flex-col rounded-2xl bg-tnb-paper p-6">
					<span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-tnb-blue text-sm font-bold text-white">{i + 1}</span>
					<h3 class="mt-4 font-semibold text-tnb-ink">{t(s.title)}</h3>
					<p class="mt-1.5 text-[15px] leading-relaxed text-tnb-ink-soft">{t(s.body)}</p>
					{#if s.code}
						<code class="mt-3 block overflow-x-auto whitespace-nowrap rounded-lg bg-tnb-ink px-3 py-2.5 font-mono text-sm text-white">{s.code}</code>
					{/if}
				</li>
			{/each}
		</ol>

		<a href={localePath(locale, '/connect/claude')} class="mt-4 flex min-w-0 items-center justify-between gap-3 rounded-2xl bg-tnb-paper p-5 ring-1 ring-tnb-hair transition hover:ring-tnb-blue/40">
			<span class="min-w-0">
				<span class="block font-semibold text-tnb-ink">{t({ en: 'Using Claude? Connect Tonbab to Claude', th: 'ใช้ Claude อยู่? เชื่อมต่อ Tonbab กับ Claude' })}</span>
				<span class="mt-0.5 block text-[15px] text-tnb-ink-soft">{t({ en: 'Step-by-step setup, example questions per module, and how permissions work.', th: 'ขั้นตอนเชื่อมต่อทีละขั้น ตัวอย่างคำถามแต่ละโมดูล และการทำงานของสิทธิ์' })}</span>
			</span>
			<ArrowRight class="h-5 w-5 shrink-0 text-tnb-blue" aria-hidden="true" />
		</a>

		<div class="mt-6 grid gap-4 md:grid-cols-2">
			<div class="rounded-2xl bg-tnb-paper p-6">
				<h3 class="flex items-center gap-2 font-semibold text-tnb-ink"><Eye class="h-4 w-4 text-tnb-ink-soft" aria-hidden="true" />{t({ en: 'What it can read', th: 'อ่านอะไรได้บ้าง' })}</h3>
				<ul class="mt-3 space-y-2">
					{#each canRead as r (r.en)}
						<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><Check class="mt-0.5 h-4 w-4 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{t(r)}</li>
					{/each}
				</ul>
			</div>
			<div class="rounded-2xl bg-tnb-paper p-6">
				<h3 class="flex items-center gap-2 font-semibold text-tnb-ink"><FilePen class="h-4 w-4 text-tnb-ink-soft" aria-hidden="true" />{t({ en: 'What it can create or do — drafts, requests and direct actions', th: 'สร้างหรือทำอะไรได้บ้าง — ฉบับร่าง คำขอ และงานที่มีผลทันที' })}</h3>
				<ul class="mt-3 space-y-2">
					{#each canDraft as r (r.en)}
						<li class="flex gap-2.5 text-[15px] leading-snug text-tnb-ink"><Check class="mt-0.5 h-4 w-4 shrink-0 text-tnb-ink-soft" aria-hidden="true" />{t(r)}</li>
					{/each}
				</ul>
				<p class="mt-4 text-sm text-tnb-ink-soft">{t({ en: 'Reading works on every plan and the trial. Writing works on Standard and up and during the trial; Starter is read-only.', th: 'อ่านข้อมูลได้ทุกแพ็กเกจและช่วงทดลอง ส่วนการเขียนใช้ได้ตั้งแต่ Standard และช่วงทดลอง (Starter อ่านได้อย่างเดียว)' })}</p>
			</div>
		</div>

		<div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
			{#each guards as g (g.title.en)}
				{@const Icon = g.icon}
				<div class="rounded-2xl border border-tnb-hair bg-tnb-paper p-6">
					<Icon class="h-5 w-5 text-tnb-blue" aria-hidden="true" />
					<h3 class="mt-3 font-semibold text-tnb-ink">{t(g.title)}</h3>
					<p class="mt-1.5 text-[15px] leading-relaxed text-tnb-ink-soft">{t(g.body)}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- REST API -->
<section class="container mx-auto max-w-6xl px-4 py-20">
	<p class="text-sm font-semibold uppercase tracking-wider text-tnb-ink-soft">REST API</p>
	<h2 class="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-tnb-ink text-balance sm:text-4xl">{t({ en: 'Build on the same records your team uses', th: 'ต่อยอดบนข้อมูลชุดเดียวกับที่ทีมใช้' })}</h2>
	<div class="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_28rem]">
		<div class="grid gap-x-8 gap-y-7 sm:grid-cols-2">
			{#each apiFeatures as f (f.title.en)}
				{@const Icon = f.icon}
				<div>
					<Icon class="h-5 w-5 text-tnb-blue" aria-hidden="true" />
					<h3 class="mt-2.5 font-semibold text-tnb-ink">{t(f.title)}</h3>
					<p class="mt-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(f.body)}</p>
				</div>
			{/each}
		</div>
		<div class="min-w-0 space-y-4">
			<figure class="overflow-hidden rounded-2xl bg-tnb-ink">
				<figcaption class="border-b border-white/10 px-4 py-2.5 text-xs font-medium text-white/60">{t({ en: 'List products', th: 'ดึงรายการสินค้า' })}</figcaption>
				<pre class="overflow-x-auto p-4 text-[13px] leading-relaxed text-white"><code>curl https://api.tonbab.com/v1/products \
  -H "Authorization: Bearer $TONBAB_API_KEY"</code></pre>
			</figure>
			<figure class="overflow-hidden rounded-2xl bg-tnb-ink">
				<figcaption class="border-b border-white/10 px-4 py-2.5 text-xs font-medium text-white/60">{t({ en: 'Every webhook delivery is signed', th: 'ทุก webhook ที่ส่งมามีลายเซ็น' })}</figcaption>
				<pre class="overflow-x-auto p-4 text-[13px] leading-relaxed text-white"><code>Tonbab-Signature: t=&lt;unix time&gt;,v1=&lt;hex HMAC-SHA256&gt;
# v1 = HMAC-SHA256(secret, "&lt;t&gt;.&lt;raw body&gt;")</code></pre>
			</figure>
			<a href={API_DOCS} class="inline-flex items-center gap-1 text-sm font-semibold text-tnb-blue hover:underline">api.tonbab.com/docs<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
		</div>
	</div>
</section>

<!-- Quickstart -->
<section id="quickstart" class="scroll-mt-20 bg-tnb-mist">
	<div class="container mx-auto max-w-6xl px-4 py-20">
		<p class="text-sm font-semibold uppercase tracking-wider text-tnb-ink-soft">{t({ en: 'Getting started', th: 'เริ่มต้นใช้งาน' })}</p>
		<h2 class="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-tnb-ink text-balance sm:text-4xl">{t({ en: 'From zero to your first call in three steps', th: 'เริ่มเรียก API ได้ใน 3 ขั้นตอน' })}</h2>
		<ol class="mt-10 grid gap-5 lg:grid-cols-3">
			{#each quick as q (q.title.en)}
				<li class="flex min-w-0 flex-col rounded-2xl bg-white p-6 ring-1 ring-tnb-line">
					<h3 class="font-semibold text-tnb-ink">{t(q.title)}</h3>
					<p class="mt-2 flex-1 text-[15px] leading-relaxed text-tnb-ink-soft">{t(q.body)}</p>
					<pre class="mt-4 overflow-x-auto rounded-xl bg-tnb-ink p-3 text-[12.5px] leading-relaxed text-white"><code>{q.code}</code></pre>
				</li>
			{/each}
		</ol>
		<div class="mt-8 flex flex-wrap gap-3">
			<a href={API_DOCS} class="btn-primary px-5 py-2.5">{t({ en: 'API reference', th: 'เอกสารอ้างอิง API' })} — api.tonbab.com/docs<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
			<a href={OPENAPI} class="btn-soft px-5 py-2.5">OpenAPI spec (JSON)</a>
			<a href={localePath(locale, '/docs/api/api-and-mcp-quickstart')} class="btn-ghost">{t({ en: 'Step-by-step guide', th: 'คู่มือทีละขั้น' })}</a>
		</div>
	</div>
</section>

<!-- Limits per plan -->
<section class="container mx-auto max-w-6xl px-4 pb-20">
	<div class="rounded-2xl border border-tnb-hair p-6 sm:p-8">
		<h2 class="text-2xl font-bold tracking-tight text-tnb-ink">{t({ en: 'Limits by plan', th: 'โควตาตามแพ็กเกจ' })}</h2>
		<p class="mt-2 text-tnb-ink-soft">{t({ en: 'Per company, across the REST API and the AI connector together.', th: 'นับต่อบริษัท รวมทั้ง REST API และตัวเชื่อม AI' })}</p>
		<div class="mt-6 overflow-x-auto">
			<table class="w-full min-w-[640px] border-separate border-spacing-0 text-left">
				<thead>
					<tr>
						<th class="w-[34%] border-b border-tnb-hair py-2.5"><span class="sr-only">{t({ en: 'Limit', th: 'โควตา' })}</span></th>
						{#each PLAN_COLS as p (p)}<th class="border-b border-tnb-hair py-2.5 pr-3 text-sm font-semibold text-tnb-ink">{p()}</th>{/each}
					</tr>
				</thead>
				<tbody>
					{#each limits as r (r.label.en)}
						<tr>
							<th scope="row" class="border-b border-tnb-hair py-3 pr-4 text-[15px] font-medium text-tnb-ink">{t(r.label)}</th>
							{#each r.v as v, i (i)}<td class="border-b border-tnb-hair py-3 pr-3 text-sm tabular-nums text-tnb-ink">{cellText(v)}</td>{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<a href={localePath(locale, '/pricing')} class="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-tnb-blue hover:underline">{m.mod_cta_pricing()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
	</div>
</section>
