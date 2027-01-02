<!--
	Illustrated screen for a /features page — drawn in HTML (crisp, bilingual,
	no screenshot to keep in sync). Example data only, never a customer's
	records; layouts mirror the real screens. Decorative: the page text says
	everything the picture shows, so the drawing is aria-hidden and the
	<figcaption> names it.
-->
<script lang="ts">
	import type { Bi } from '$lib/marketing/compare-data';
	import type { FeatureVisual } from '$lib/marketing/features-data';
	import ProductMock from './ProductMock.svelte';
	import BrandIcon, { brandKeyFor } from './BrandIcon.svelte';

	let { visual, locale }: { visual: FeatureVisual; locale: 'en' | 'th' } = $props();
	const t = (b: Bi) => (locale === 'th' ? b.th : b.en);
	const baht = (n: number) => '฿' + n.toLocaleString('en-US');

	const caption: Record<FeatureVisual, Bi> = {
		pos: { en: 'POS counter with a PromptPay bill (example data)', th: 'หน้าจอ POS กับบิล PromptPay (ข้อมูลตัวอย่าง)' },
		kiosk: { en: 'Pack station: PIN sign-in and scan-to-pack (example data)', th: 'สถานีแพ็ก: เข้าด้วย PIN และสแกนแพ็ก (ข้อมูลตัวอย่าง)' },
		landed: { en: 'RFQ comparison ranked by landed cost (example data)', th: 'ตารางเทียบราคา จัดอันดับตามต้นทุนถึงคลัง (ข้อมูลตัวอย่าง)' },
		channels: { en: 'Orders and chats flowing into one place', th: 'ออเดอร์และแชทไหลเข้าที่เดียว' },
		wht: { en: 'Withholding tax certificate (50 Tawi), example data', th: 'หนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) ข้อมูลตัวอย่าง' },
		stock: { en: 'Stock balance by warehouse (example data)', th: 'สต็อกคงเหลือรายคลัง (ข้อมูลตัวอย่าง)' },
		mfg: { en: 'Job Control with work orders and live budget (example data)', th: 'Job Control พร้อมใบสั่งผลิตและงบสด (ข้อมูลตัวอย่าง)' },
		payroll: { en: 'Team calendar and leave in People (example data)', th: 'ปฏิทินทีมและวันลาใน People (ข้อมูลตัวอย่าง)' },
		egp: { en: 'Daily e-GP announcements with keyword matches (example data)', th: 'ประกาศ e-GP รายวันพร้อมคำค้นที่ตรง (ข้อมูลตัวอย่าง)' },
		mobile: { en: 'Approvals on a phone (example data)', th: 'อนุมัติบนมือถือ (ข้อมูลตัวอย่าง)' },
		security: { en: 'Who can see what — enforced in the database', th: 'ใครเห็นอะไร — บังคับที่ฐานข้อมูล' },
		aicount: { en: 'AI Count: one dot per item, checked by a person (example photo)', th: 'นับด้วย AI: หนึ่งจุดต่อหนึ่งชิ้น คนตรวจก่อนเก็บ (รูปตัวอย่าง)' },
		chat: { en: 'Shared inbox: every channel, an owner per chat, saved replies (example data)', th: 'กล่องแชทรวม: ทุกช่องทาง มีคนดูแลทุกแชท ตอบด้วยข้อความสำเร็จรูป (ข้อมูลตัวอย่าง)' },
		members: { en: 'Member card and a campaign QR, followed to the first order (example data)', th: 'บัตรสมาชิกและ QR แคมเปญ ติดตามถึงออเดอร์แรก (ข้อมูลตัวอย่าง)' },
		leads: { en: 'Lead campaign: a QR per salesperson and the funnel to won value (example data)', th: 'แคมเปญลีด: QR ต่อเซลส์ และฟันเนลถึงยอดปิด (ข้อมูลตัวอย่าง)' },
		quality: { en: 'Inspection lot decision and the NCR it opens (example data)', th: 'ตัดสินผลล็อตตรวจ และใบ NCR ที่เปิดให้ (ข้อมูลตัวอย่าง)' },
		compliance: { en: 'ISO 9001 program: certificate countdown and clause status (example data)', th: 'โปรแกรม ISO 9001: นับถอยหลังใบรับรองและสถานะข้อกำหนด (ข้อมูลตัวอย่าง)' },
		line: { en: 'The owner menu on LINE', th: 'เมนูของเจ้าของกิจการบน LINE' },
		receipt: { en: 'Receipt scan: fields filled, checked and highlighted, saved as a draft (example data)', th: 'สแกนใบเสร็จ: กรอกให้ ตรวจให้ ไฮไลต์ช่องที่ต้องดู แล้วเก็บเป็นฉบับร่าง (ข้อมูลตัวอย่าง)' }
	};

	// Receipt scan drawing: what the form looks like after a capture. `unsure`
	// is the highlighted "check this" state the app gives a low-confidence field.
	const receiptFields: { label: Bi; value: Bi; ok?: Bi; unsure?: boolean }[] = [
		{ label: { en: 'Vendor', th: 'ผู้ขาย' }, value: { en: 'Somsak Hardware Co., Ltd.', th: 'บจ. สมศักดิ์ฮาร์ดแวร์' }, ok: { en: 'on file', th: 'มีในระบบ' } },
		{ label: { en: 'Tax ID', th: 'เลขผู้เสียภาษี' }, value: { en: '0105561234560', th: '0105561234560' }, ok: { en: 'check digit OK', th: 'เลขตรวจสอบถูก' } },
		{ label: { en: 'Date', th: 'วันที่' }, value: { en: '18 Nov 2026', th: '18 พ.ย. 2569' } },
		{ label: { en: 'Document no.', th: 'เลขที่เอกสาร' }, value: { en: 'IV6911-0042', th: 'IV6911-0042' }, unsure: true },
		{ label: { en: 'Subtotal · VAT 7%', th: 'ก่อน VAT · VAT 7%' }, value: { en: '฿1,200.00 · ฿84.00', th: '฿1,200.00 · ฿84.00' } },
		{ label: { en: 'Total', th: 'ยอดรวม' }, value: { en: '฿1,284.00', th: '฿1,284.00' }, ok: { en: 'adds up', th: 'ยอดตรงกัน' } }
	];

	// AI Count drawing: a pile of pipe ends, 6 × 4, rows offset like a real stack.
	// One end has no dot yet — the "tap to add" a person does before saving.
	const pipes = Array.from({ length: 24 }, (_, i) => {
		const row = Math.floor(i / 6);
		const col = i % 6;
		return { x: 34 + col * 46 + (row % 2) * 23, y: 34 + row * 40, dot: i !== 15 };
	});

	const quotes = [
		{ v: { en: 'Shenzhen Parts (CNY)', th: 'Shenzhen Parts (CNY)' }, unit: 412, landed: 498, best: true },
		{ v: { en: 'Bangkok Supply (THB)', th: 'บางกอก ซัพพลาย (THB)' }, unit: 520, landed: 520, best: false },
		{ v: { en: 'Osaka Trading (JPY)', th: 'Osaka Trading (JPY)' }, unit: 395, landed: 547, best: false }
	];
	const stateStyle = {
		live: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
		dev: 'bg-amber-50 text-amber-800 ring-amber-200',
		soon: 'bg-sky-50 text-sky-700 ring-sky-200',
		off: 'bg-slate-50 text-slate-500 ring-slate-200'
	} as const;
	const channels: { name: string; s: keyof typeof stateStyle }[] = [
		{ name: 'Shopify', s: 'live' }, { name: 'LINE SHOPPING', s: 'live' },
		{ name: 'Shopee', s: 'soon' }, { name: 'Lazada', s: 'soon' }, { name: 'TikTok Shop', s: 'soon' }
	];
	const chats: { name: string; s: keyof typeof stateStyle }[] = [
		{ name: 'POS', s: 'live' }, { name: 'Flash Express', s: 'live' }, { name: 'DHL eCommerce', s: 'live' }
	];
	// Shared inbox drawing (omnichannel-chat). Channel colours are each
	// platform's own; the rest is the Tonbab palette.
	const inbox: { ch: string; color: string; name: Bi; msg: Bi; who: Bi; open?: boolean }[] = [
		{ ch: 'LINE', color: 'bg-[#06C755]', name: { en: 'Khun Ploy', th: 'คุณพลอย' }, msg: { en: 'Do you deliver to Chiang Mai?', th: 'ส่งเชียงใหม่ได้ไหมคะ' }, who: { en: 'Nok', th: 'นก' }, open: true },
		{ ch: 'IG', color: 'bg-[#C13584]', name: { en: 'somchai.k', th: 'somchai.k' }, msg: { en: 'Price for 12 pcs?', th: 'ราคา 12 ชิ้นเท่าไหร่' }, who: { en: 'Unassigned', th: 'ยังไม่มีคนดูแล' } },
		{ ch: 'FB', color: 'bg-[#0084FF]', name: { en: 'Khun Mali', th: 'คุณมะลิ' }, msg: { en: 'Order not arrived yet', th: 'ของยังไม่ถึงเลย' }, who: { en: 'Beam', th: 'บีม' } }
	];
	const funnel: { label: Bi; n: string; w: number }[] = [
		{ label: { en: 'Scans', th: 'สแกน' }, n: '412', w: 100 },
		{ label: { en: 'Leads', th: 'ลีด' }, n: '138', w: 64 },
		{ label: { en: 'Qualified', th: 'ผ่านการคัด' }, n: '61', w: 42 },
		{ label: { en: 'Deals', th: 'ดีล' }, n: '24', w: 26 },
		{ label: { en: 'Won', th: 'ปิดได้' }, n: '฿1.2M', w: 16 }
	];
	// Compliance drawing: ISO 9001 clause groups with applicability / evidence state.
	const clauses: { no: string; name: Bi; s: 'ok' | 'todo' | 'na' }[] = [
		{ no: '7.2', name: { en: 'Competence', th: 'ความสามารถ' }, s: 'ok' },
		{ no: '7.5', name: { en: 'Documented information', th: 'เอกสารสารสนเทศ' }, s: 'ok' },
		{ no: '8.3', name: { en: 'Design and development', th: 'การออกแบบและพัฒนา' }, s: 'na' },
		{ no: '8.7', name: { en: 'Nonconforming outputs', th: 'ผลผลิตที่ไม่เป็นไปตามข้อกำหนด' }, s: 'ok' },
		{ no: '9.2', name: { en: 'Internal audit', th: 'การตรวจติดตามภายใน' }, s: 'todo' }
	];
	const clauseState = {
		ok: { cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200', l: { en: 'Applies', th: 'นำมาใช้' } },
		todo: { cls: 'bg-amber-50 text-amber-800 ring-amber-200', l: { en: 'Evidence due', th: 'รอหลักฐาน' } },
		na: { cls: 'bg-slate-50 text-slate-600 ring-slate-200', l: { en: 'Excluded', th: 'ยกเว้น' } }
	} as const;
	const stateLabel: Record<keyof typeof stateStyle, Bi> = {
		live: { en: 'Live', th: 'ใช้งานได้' },
		dev: { en: 'In development', th: 'กำลังพัฒนา' },
		soon: { en: 'Coming soon', th: 'เร็ว ๆ นี้' },
		off: { en: 'Not available', th: 'ยังไม่เปิด' }
	};
</script>

<figure class="min-w-0">
	<div aria-hidden="true">
		{#if visual === 'line'}
			<!-- The real LINE menu (static/whats-new), not a drawing. -->
			<img src="/whats-new/line-menu-owner.webp" alt="" width="1000" height="673" loading="lazy" decoding="async" class="h-auto w-full rounded-xl border border-tnb-line shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]" />
		{:else if visual === 'landed'}
			<div class="overflow-hidden rounded-xl border border-tnb-line bg-white shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				<div class="flex items-center justify-between border-b border-tnb-line bg-tnb-mist px-4 py-2.5 text-xs">
					<span class="font-semibold text-tnb-ink">RFQ · PR-2026-0142</span>
					<span class="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">{t({ en: 'International mode', th: 'โหมดระหว่างประเทศ' })}</span>
				</div>
				<table class="w-full text-left text-[13px]">
					<thead class="text-[11px] text-tnb-ink-soft"><tr><th class="px-4 py-2 font-medium">{t({ en: 'Vendor', th: 'ผู้ขาย' })}</th><th class="px-2 py-2 text-right font-medium">{t({ en: 'Unit (THB)', th: 'ราคา/หน่วย (บาท)' })}</th><th class="px-4 py-2 text-right font-medium">{t({ en: 'Landed', th: 'ถึงคลัง' })}</th></tr></thead>
					<tbody>
						{#each quotes as q (q.v.en)}
							<tr class="border-t border-tnb-line {q.best ? 'bg-emerald-50/60' : ''}">
								<td class="px-4 py-2.5 text-tnb-ink">{t(q.v)}{#if q.best}<span class="ml-2 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">#1</span>{/if}</td>
								<td class="px-2 py-2.5 text-right tabular-nums text-tnb-ink-soft">{baht(q.unit)}</td>
								<td class="px-4 py-2.5 text-right font-semibold tabular-nums text-tnb-ink">{baht(q.landed)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				<p class="border-t border-tnb-line px-4 py-2 text-[11px] text-tnb-ink-soft">{t({ en: 'Landed = price × FX + freight + duty + clearance', th: 'ต้นทุนถึงคลัง = ราคา × อัตราแลกเปลี่ยน + ค่าขนส่ง + อากร + พิธีการ' })}</p>
			</div>
		{:else if visual === 'channels'}
			<!-- Three columns only when the card is wide: on the home page the cards sit
			     two-up from md, so md–lg stacks (the row overflowed the page at 768). -->
			<div class="grid gap-3 rounded-xl border border-tnb-line bg-white p-4 shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)] sm:grid-cols-[1fr_auto_1fr] sm:items-center md:grid-cols-1 lg:grid-cols-[1fr_auto_1fr]">
				<div class="space-y-1.5">
					<p class="text-[11px] font-semibold uppercase tracking-wider text-tnb-ink-soft">{t({ en: 'Sales channels', th: 'ช่องทางขาย' })}</p>
					{#each channels as c (c.name)}<div class="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] ring-1 {stateStyle[c.s]}"><span class="flex items-center gap-2 font-medium">{#if brandKeyFor(c.name)}<BrandIcon brand={brandKeyFor(c.name)!} size={20} />{/if}{c.name}</span><span class="text-[10.5px]">{t(stateLabel[c.s])}</span></div>{/each}
				</div>
				<div class="mx-auto rounded-xl bg-orange-700 px-3 py-4 text-center text-xs font-semibold text-white">Tonbab<br />Commerce</div>
				<div class="space-y-1.5">
					<p class="text-[11px] font-semibold uppercase tracking-wider text-tnb-ink-soft">{t({ en: 'Counter & couriers', th: 'หน้าร้านและขนส่ง' })}</p>
					{#each chats as c (c.name)}<div class="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] ring-1 {stateStyle[c.s]}"><span class="flex items-center gap-2 font-medium">{#if brandKeyFor(c.name)}<BrandIcon brand={brandKeyFor(c.name)!} size={20} />{/if}{c.name}</span><span class="text-[10.5px]">{t(stateLabel[c.s])}</span></div>{/each}
				</div>
			</div>
		{:else if visual === 'wht'}
			<div class="mx-auto max-w-md rounded-sm border border-tnb-line bg-white p-5 font-sans text-[11.5px] leading-relaxed text-tnb-ink shadow-[0_10px_30px_-12px_rgba(23,22,28,0.25)]">
				<p class="text-center text-[13px] font-bold">หนังสือรับรองการหักภาษี ณ ที่จ่าย</p>
				<p class="text-center text-tnb-ink-soft">ตามมาตรา 50 ทวิ แห่งประมวลรัษฎากร</p>
				<div class="mt-3 grid grid-cols-2 gap-2">
					<div class="rounded border border-tnb-line p-2"><p class="text-[10px] text-tnb-ink-soft">ผู้มีหน้าที่หักภาษี</p><p class="font-semibold">บจก. ทองดี โฮมแวร์</p><p class="tabular-nums">0105569000000</p></div>
					<div class="rounded border border-tnb-line p-2"><p class="text-[10px] text-tnb-ink-soft">ผู้ถูกหักภาษี</p><p class="font-semibold">หจก. ช่างดี เซอร์วิส</p><p class="tabular-nums">0103560000000</p></div>
				</div>
				<table class="mt-3 w-full text-[11px]"><thead class="text-tnb-ink-soft"><tr><th class="text-left font-medium">ประเภทเงินได้</th><th class="text-right font-medium">จำนวนเงิน</th><th class="text-right font-medium">ภาษีที่หัก</th></tr></thead>
					<tbody><tr class="border-t border-tnb-line"><td class="py-1">ค่าบริการ 3%</td><td class="text-right tabular-nums">20,000.00</td><td class="text-right tabular-nums">600.00</td></tr></tbody></table>
				<p class="mt-2 text-tnb-ink-soft">(หกร้อยบาทถ้วน) · ภ.ง.ด.53</p>
			</div>
		{:else if visual === 'kiosk'}
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="rounded-[1.6rem] border-[8px] border-tnb-ink bg-white p-4 shadow-xl">
					<p class="text-center text-sm font-semibold text-tnb-ink">{t({ en: 'Pack station · PIN', th: 'สถานีแพ็ก · PIN' })}</p>
					<div class="mt-3 flex justify-center gap-2">{#each [0, 1, 2, 3] as d (d)}<span class="h-3 w-3 rounded-full {d < 3 ? 'bg-tnb-blue' : 'bg-tnb-line'}"></span>{/each}</div>
					<div class="mx-auto mt-3 grid max-w-48 grid-cols-3 gap-1.5">{#each ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'] as k, i (i)}<span class="flex h-9 items-center justify-center rounded-lg text-base font-semibold {k ? 'bg-tnb-wash text-tnb-ink' : ''}">{k}</span>{/each}</div>
				</div>
				<div class="rounded-xl border border-tnb-line bg-white p-4 text-[13px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<p class="font-semibold text-tnb-ink">DN-2026-0539</p>
					{#each [{ n: { en: 'Ceramic mug 350 ml', th: 'แก้วเซรามิก 350 มล.' }, q: '6/6' }, { n: { en: 'Bamboo tray', th: 'ถาดไม้ไผ่' }, q: '2/2' }, { n: { en: 'Linen napkin set', th: 'ชุดผ้าเช็ดปาก' }, q: '1/3' }] as r (r.n.en)}
						<div class="mt-2 flex items-center justify-between rounded-lg bg-tnb-mist px-2.5 py-2"><span class="text-tnb-ink">{t(r.n)}</span><span class="font-semibold tabular-nums {r.q.split('/')[0] === r.q.split('/')[1] ? 'text-emerald-700' : 'text-amber-700'}">{r.q}</span></div>
					{/each}
					<p class="mt-3 rounded-lg bg-tnb-ink px-3 py-2 text-center text-xs font-semibold text-white">{t({ en: 'Scan next item…', th: 'สแกนชิ้นถัดไป…' })}</p>
				</div>
			</div>
		{:else if visual === 'egp'}
			<div class="overflow-hidden rounded-xl border border-tnb-line bg-white text-[13px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				<div class="border-b border-tnb-line bg-tnb-mist px-4 py-2.5 text-xs font-semibold text-tnb-ink">{t({ en: 'e-GP · today', th: 'e-GP · วันนี้' })}</div>
				{#each [{ a: { en: 'Provincial hospital', th: 'โรงพยาบาลจังหวัด' }, x: { en: 'Kitchen equipment, 1 lot', th: 'ครุภัณฑ์ครัว 1 ชุด' }, hit: true }, { a: { en: 'Municipality office', th: 'สำนักงานเทศบาล' }, x: { en: 'Office cleaning service', th: 'จ้างเหมาทำความสะอาด' }, hit: false }, { a: { en: 'University', th: 'มหาวิทยาลัย' }, x: { en: 'Stainless kitchenware', th: 'อุปกรณ์ครัวสเตนเลส' }, hit: true }] as r (r.x.en)}
					<div class="flex items-center justify-between gap-3 border-t border-tnb-line px-4 py-2.5 first:border-t-0 {r.hit ? '' : 'opacity-60'}">
						<div><p class="font-medium text-tnb-ink">{t(r.x)}</p><p class="text-[11.5px] text-tnb-ink-soft">{t(r.a)}</p></div>
						{#if r.hit}<span class="shrink-0 rounded-full bg-fuchsia-600 px-2.5 py-1 text-[11px] font-semibold text-white">+ {t({ en: 'Deal', th: 'ดีล' })}</span>{/if}
					</div>
				{/each}
			</div>
		{:else if visual === 'mobile'}
			<div class="mx-auto w-56 rounded-[2rem] border-[9px] border-tnb-ink bg-white p-3 shadow-2xl">
				<p class="text-xs font-semibold text-tnb-ink">{t({ en: 'Approvals', th: 'รออนุมัติ' })}</p>
				{#each [{ c: 'bg-blue-500', l: 'PR-0144 · ฿18,400' }, { c: 'bg-violet-500', l: t({ en: 'Leave · 2 days', th: 'ลาพักร้อน · 2 วัน' }) }, { c: 'bg-violet-500', l: 'OT · 3 h' }, { c: 'bg-blue-500', l: 'PO-0154 · ฿62,000' }] as r (r.l)}
					<div class="mt-2 flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-2 text-[11px]"><span class="h-2 w-2 rounded-full {r.c}"></span><span class="flex-1 text-tnb-ink">{r.l}</span><span class="font-bold text-emerald-600">✓</span></div>
				{/each}
			</div>
		{:else if visual === 'security'}
			<div class="space-y-2 rounded-xl border border-tnb-line bg-white p-4 text-[13px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				{#each [{ l: { en: 'Company A', th: 'บริษัท A' }, s: { en: 'row-level security', th: 'Row-Level Security' } }, { l: { en: 'Role: Purchasing', th: 'บทบาท: จัดซื้อ' }, s: { en: 'sees PR / PO / stock', th: 'เห็น PR / PO / สต็อก' } }, { l: { en: 'Tier: Salary', th: 'ชั้นสิทธิ์: เงินเดือน' }, s: { en: 'HR & Admin only', th: 'เฉพาะ HR และ Admin' } }] as r, i (r.l.en)}
					<div class="flex items-center justify-between rounded-lg px-3 py-2.5 ring-1 ring-tnb-line" style="margin-left:{i * 1.25}rem"><span class="font-semibold text-tnb-ink">{t(r.l)}</span><span class="text-tnb-ink-soft">{t(r.s)}</span></div>
				{/each}
			</div>
		{:else if visual === 'chat'}
			<!-- Same md–lg rule as the channels card: on the home page the cards sit
			     two-up from md, which left the chat column about 10 characters wide,
			     so the thread stacks under the inbox list until lg. -->
			<div class="grid overflow-hidden rounded-xl border border-tnb-line bg-white text-[12.5px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)] sm:grid-cols-[13rem_1fr] md:grid-cols-1 lg:grid-cols-[13rem_1fr]">
				<div class="border-b border-tnb-line sm:border-r sm:border-b-0 md:border-r-0 md:border-b lg:border-r lg:border-b-0">
					<p class="border-b border-tnb-line bg-tnb-mist px-3 py-2 text-xs font-semibold text-tnb-ink">{t({ en: 'Inbox · 3 open', th: 'กล่องแชท · เปิดอยู่ 3' })}</p>
					{#each inbox as c (c.name.en)}
						<div class="flex gap-2 border-b border-tnb-line px-3 py-2 last:border-b-0 {c.open ? 'bg-tnb-wash' : ''}">
							<span class="mt-0.5 shrink-0"><BrandIcon brand={brandKeyFor(c.ch)!} size={22} /></span>
							<div class="min-w-0"><p class="truncate font-semibold text-tnb-ink">{t(c.name)}</p><p class="truncate text-tnb-ink-soft">{t(c.msg)}</p><p class="text-[10.5px] text-tnb-ink-soft">→ {t(c.who)}</p></div>
						</div>
					{/each}
				</div>
				<div class="flex flex-col gap-2 p-3">
					<span class="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-[#f1f3f7] px-3 py-1.5 text-tnb-ink">{t({ en: 'Do you deliver to Chiang Mai?', th: 'ส่งเชียงใหม่ได้ไหมคะ' })}</span>
					<span class="w-fit self-end rounded-lg border border-dashed border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] text-amber-900">{t({ en: 'Note: repeat customer, VIP', th: 'โน้ต: ลูกค้าประจำ' })}</span>
					<span class="w-fit max-w-[85%] self-end rounded-2xl rounded-br-sm bg-tnb-blue px-3 py-1.5 text-white">{t({ en: 'Yes — Flash Express, 1–2 days. Shall I open the order?', th: 'ส่งได้ครับ Flash Express 1–2 วัน เปิดออเดอร์ให้เลยไหมครับ' })}</span>
					<div class="mt-auto flex flex-wrap gap-1.5 border-t border-tnb-line pt-2">
						{#each ['/ship', '/price', '/promptpay'] as k (k)}<span class="rounded-full bg-tnb-mist px-2 py-0.5 font-mono text-[11px] text-tnb-ink-soft">{k}</span>{/each}
						<span class="ml-auto text-[11px] text-tnb-ink-soft">{t({ en: 'Saved replies', th: 'ข้อความสำเร็จรูป' })}</span>
					</div>
				</div>
			</div>
		{:else if visual === 'members'}
			<div class="grid items-center gap-4 sm:grid-cols-2">
				<div class="rounded-2xl bg-gradient-to-br from-tnb-blue to-tnb-blue-deep p-5 text-white shadow-xl">
					<p class="text-xs font-semibold tracking-wider text-white/70 uppercase">{t({ en: 'Member card', th: 'บัตรสมาชิก' })}</p>
					<p class="mt-1 text-lg font-bold">{t({ en: 'Thongdee Homeware', th: 'ทองดี โฮมแวร์' })}</p>
					<div class="mt-4 flex items-end justify-between gap-3">
						<div><p class="text-[11px] text-white/70">{t({ en: 'Khun Ploy', th: 'คุณพลอย' })}</p><p class="font-mono text-sm tracking-wider">TH 0000 1234 5</p></div>
						<div class="grid h-14 w-14 grid-cols-4 gap-0.5 rounded bg-white p-1.5">{#each Array.from({ length: 16 }, (_, i) => i) as i (i)}<span class="{[0, 2, 3, 5, 6, 9, 10, 12, 15].includes(i) ? 'bg-tnb-ink' : 'bg-white'}"></span>{/each}</div>
					</div>
					<p class="mt-3 text-[10.5px] text-white/60">{t({ en: 'Points & member tier', th: 'แต้มสะสมและระดับสมาชิก' })}</p>
				</div>
				<div class="rounded-xl border border-tnb-line bg-white p-4 text-[12.5px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<p class="font-semibold text-tnb-ink">{t({ en: 'Campaign · New Year poster', th: 'แคมเปญ · โปสเตอร์ปีใหม่' })}</p>
					{#each [{ l: { en: 'QR scans', th: 'สแกน QR' }, v: '1,240' }, { l: { en: 'New members', th: 'สมาชิกใหม่' }, v: '318' }, { l: { en: 'First orders', th: 'ออเดอร์แรก' }, v: '97' }] as r (r.l.en)}
						<div class="mt-2 flex items-center justify-between rounded-lg bg-tnb-mist px-2.5 py-2"><span class="text-tnb-ink-soft">{t(r.l)}</span><span class="font-semibold tabular-nums text-tnb-ink">{r.v}</span></div>
					{/each}
					<p class="mt-3 rounded-lg bg-tnb-ink px-3 py-2 text-center text-xs font-semibold text-white">{t({ en: 'Download A4 poster', th: 'ดาวน์โหลดโปสเตอร์ A4' })}</p>
				</div>
			</div>
		{:else if visual === 'leads'}
			<div class="grid gap-4 sm:grid-cols-[10rem_1fr]">
				<div class="rounded-xl border border-tnb-line bg-white p-3 text-center text-[12px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<p class="font-semibold text-tnb-ink">{t({ en: 'Scan to talk to us', th: 'สแกนเพื่อคุยกับเรา' })}</p>
					<div class="mx-auto mt-2 grid h-24 w-24 grid-cols-5 gap-0.5 rounded bg-white p-1 ring-1 ring-tnb-line">{#each Array.from({ length: 25 }, (_, i) => i) as i (i)}<span class="{[0, 1, 3, 4, 5, 7, 9, 12, 14, 15, 17, 20, 21, 23, 24].includes(i) ? 'bg-tnb-ink' : 'bg-white'}"></span>{/each}</div>
					<p class="mt-2 text-tnb-ink-soft">{t({ en: 'Rep: Khun Arm', th: 'เซลส์: คุณอาร์ม' })}</p>
				</div>
				<div class="rounded-xl border border-tnb-line bg-white p-4 text-[12.5px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<p class="font-semibold text-tnb-ink">{t({ en: 'Campaign funnel · Factory expo', th: 'ฟันเนลแคมเปญ · งานแฟร์โรงงาน' })}</p>
					<div class="mt-3 space-y-1.5">
						{#each funnel as f (f.label.en)}
							<div class="flex items-center gap-2"><span class="w-20 shrink-0 text-tnb-ink-soft">{t(f.label)}</span><span class="h-5 flex-1"><span class="block h-5 rounded bg-tnb-blue/80" style="width:{f.w}%"></span></span><span class="shrink-0 font-semibold tabular-nums text-tnb-ink">{f.n}</span></div>
						{/each}
					</div>
				</div>
			</div>
		{:else if visual === 'receipt'}
			<div class="overflow-hidden rounded-xl border border-tnb-line bg-white shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				<div class="flex items-center justify-between gap-2 border-b border-tnb-line bg-tnb-mist px-4 py-2.5 text-xs">
					<span class="font-semibold text-tnb-ink">{t({ en: 'New expense line', th: 'รายการเบิกใหม่' })}</span>
					<span class="inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">✦ AI<span class="font-normal opacity-80">· {t({ en: '1 credit', th: '1 เครดิต' })}</span></span>
				</div>
				<div class="grid gap-3 p-3 sm:grid-cols-[7.5rem_1fr]">
					<!-- The paper: a Thai full tax invoice, photographed. -->
					<div class="mx-auto w-28 -rotate-2 rounded-sm bg-amber-50/60 p-2.5 text-[8px] leading-tight text-tnb-ink-soft shadow-md ring-1 ring-tnb-line sm:w-full">
						<p class="text-center font-bold text-tnb-ink">{t({ en: 'TAX INVOICE', th: 'ใบกำกับภาษี' })}</p>
						<p class="mt-1 text-center">{t({ en: 'Somsak Hardware', th: 'สมศักดิ์ฮาร์ดแวร์' })}</p>
						<div class="mt-2 space-y-1">
							{#each [70, 90, 55, 80] as w (w)}<span class="block h-1 rounded bg-tnb-line" style="width:{w}%"></span>{/each}
						</div>
						<p class="mt-2 flex justify-between border-t border-dashed border-tnb-line pt-1 font-semibold text-tnb-ink"><span>{t({ en: 'Total', th: 'รวม' })}</span><span>1,284.00</span></p>
					</div>
					<ul class="min-w-0 space-y-1.5 text-[12px]">
						{#each receiptFields as f (f.label.en)}
							<li class="flex min-w-0 items-center justify-between gap-2 rounded-md px-2 py-1 {f.unsure ? 'bg-amber-50 ring-1 ring-amber-300' : 'bg-tnb-mist'}">
								<span class="shrink-0 text-tnb-ink-soft">{t(f.label)}</span>
								<span class="min-w-0 truncate text-right font-medium text-tnb-ink">{t(f.value)}{#if f.ok}<span class="ml-1 font-normal text-emerald-700">✓ {t(f.ok)}</span>{/if}{#if f.unsure}<span class="ml-1 font-normal text-amber-800">· {t({ en: 'check', th: 'ตรวจ' })}</span>{/if}</span>
							</li>
						{/each}
					</ul>
				</div>
				<div class="flex flex-wrap items-center justify-between gap-2 border-t border-tnb-line px-4 py-2.5 text-[12px]">
					<span class="text-tnb-ink-soft">{t({ en: 'Full tax invoice · input VAT claimable', th: 'ใบกำกับภาษีเต็มรูป · ขอคืนภาษีซื้อได้' })}</span>
					<span class="rounded-lg bg-tnb-ink px-2.5 py-1 font-semibold text-white">{t({ en: 'Review and submit', th: 'ตรวจแล้วส่ง' })}</span>
				</div>
			</div>
		{:else if visual === 'aicount'}
			<div class="overflow-hidden rounded-xl border border-tnb-line bg-white shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				<div class="flex items-center justify-between gap-2 border-b border-tnb-line bg-tnb-mist px-4 py-2.5 text-xs">
					<span class="font-semibold text-tnb-ink">{t({ en: 'AI Count · Pipes', th: 'นับด้วย AI · ท่อ' })}</span>
					<span class="inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">✦ AI<span class="font-normal opacity-80">· {t({ en: '1–2 credits', th: '1–2 เครดิต' })}</span></span>
				</div>
				<svg viewBox="0 0 320 180" class="block w-full bg-slate-700">
					{#each pipes as p, i (i)}
						<circle cx={p.x} cy={p.y} r="17" class="fill-slate-300 stroke-slate-400" stroke-width="2" />
						<circle cx={p.x} cy={p.y} r="10" class="fill-slate-600" />
						{#if p.dot}<circle cx={p.x} cy={p.y} r="5" class="fill-violet-500 stroke-white" stroke-width="1.5" />{/if}
					{/each}
					<circle cx={pipes[15].x} cy={pipes[15].y} r="21" fill="none" class="stroke-amber-400" stroke-width="2" stroke-dasharray="4 3" />
				</svg>
				<div class="flex flex-wrap items-center justify-between gap-2 border-t border-tnb-line px-4 py-2.5 text-[12px]">
					<span class="text-tnb-ink-soft">{t({ en: 'AI counted 23 · tap to add the one it missed', th: 'AI นับได้ 23 · แตะเพิ่มชิ้นที่พลาด' })}</span>
					<span class="rounded-lg bg-tnb-ink px-2.5 py-1 font-semibold text-white">{t({ en: 'Save to history', th: 'เก็บในประวัติ' })}</span>
				</div>
			</div>
		{:else if visual === 'quality'}
			<div class="grid gap-3 sm:grid-cols-2">
				<div class="min-w-0 rounded-xl border border-tnb-line bg-white p-4 text-[12.5px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<div class="flex items-center justify-between gap-2"><p class="truncate font-semibold text-tnb-ink">{t({ en: 'Inspection lot IL-0087', th: 'ล็อตตรวจ IL-0087' })}</p><span class="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">{t({ en: 'On hold', th: 'กักไว้' })}</span></div>
					<p class="mt-1 truncate text-tnb-ink-soft">{t({ en: 'GR-0412 · Steel bracket · 200 pcs', th: 'GR-0412 · ขาเหล็ก · 200 ชิ้น' })}</p>
					<p class="mt-3 text-[11px] font-semibold tracking-wide text-tnb-ink-soft uppercase">{t({ en: 'Usage decision', th: 'ตัดสินผล' })}</p>
					<div class="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-semibold">
						<span class="rounded-lg bg-tnb-mist px-1 py-2 text-tnb-ink">{t({ en: 'Accept', th: 'ผ่าน' })}</span>
						<span class="rounded-lg bg-red-600 px-1 py-2 text-white">{t({ en: 'Reject', th: 'ไม่ผ่าน' })}</span>
						<span class="rounded-lg bg-tnb-mist px-1 py-2 text-tnb-ink">{t({ en: 'Rework', th: 'แก้ไข' })}</span>
					</div>
					<p class="mt-2 rounded-lg bg-tnb-mist px-2.5 py-2 text-tnb-ink-soft">{t({ en: 'Reason: holes 2 mm off drawing', th: 'เหตุผล: รูเจาะคลาดจากแบบ 2 มม.' })}</p>
				</div>
				<div class="min-w-0 rounded-xl border border-tnb-line bg-white p-4 text-[12.5px] shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
					<div class="flex items-center justify-between gap-2"><p class="truncate font-semibold text-tnb-ink">NCR-2026-0019</p><span class="shrink-0 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-200">{t({ en: 'Open', th: 'เปิดอยู่' })}</span></div>
					{#each [{ l: { en: 'Disposition', th: 'วิธีจัดการ' }, v: { en: 'Return to vendor', th: 'คืนผู้ขาย' } }, { l: { en: 'Vendor return', th: 'ใบคืนสินค้า' }, v: { en: 'Draft ready', th: 'ร่างพร้อมแล้ว' } }, { l: { en: 'Corrective action', th: 'การแก้ไขป้องกัน' }, v: { en: 'Due 15 Jan', th: 'ครบ 15 ม.ค.' } }] as r (r.l.en)}
						<div class="mt-2 flex items-center justify-between gap-2 rounded-lg bg-tnb-mist px-2.5 py-2"><span class="shrink-0 text-tnb-ink-soft">{t(r.l)}</span><span class="min-w-0 truncate text-right font-semibold text-tnb-ink">{t(r.v)}</span></div>
					{/each}
					<p class="mt-3 text-[11px] text-tnb-ink-soft">{t({ en: 'Supplier: 3 NCRs in 12 months', th: 'ผู้ขายรายนี้: NCR 3 ใบใน 12 เดือน' })}</p>
				</div>
			</div>
		{:else if visual === 'compliance'}
			<div class="overflow-hidden rounded-xl border border-tnb-line bg-white shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)]">
				<div class="flex items-center justify-between gap-2 border-b border-tnb-line bg-emerald-50 px-4 py-2.5 text-xs">
					<span class="flex min-w-0 items-center gap-2 font-semibold text-emerald-900"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#5ee6a0] to-[#0b7a55] text-white">✓</span><span class="truncate">ISO 9001:2015</span></span>
					<span class="shrink-0 rounded-full bg-white px-2 py-0.5 font-semibold text-emerald-800 ring-1 ring-emerald-200">{t({ en: 'Certificate: 142 days left', th: 'ใบรับรอง: เหลือ 142 วัน' })}</span>
				</div>
				<ul class="divide-y divide-tnb-line text-[12.5px]">
					{#each clauses as c (c.no)}
						<li class="flex items-center gap-3 px-4 py-2.5">
							<span class="w-8 shrink-0 font-mono text-tnb-ink-soft">{c.no}</span>
							<span class="min-w-0 flex-1 truncate font-medium text-tnb-ink">{t(c.name)}</span>
							<span class="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 {clauseState[c.s].cls}">{t(clauseState[c.s].l)}</span>
						</li>
					{/each}
				</ul>
				<div class="flex flex-wrap items-center justify-between gap-2 border-t border-tnb-line px-4 py-2.5 text-[12px]">
					<span class="text-tnb-ink-soft">{t({ en: 'Statement of Applicability', th: 'Statement of Applicability' })}</span>
					<span class="rounded-lg bg-tnb-ink px-2.5 py-1 font-semibold text-white">{t({ en: 'Export Excel', th: 'ส่งออก Excel' })}</span>
				</div>
			</div>
		{:else if visual === 'pos'}
			<div class="grid gap-3 rounded-xl border border-tnb-line bg-white p-3 shadow-[0_10px_30px_-12px_rgba(23,22,28,0.2)] sm:grid-cols-[1fr_12rem]">
				<div class="grid grid-cols-3 gap-2">
					{#each [{ n: { en: 'Latte', th: 'ลาเต้' }, p: 65 }, { n: { en: 'Mug', th: 'แก้วมัค' }, p: 290 }, { n: { en: 'Croissant', th: 'ครัวซองต์' }, p: 75 }, { n: { en: 'Beans 250 g', th: 'เมล็ด 250 ก.' }, p: 420 }, { n: { en: 'Tea', th: 'ชาไทย' }, p: 55 }, { n: { en: 'Tote bag', th: 'กระเป๋าผ้า' }, p: 190 }] as p (p.n.en)}
						<div class="rounded-lg bg-orange-50 p-2.5 text-[12px]"><p class="font-medium text-tnb-ink">{t(p.n)}</p><p class="text-orange-700 tabular-nums">{baht(p.p)}</p></div>
					{/each}
				</div>
				<div class="rounded-lg bg-tnb-mist p-3 text-[12px]">
					<p class="font-semibold text-tnb-ink">{t({ en: 'Bill', th: 'บิล' })} #0281</p>
					<div class="mt-2 flex justify-between"><span>{t({ en: 'Latte', th: 'ลาเต้' })} ×2</span><span class="tabular-nums">฿130</span></div>
					<div class="flex justify-between"><span>{t({ en: 'Mug', th: 'แก้วมัค' })}</span><span class="tabular-nums">฿290</span></div>
					<div class="mt-2 flex justify-between border-t border-tnb-line pt-2 font-semibold"><span>{t({ en: 'Total', th: 'รวม' })}</span><span class="tabular-nums">฿420</span></div>
					<p class="mt-3 rounded-lg bg-orange-700 py-2 text-center font-semibold text-white">PromptPay QR</p>
				</div>
			</div>
		{:else}
			<ProductMock module={visual === 'payroll' ? 'people' : 'operation'} {locale} />
		{/if}
	</div>
	<figcaption class="mt-3 text-center text-sm text-tnb-ink-soft">{t(caption[visual])}</figcaption>
</figure>
