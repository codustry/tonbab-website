<script lang="ts">
	/**
	 * ROI calculator on /pricing (#roi; owner 2027-01-01, codustry/tonbab #2550 / #2556).
	 * Pure client-side maths from $lib/marketing/roi (unit-tested). Conservative defaults:
	 * only half of the time saved counts, stock and collections are optional upside, and
	 * every assumption is listed with its source. The depa 200% line stays hidden until
	 * Tonbab is listed in the depa Digital Catalog (SHOW_DEPA).
	 */
	import { ENTITY, ONBOARDING, planYearly } from '$lib/seo/site';
	import {
		BIZ_TYPES,
		ROI_ASSUMPTIONS,
		ROI_PLANS,
		SETUP_HOURS,
		TOOL_KEYS,
		computeRoi,
		defaultsFor,
		onboardingChoices,
		roiEmailBody,
		suggestPlan,
		wholeMonths,
		type BizType,
		type OnboardingChoice,
		type RoiPlan
	} from '$lib/marketing/roi';

	type Locale = 'th' | 'en';
	let { locale }: { locale: Locale } = $props();
	const th = $derived(locale === 'th');
	const t = (b: { th: string; en: string }) => (th ? b.th : b.en);
	const SHOW_DEPA = false;

	let input = $state(defaultsFor('trading'));
	const r = $derived(computeRoi(input));
	const suggested = $derived(suggestPlan(input.type, input.staff));
	let sent = $state(false);

	function setType(type: BizType) {
		const keep = { rate: input.rate, includeUpside: input.includeUpside, perUser: input.perUser, depaEligible: input.depaEligible };
		input = { ...defaultsFor(type), ...keep };
		sent = false;
	}
	function setPlan(plan: RoiPlan) {
		input.plan = plan;
		input.onboarding = plan === 'business' ? ONBOARDING.recommended : 'none';
		input.setupHours = SETUP_HOURS[plan];
		sent = false;
	}

	/** Digits with thousands separators for the money fields ("15,000,000"). */
	const group = (n: number | null | undefined) => (n ? Math.round(n).toLocaleString('en-US') : '');
	/**
	 * Reads a money field as the visitor types: keeps digits only, writes the value back with
	 * separators, and puts the caret after the same number of digits so typing mid-number works.
	 */
	function typeMoney(el: HTMLInputElement): number {
		const caret = el.selectionStart ?? el.value.length;
		const digitsBefore = el.value.slice(0, caret).replace(/\D/g, '').length;
		const digits = el.value.replace(/\D/g, '').slice(0, 13);
		const n = digits ? Number(digits) : 0;
		const text = group(n);
		el.value = text;
		let pos = 0;
		for (let seen = 0; pos < text.length && seen < digitsBefore; pos++) if (/\d/.test(text[pos])) seen++;
		el.setSelectionRange(pos, pos);
		return n;
	}
	/** Percent label without float noise (0.07 * 100 = 7.000000000000001). */
	const P = (x: number) => `${Math.round(x * 10000) / 100}%`;
	const b = (n: number) => '฿' + Math.round(n).toLocaleString('en-US');
	const pct = (n: number | null) => (n === null ? '–' : `${n > 0 ? '+' : ''}${Math.round(n * 100)}%`);
	const planName = (p: RoiPlan) => p.charAt(0).toUpperCase() + p.slice(1);
	const months = $derived.by(() => {
		const p = r.paybackMonths;
		if (p === null) return null;
		return wholeMonths(p);
	});

	const TYPE: Record<BizType, { th: string; en: string }> = {
		trading: { th: 'ซื้อมาขายไป / นำเข้า', en: 'Trading / import' },
		factory: { th: 'โรงงาน', en: 'Factory' },
		retail: { th: 'ร้านค้า / POS', en: 'Retail / POS' },
		service: { th: 'บริการ', en: 'Service' }
	};
	const TOOL: Record<(typeof TOOL_KEYS)[number], { th: string; en: string }> = {
		accounting: { th: 'โปรแกรมบัญชี', en: 'Accounting' },
		pos: { th: 'POS หน้าร้าน', en: 'POS' },
		hr: { th: 'HR และเงินเดือน', en: 'HR and payroll' },
		stock: { th: 'สต็อก / ออเดอร์ออนไลน์', en: 'Stock / online orders' },
		crm: { th: 'CRM', en: 'CRM' },
		other: { th: 'อื่น ๆ', en: 'Other' }
	};
	const OB: Record<OnboardingChoice, { th: string; en: string }> = {
		none: { th: 'ตั้งค่าเอง (วิดีโอและคู่มือ)', en: 'On my own (videos and guides)' },
		quickStart: { th: `Quick Start ${b(ONBOARDING.packages.quickStart)}`, en: `Quick Start ${b(ONBOARDING.packages.quickStart)}` },
		goLive: { th: `Go-Live ${b(ONBOARDING.packages.goLive)} (แนะนำ)`, en: `Go-Live ${b(ONBOARDING.packages.goLive)} (recommended)` },
		goLiveOnSite: { th: `Go-Live On-site ${b(ONBOARDING.packages.goLiveOnSite)}`, en: `Go-Live On-site ${b(ONBOARDING.packages.goLiveOnSite)}` }
	};

	const mailHref = $derived(
		`mailto:${ENTITY.email}?subject=${encodeURIComponent(`Tonbab ${input.plan} ROI estimate`)}&body=${encodeURIComponent(roiEmailBody(input, r))}`
	);

	const chip = (on: boolean) =>
		`rounded-lg border px-3 py-2 text-sm font-medium transition ${on ? 'border-tnb-blue bg-tnb-wash text-tnb-blue-deep ring-2 ring-tnb-blue/30' : 'border-tnb-line bg-white text-tnb-ink hover:border-tnb-blue/50'}`;
	const field = 'mt-1 block w-full rounded-lg border border-tnb-line bg-white px-3 py-2 text-[15px] tabular-nums text-tnb-ink focus:border-tnb-blue focus:outline-none focus:ring-2 focus:ring-tnb-blue/30';
	const label = 'block text-sm font-medium text-tnb-ink';

	const sources: { k: string; label: { th: string; en: string }; value: string | { th: string; en: string }; src: { th: string; en: string }; href?: string }[] = [
		{ k: 'A1', label: { th: 'ค่าจ้างต่อชั่วโมง รวมสวัสดิการ', en: 'Cost per office hour, with benefits' }, value: `฿${ROI_ASSUMPTIONS.rate}`, src: { th: 'ประมาณการ: ประกาศงานพนักงานบัญชี ฿15,000–20,000/เดือน บน JobThai หาร 176 ชั่วโมง คูณราว 1.3 สำหรับประกันสังคมและสวัสดิการ', en: 'Estimate: accounting-officer ads at ฿15,000–20,000/month on JobThai, ÷ 176 hours, × about 1.3 for social security and benefits' }, href: 'https://www.jobthai.com/th/jobs?jobtype=42,15&page=1' },
		{ k: 'A2', label: { th: 'ชั่วโมงที่ประหยัดได้ต่อคนต่อสัปดาห์', en: 'Hours saved per person per week' }, value: '3', src: { th: 'ประมาณการ: คีย์ข้อมูลซ้ำน้อยลง ปิดงบเร็วขึ้น ยื่นภาษีและเงินเดือนจากระบบ นับสต็อกด้วยการสแกน', en: 'Estimate: less re-keying, a faster month-end, tax and payroll filed from the system, stock counts by scan' } },
		{ k: 'A3', label: { th: 'สัดส่วนเวลาที่นับเป็นเงิน', en: 'Share of saved time counted as money' }, value: P(ROI_ASSUMPTIONS.realisation), src: { th: 'ประมาณการ: เวลาที่ประหยัดได้จะเป็นเงินก็ต่อเมื่อไม่ต้องจ้างเพิ่มหรือลด OT จึงนับแค่ครึ่งเดียว', en: 'Estimate: saved time is only money if it avoids a hire or overtime, so we count half' } },
		{ k: 'A5', label: { th: 'ราคาโปรแกรมที่ใช้แทน', en: 'Prices of the tools replaced' }, value: { th: 'ตามประเภทธุรกิจ', en: 'By business type' }, src: { th: 'ราคาต่อปีจากหน้าราคาทางการของ PEAK, FlowAccount, empeo, StoreHub และ ZORT (ZORT ประมาณ) ดูเมื่อ 1 ม.ค. 2570 แก้ได้ทุกช่อง', en: 'Yearly list prices from the official PEAK, FlowAccount, empeo, StoreHub and ZORT pricing pages (ZORT approximate), seen 1 Jan 2027. Every price is editable' } },
		{ k: 'A6', label: { th: 'เวลาตั้งค่าของทีมคุณเอง (เป็นต้นทุน)', en: 'Your own set-up time (a cost)' }, value: `${SETUP_HOURS.starter} / ${SETUP_HOURS.standard} / ${SETUP_HOURS.business} / ${SETUP_HOURS.enterprise} h`, src: { th: 'ประมาณการ ต่อแพ็กเกจ Starter / Standard / Business / Enterprise', en: 'Estimate, per plan: Starter / Standard / Business / Enterprise' } },
		{ k: 'A7', label: { th: 'สต็อกที่ลดได้ (ส่วนเพิ่ม)', en: 'Stock reduction (upside)' }, value: P(ROI_ASSUMPTIONS.stockCut), src: { th: 'ประมาณการ ใช้ตัวเลขต่ำกว่าที่ผู้ขายรายอื่นใช้ (20–30%) มาก', en: 'Estimate, well below the 20–30% other vendors use' } },
		{ k: 'A8', label: { th: 'ต้นทุนการถือสต็อกต่อปี', en: 'Inventory carrying cost a year' }, value: P(ROI_ASSUMPTIONS.carrying), src: { th: 'หลักทั่วไปของผู้ขายซอฟต์แวร์สต็อก 20–30% (Fishbowl, NetSuite)', en: 'Inventory-software rule of thumb of 20–30% (Fishbowl, NetSuite)' }, href: 'https://www.netsuite.com/portal/resource/articles/inventory-management/inventory-carrying-costs.shtml' },
		{ k: 'A9', label: { th: 'สต็อกสูญหายและผิดพลาดที่ลดได้', en: 'Stock loss and errors avoided' }, value: P(ROI_ASSUMPTIONS.stockLoss), src: { th: 'ประมาณการ ของมูลค่าสต็อก', en: 'Estimate, of stock value' } },
		{ k: 'A10', label: { th: 'เก็บเงินได้เร็วขึ้น (ส่วนเพิ่ม)', en: 'Faster collections (upside)' }, value: { th: `3 วัน × ${P(ROI_ASSUMPTIONS.costOfMoney)}`, en: `3 days × ${P(ROI_ASSUMPTIONS.costOfMoney)}` }, src: { th: 'ประมาณการ: ลดวันเก็บหนี้ 3 วัน (บริการ 5 วัน ร้านค้า 0) × ยอดขายต่อวัน × ต้นทุนเงิน 7% ต่อปี', en: 'Estimate: 3 fewer days to collect (service 5, retail 0) × daily revenue × 7% cost of money a year' } }
	];
</script>

<div class="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
	<!-- Inputs -->
	<div class="space-y-5 rounded-2xl bg-tnb-paper p-5 ring-1 ring-tnb-hair sm:p-7">
		<fieldset>
			<legend class={label}>{t({ th: 'ประเภทธุรกิจ', en: 'Business type' })}</legend>
			<div class="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={t({ th: 'ประเภทธุรกิจ', en: 'Business type' })}>
				{#each BIZ_TYPES as ty (ty)}
					<button type="button" role="radio" aria-checked={input.type === ty} class={chip(input.type === ty)} onclick={() => setType(ty)}>{t(TYPE[ty])}</button>
				{/each}
			</div>
		</fieldset>

		<div class="grid gap-4 sm:grid-cols-2">
			<div>
				<label for="roi-staff" class={label}>{t({ th: 'พนักงานออฟฟิศที่ทำเอกสาร บัญชี สต็อก', en: 'Office staff on documents, accounts or stock' })}</label>
				<input id="roi-staff" type="number" min="0" max="500" inputmode="numeric" bind:value={input.staff} class={field} />
			</div>
			<div>
				<label for="roi-rate" class={label}>{t({ th: 'ค่าจ้างต่อชั่วโมง รวมสวัสดิการ (บาท)', en: 'Cost per hour, with benefits (THB)' })}</label>
				<input id="roi-rate" type="number" min="0" max="5000" inputmode="numeric" bind:value={input.rate} class={field} />
			</div>
		</div>

		<div>
			<label for="roi-hours" class="flex items-baseline justify-between gap-3 text-sm font-medium text-tnb-ink">
				<span>{t({ th: 'ชั่วโมงที่ประหยัดได้ต่อคนต่อสัปดาห์', en: 'Hours saved per person per week' })}</span>
				<span class="shrink-0 tabular-nums text-tnb-blue-deep">{input.hours} {t({ th: 'ชม.', en: 'h' })}</span>
			</label>
			<input id="roi-hours" type="range" min="1" max="8" step="1" bind:value={input.hours} class="mt-2 w-full accent-tnb-blue" />
		</div>

		<fieldset>
			<legend class={label}>{t({ th: 'โปรแกรมที่จ่ายอยู่ตอนนี้ (บาทต่อปี)', en: 'Tools you pay for today (THB a year)' })}</legend>
			<div class="mt-2 grid gap-2 sm:grid-cols-2">
				{#each TOOL_KEYS as k (k)}
					<div class="flex items-center gap-2 rounded-lg border border-tnb-line bg-white px-3 py-2">
						<input id="roi-tool-{k}" type="checkbox" bind:checked={input.tools[k].on} class="h-4 w-4 shrink-0 accent-tnb-blue" />
						<label for="roi-tool-{k}" class="min-w-0 flex-1 text-sm text-tnb-ink">{t(TOOL[k])}</label>
						<input
							type="number"
							min="0"
							inputmode="numeric"
							aria-label={`${t(TOOL[k])} ${t({ th: 'บาทต่อปี', en: 'THB a year' })}`}
							bind:value={input.tools[k].price}
							oninput={() => (input.tools[k].on = (input.tools[k].price ?? 0) > 0)}
							class="w-24 shrink-0 rounded-md border border-tnb-line px-2 py-1 text-right text-sm tabular-nums text-tnb-ink focus:border-tnb-blue focus:outline-none"
						/>
					</div>
				{/each}
			</div>
		</fieldset>

		<div class="grid gap-4 sm:grid-cols-2">
			<div>
				<label for="roi-stock" class={label}>{t({ th: 'มูลค่าสต็อกเฉลี่ย (ถ้ามี)', en: 'Average stock value (optional)' })}</label>
				<input id="roi-stock" type="text" inputmode="numeric" autocomplete="off" value={group(input.stockValue)} oninput={(e) => (input.stockValue = typeMoney(e.currentTarget))} class={field} />
			</div>
			<div>
				<label for="roi-rev" class={label}>{t({ th: 'ยอดขายต่อปี (ถ้ามี)', en: 'Yearly revenue (optional)' })}</label>
				<input id="roi-rev" type="text" inputmode="numeric" autocomplete="off" value={group(input.revenue)} oninput={(e) => (input.revenue = typeMoney(e.currentTarget))} class={field} />
			</div>
		</div>

		<fieldset>
			<legend class={label}>{t({ th: 'แพ็กเกจ', en: 'Plan' })}</legend>
			<div class="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={t({ th: 'แพ็กเกจ', en: 'Plan' })}>
				{#each ROI_PLANS as p (p)}
					<button type="button" role="radio" aria-checked={input.plan === p} class={chip(input.plan === p)} onclick={() => setPlan(p)}>{planName(p)}</button>
				{/each}
			</div>
			{#if suggested !== input.plan}
				<p class="mt-2 text-sm text-tnb-ink-soft">
					{t({ th: 'จากข้อมูลนี้ เราแนะนำ', en: 'From these numbers we suggest' })}
					<button type="button" class="font-semibold text-tnb-blue hover:underline" onclick={() => setPlan(suggested)}>{planName(suggested)}</button>
				</p>
			{/if}
		</fieldset>

		{#if input.plan === 'business'}
			<div>
				<label for="roi-ob" class={label}>{t({ th: 'Onboarding กับทีมงาน (เลือกได้ ไม่บังคับ)', en: 'Onboarding with our team (optional)' })}</label>
				<select id="roi-ob" bind:value={input.onboarding} class={field}>
					{#each onboardingChoices('business') as o (o)}<option value={o}>{t(OB[o])}</option>{/each}
				</select>
			</div>
		{:else}
			<p class="rounded-lg bg-tnb-mist px-3 py-2 text-sm text-tnb-ink-soft">
				{input.plan === 'enterprise'
					? t({ th: 'Enterprise รวม onboarding ไว้แล้วตามตกลง ตัวเลขนี้ใช้ราคาเริ่มต้น ราคาจริงตามขอบเขตงาน', en: 'Enterprise includes onboarding as agreed. This uses the starting price; the real price follows your scope.' })
					: t({ th: 'ตั้งค่าเองด้วยวิดีโอสอนใช้งานและคู่มือ ไม่มีค่าติดตั้ง', en: 'Set up on your own with video tutorials and guides. No set-up fee.' })}
			</p>
		{/if}

		<details class="group">
			<summary class="cursor-pointer text-sm font-semibold text-tnb-blue [&::-webkit-details-marker]:hidden">{t({ th: 'เปรียบเทียบกับระบบที่คิดราคาต่อผู้ใช้', en: 'Compare with a per-user system' })}</summary>
			<div class="mt-3 space-y-3">
				<label class="flex items-center gap-2 text-sm text-tnb-ink"><input type="checkbox" bind:checked={input.perUser.on} class="h-4 w-4 accent-tnb-blue" />{t({ th: 'แสดงการเปรียบเทียบ', en: 'Show the comparison' })}</label>
				<div class="grid gap-4 sm:grid-cols-2">
					<div>
						<label for="roi-users" class={label}>{t({ th: 'จำนวนผู้ใช้', en: 'Users' })}</label>
						<input id="roi-users" type="number" min="0" inputmode="numeric" bind:value={input.perUser.users} class={field} />
					</div>
					<div>
						<label for="roi-ppu" class={label}>{t({ th: 'บาทต่อผู้ใช้ต่อปี', en: 'THB per user a year' })}</label>
						<input id="roi-ppu" type="number" min="0" inputmode="numeric" bind:value={input.perUser.pricePerUser} class={field} />
					</div>
				</div>
			</div>
		</details>

		{#if SHOW_DEPA}
			<label class="flex items-center gap-2 text-sm text-tnb-ink"><input type="checkbox" bind:checked={input.depaEligible} class="h-4 w-4 accent-tnb-blue" />{t({ th: 'กิจการเข้าเงื่อนไขหักภาษี 200%', en: 'Eligible for the 200% tax deduction' })}</label>
		{/if}
	</div>

	<!-- Results -->
	<div class="rounded-2xl bg-tnb-ink p-5 text-white sm:p-7 lg:sticky lg:top-24" aria-live="polite">
		<p class="text-sm font-medium text-white/70">{planName(input.plan)} · {t(TYPE[input.type])}</p>
		<p class="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
			{#if months === null}
				{t({ th: 'ใส่ตัวเลขเพื่อคำนวณ', en: 'Add your numbers to see a result' })}
			{:else if months > 36}
				{t({ th: 'คืนทุนนานกว่า 3 ปี', en: 'Pays back in more than 3 years' })}
			{:else}
				{t({ th: `คืนทุนในราว ${months} เดือน`, en: `Pays back in about ${months} month${months === 1 ? '' : 's'}` })}
			{/if}
		</p>
		<p class="mt-1 text-sm text-white/70">
			{input.includeUpside
				? t({ th: 'รวมเวลา โปรแกรมที่เลิกใช้ และส่วนเพิ่มจากสต็อกและการเก็บเงิน', en: 'Counting time, tools replaced, and the stock and collections upside' })
				: t({ th: 'นับเฉพาะเวลาที่ประหยัดได้ครึ่งเดียวและโปรแกรมที่เลิกใช้', en: 'Counting only half of the time saved and the tools replaced' })}
		</p>
		<dl class="mt-6 space-y-3 text-[15px]">
			<div class="flex items-baseline justify-between gap-4 border-b border-white/15 pb-3">
				<dt class="min-w-0">
					{t({ th: 'ประหยัดได้ต่อปี', en: 'Savings a year' })}
					<span class="block text-xs text-white/60">{t({ th: `เวลา ${b(r.time)} · โปรแกรมที่เลิกใช้ ${b(r.tools)}`, en: `Time ${b(r.time)} · tools replaced ${b(r.tools)}` })}</span>
				</dt>
				<dd class="shrink-0 text-xl font-semibold tabular-nums">{b(r.hard)}</dd>
			</div>
			<div class="flex items-baseline justify-between gap-4 border-b border-white/15 pb-3">
				<dt class="min-w-0">
					{t({ th: 'ต้นทุนปีแรก', en: 'Year-1 cost' })}
					<span class="block text-xs text-white/60">
						{t({ th: `แพ็กเกจ ${b(r.price)}`, en: `Plan ${b(r.price)}` })}{#if r.onboarding > 0}{t({ th: ` · onboarding ${b(r.onboarding)}`, en: ` · onboarding ${b(r.onboarding)}` })}{/if}{t({ th: ` · เวลาตั้งค่าของทีมคุณ ${b(r.setup)}`, en: ` · your team's set-up time ${b(r.setup)}` })}
					</span>
				</dt>
				<dd class="shrink-0 text-xl font-semibold tabular-nums">{b(r.cost1)}</dd>
			</div>
			<div class="grid grid-cols-2 gap-3 border-b border-white/15 pb-3">
				<div>
					<dt class="text-xs text-white/60">{t({ th: 'ผลตอบแทนปีแรก', en: 'ROI, year 1' })}</dt>
					<dd class="text-lg font-semibold tabular-nums">{pct(r.roi1)}</dd>
				</div>
				<div>
					<dt class="text-xs text-white/60">{t({ th: 'ผลตอบแทน 3 ปี', en: 'ROI, 3 years' })}</dt>
					<dd class="text-lg font-semibold tabular-nums">{pct(r.roi3)}</dd>
				</div>
			</div>
			<div class="border-b border-white/15 pb-3">
				<label class="flex items-start gap-2">
					<input type="checkbox" bind:checked={input.includeUpside} class="mt-1 h-4 w-4 shrink-0 accent-tnb-amber" />
					<span class="min-w-0">
						{t({ th: `รวมส่วนเพิ่มจากสต็อกและการเก็บเงิน ${b(r.upside)} ต่อปี`, en: `Include upside from stock and collections: ${b(r.upside)} a year` })}
						<span class="block text-xs text-white/60">{t({ th: 'นับเฉพาะเมื่อบริษัทลดสต็อกได้จริง', en: 'Only real if the company actually cuts stock' })}</span>
					</span>
				</label>
			</div>
			{#if input.perUser.on && r.perUserYearly > 0}
				<div class="border-b border-white/15 pb-3 text-sm">
					{t({
						th: `ระบบคิดต่อผู้ใช้ ${input.perUser.users} คน ≈ ${b(r.perUserYearly)} ต่อปี เทียบกับ ${planName(input.plan)} ${b(r.price)} ต่อปี ผู้ใช้ไม่จำกัด`,
						en: `A per-user system for ${input.perUser.users} users ≈ ${b(r.perUserYearly)} a year, vs ${planName(input.plan)} at ${b(r.price)} a year with unlimited users`
					})}
				</div>
			{/if}
			{#if SHOW_DEPA && r.depaSaving > 0}
				<div class="border-b border-white/15 pb-3 text-sm">{t({ th: `ภาษีที่ประหยัดเพิ่มจากการหัก 200% ≈ ${b(r.depaSaving)} ต่อปี`, en: `Extra tax saved by the 200% deduction ≈ ${b(r.depaSaving)} a year` })}</div>
			{/if}
		</dl>
		<div class="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
			{#if input.plan === 'business' || input.plan === 'enterprise'}
				<a href={mailHref} onclick={() => (sent = true)} class="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2.5 font-semibold text-tnb-blue-deep transition hover:bg-white/90">{t({ th: 'ส่งผลนี้ให้ทีมขาย', en: 'Send this to sales' })}</a>
			{/if}
			{#if input.plan !== 'enterprise'}
				<a href={`${ENTITY.signupUrl}?plan=${input.plan}`} class="inline-flex items-center justify-center rounded-lg border border-white/40 px-4 py-2.5 font-semibold text-white transition hover:bg-white/10">{t({ th: 'เริ่มใช้งาน', en: 'Get started' })}</a>
			{/if}
		</div>
		{#if sent}<p class="mt-3 text-sm text-white/80" role="status">{t({ th: 'เปิดอีเมลพร้อมตัวเลขของคุณแล้วครับ กดส่งแล้วทีมขายจะติดต่อกลับ', en: 'Your email app has opened with your numbers. Send it and our sales team will get back to you.' })}</p>{/if}
		<p class="mt-5 text-xs leading-relaxed text-white/60">{t({ th: 'ผลลัพธ์เป็นการประมาณ ไม่ใช่การรับประกัน ราคายังไม่รวม VAT 7% ชำระรายปี', en: 'An estimate, not a guarantee. Prices before 7% VAT, billed yearly.' })}</p>
	</div>
</div>

<details class="mt-4 rounded-2xl bg-tnb-mist p-5 sm:p-6">
	<summary class="cursor-pointer font-semibold text-tnb-ink [&::-webkit-details-marker]:hidden">{t({ th: 'ดูสมมติฐานทั้งหมด', en: 'See every assumption' })}</summary>
	<p class="mt-3 text-sm text-tnb-ink-soft">
		{t({
			th: `สูตร: เวลา = พนักงาน × ชั่วโมงต่อสัปดาห์ × ${ROI_ASSUMPTIONS.weeks} สัปดาห์ × ค่าจ้างต่อชั่วโมง × ${P(ROI_ASSUMPTIONS.realisation)} · คืนทุน = ต้นทุนปีแรก ÷ (ประหยัดต่อปี ÷ 12) · ผลตอบแทน 3 ปีนับค่า onboarding และเวลาตั้งค่าครั้งเดียว`,
			en: `Formula: time = staff × hours a week × ${ROI_ASSUMPTIONS.weeks} weeks × cost per hour × ${P(ROI_ASSUMPTIONS.realisation)} · payback = year-1 cost ÷ (savings a year ÷ 12) · the 3-year ROI counts onboarding and set-up time once`
		})}
	</p>
	<ul class="mt-4 divide-y divide-tnb-hair border-y border-tnb-hair">
		{#each sources as s (s.k)}
			<li class="grid gap-1 py-3 text-sm sm:grid-cols-[3rem_1fr_9rem_2fr] sm:gap-4">
				<span class="text-tnb-ink-soft">{s.k}</span>
				<span class="font-medium text-tnb-ink">{t(s.label)}</span>
				<span class="tabular-nums text-tnb-ink">{typeof s.value === 'string' ? s.value : t(s.value)}</span>
				<span class="text-tnb-ink-soft">{t(s.src)}{#if s.href} <a href={s.href} rel="noopener noreferrer" target="_blank" class="text-tnb-blue hover:underline">{t({ th: 'ที่มา', en: 'source' })}</a>{/if}</span>
			</li>
		{/each}
	</ul>
	<p class="mt-3 text-xs text-tnb-ink-soft">{t({ th: `Enterprise ใช้ราคาเริ่มต้น ${b(planYearly('enterprise'))} ต่อปี ตัวเลขจริงคำนวณร่วมกับทีมขายตามขอบเขตงาน`, en: `Enterprise uses the starting price of ${b(planYearly('enterprise'))} a year; real figures are worked out with sales on your scope.` })}</p>
</details>
