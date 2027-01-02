<script lang="ts">
	/**
	 * "Which plan fits?" on /pricing (owner D-C, codustry/tonbab #2550). Asks for the employee band,
	 * places or companies, plan interest, needs and timing, then routes with `routeLead`:
	 * Business/Enterprise, more than 30 employees, several companies, a control need or custom work
	 * → talk to sales; everyone else → the self-service path (sign up and buy online).
	 *
	 * The site has no plan-lead endpoint yet, so "talk to sales" opens an email to sales@codustry.com
	 * with every answer in the body: the same channel the site already used for sales and demos.
	 * No file upload: the channel can't carry one. Follow-up: a public lead endpoint in the app.
	 */
	import { CheckCircle2 } from 'lucide-svelte';
	import { ENTITY } from '$lib/seo/site';
	import {
		EMPLOYEE_BANDS,
		NEEDS,
		PLACES,
		PLAN_INTERESTS,
		TIMING,
		leadEmailBody,
		routeLead,
		suggestSelfPlan,
		type EmployeeBand,
		type LeadAnswers,
		type Need,
		type PlanInterest,
		type Places,
		type Timing
	} from '$lib/marketing/sales-routing';

	type Locale = 'th' | 'en';
	let { locale, plan = $bindable(''), custom = $bindable(false) }: { locale: Locale; plan?: PlanInterest | ''; custom?: boolean } = $props();
	const th = $derived(locale === 'th');
	const t = (b: { th: string; en: string }) => (th ? b.th : b.en);

	let employees = $state<EmployeeBand | ''>('');
	let places = $state<Places | ''>('');
	let needs = $state<Need[]>([]);
	let timing = $state<Timing | ''>('');
	let name = $state('');
	let company = $state('');
	let phone = $state('');
	let email = $state('');
	let note = $state('');
	let result = $state<'self' | 'sales' | null>(null);
	let error = $state<string | null>(null);
	let mailHref = $state('');

	// "Tell us what you need" in the customization section ticks custom work.
	$effect(() => {
		if (custom && !needs.includes('customization')) needs = [...needs, 'customization'];
	});

	const answers = $derived<LeadAnswers>({ employees, places, plan, needs, timing });
	const selfPlan = $derived(suggestSelfPlan(answers));

	const L = {
		employees: { th: 'พนักงานในบริษัท', en: 'Employees' },
		places: { th: 'จำนวนที่ตั้งหรือบริษัท', en: 'Places or companies' },
		plan: { th: 'แพ็กเกจที่สนใจ', en: 'Plan you have in mind' },
		needs: { th: 'ต้องการเรื่องไหนบ้าง (เลือกได้หลายข้อ)', en: 'What do you need? (pick any)' },
		timing: { th: 'อยากเริ่มใช้เมื่อไร', en: 'When do you want to start?' }
	};
	const OPT: Record<string, { th: string; en: string }> = {
		'1-10': { th: '1–10 คน', en: '1–10' },
		'11-30': { th: '11–30 คน', en: '11–30' },
		'31-200': { th: '31–200 คน', en: '31–200' },
		'200+': { th: 'มากกว่า 200 คน', en: 'More than 200' },
		'1': { th: '1 แห่ง', en: '1 place' },
		'2-3': { th: '2–3 แห่ง', en: '2–3 places' },
		'4+': { th: '4 แห่งขึ้นไป', en: '4 or more' },
		companies: { th: 'หลายบริษัท', en: 'Several companies' },
		starter: { th: 'Starter', en: 'Starter' },
		standard: { th: 'Standard', en: 'Standard' },
		business: { th: 'Business', en: 'Business' },
		enterprise: { th: 'Enterprise', en: 'Enterprise' },
		unsure: { th: 'ยังไม่แน่ใจ', en: 'Not sure' },
		iso: { th: 'ISO หรือ PDPA', en: 'ISO or PDPA' },
		export: { th: 'ส่งออก', en: 'Exporting' },
		boi: { th: 'BOI', en: 'BOI' },
		sso: { th: 'เข้าระบบด้วยบัญชีองค์กร (SSO)', en: 'Company sign-in (SSO)' },
		multi_company: { th: 'หลายบริษัท', en: 'Several companies' },
		branches: { th: 'สาขา', en: 'Branches' },
		customization: { th: 'ความต้องการอื่นๆ (งานปรับแต่ง)', en: 'Customization' },
		now: { th: 'ภายในเดือนนี้', en: 'This month' },
		'3m': { th: 'ภายใน 3 เดือน', en: 'Within 3 months' },
		'6m': { th: '3–6 เดือน', en: '3–6 months' },
		looking: { th: 'ดูข้อมูลไว้ก่อน', en: 'Just looking' }
	};

	const chip = (on: boolean) =>
		`rounded-lg border px-3 py-2 text-sm font-medium transition ${on ? 'border-tnb-blue bg-tnb-wash text-tnb-blue-deep ring-2 ring-tnb-blue/30' : 'border-tnb-line bg-white text-tnb-ink hover:border-tnb-blue/50'}`;
	const input = 'mt-1 block w-full rounded-lg border border-tnb-line bg-white px-3 py-2.5 text-[15px] text-tnb-ink focus:border-tnb-blue focus:outline-none focus:ring-2 focus:ring-tnb-blue/30';
	const label = 'block text-sm font-medium text-tnb-ink';

	function toggleNeed(n: Need) {
		needs = needs.includes(n) ? needs.filter((x) => x !== n) : [...needs, n];
		if (n === 'customization') custom = needs.includes(n);
	}

	function submit(e: SubmitEvent) {
		e.preventDefault();
		error = null;
		const route = routeLead(answers);
		if (route === 'sales') {
			if (!name.trim() || (!phone.trim() && !email.trim())) {
				error = t({ th: 'กรุณากรอกชื่อ และเบอร์โทร LINE ID หรืออีเมล เพื่อให้ทีมขายติดต่อกลับได้ครับ', en: 'Please add your name and a phone number, LINE ID or email so our sales team can reach you.' });
				return;
			}
			const subject = `Tonbab ${plan && plan !== 'unsure' ? plan : 'plan'} enquiry${company.trim() ? ` · ${company.trim()}` : ''}`;
			mailHref = `mailto:${ENTITY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(leadEmailBody(answers, { name, company, phone, email }, note, locale))}`;
			result = 'sales';
			window.location.href = mailHref;
		} else {
			result = 'self';
		}
	}
</script>

{#snippet radios(key: string, legend: { th: string; en: string }, options: readonly string[], value: string, set: (v: string) => void)}
	<fieldset>
		<legend class={label}>{t(legend)}</legend>
		<div class="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={t(legend)}>
			{#each options as o (o)}
				<button type="button" role="radio" aria-checked={value === o} class={chip(value === o)} onclick={() => set(value === o ? '' : o)} data-field={key}>{t(OPT[o])}</button>
			{/each}
		</div>
	</fieldset>
{/snippet}

{#if result === 'self'}
	<div class="space-y-4" role="status">
		<p class="text-lg font-semibold text-tnb-ink">{t({ th: `${selfPlan === 'starter' ? 'Starter' : 'Standard'} น่าจะเหมาะกับคุณครับ`, en: `${selfPlan === 'starter' ? 'Starter' : 'Standard'} looks like a good fit` })}</p>
		<p class="text-[15px] leading-relaxed text-tnb-ink-soft">
			{t({
				th: 'สมัครและซื้อเองได้ทันที ทดลองใช้ Business ฟรี 30 วันก่อนก็ได้ ระหว่างตั้งค่ามีวิดีโอสอนใช้งาน คู่มือ และซัพพอร์ตทางโทรศัพท์ แชท และ LINE ช่วยตลอดครับ',
				en: 'Sign up and buy online today, or try Business free for 30 days first. Video tutorials, guides and support by phone, chat and LINE help you while you set up.'
			})}
		</p>
		<div class="flex flex-wrap gap-2">
			<a href={`${ENTITY.signupUrl}?plan=${selfPlan}`} class="btn-primary">{t({ th: 'ซื้อเลย', en: 'Buy now' })}</a>
			<a href={`${ENTITY.signupUrl}?plan=${selfPlan}`} class="btn-soft">{t({ th: 'ทดลองใช้', en: 'Try it' })}</a>
		</div>
		<p class="text-sm text-tnb-ink-soft">
			{t({ th: 'มีคำถาม? โทร', en: 'Questions? Call' })}
			<a class="font-medium text-tnb-blue hover:underline" href={`tel:${ENTITY.phone.replace(/-/g, '')}`}>{ENTITY.phoneDisplay}</a>
			{t({ th: 'หรือแชทกับทีมซัพพอร์ตได้เลยครับ', en: 'or chat with our support team.' })}
		</p>
		<button type="button" class="text-sm font-semibold text-tnb-blue hover:underline" onclick={() => (result = null)}>{t({ th: 'แก้คำตอบ', en: 'Change my answers' })}</button>
	</div>
{:else if result === 'sales'}
	<div class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900" role="status">
		<CheckCircle2 class="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
		<div class="min-w-0">
			<p class="font-semibold">{t({ th: 'เปิดอีเมลพร้อมคำตอบของคุณแล้วครับ', en: 'Your email app has opened with your answers' })}</p>
			<p class="mt-1 text-[15px]">{t({ th: 'กดส่งอีเมลนั้น แล้วทีมขายจะติดต่อกลับภายใน 1 วันทำการ ถ้าอีเมลไม่เปิด โทรหาเราได้ที่', en: 'Send it and our sales team will contact you within 1 business day. If nothing opened, call us on' })} <a class="font-semibold underline" href={`tel:${ENTITY.phone.replace(/-/g, '')}`}>{ENTITY.phoneDisplay}</a> {t({ th: 'หรือ', en: 'or' })} <a class="font-semibold underline" href={mailHref}>{t({ th: 'เปิดอีเมลอีกครั้ง', en: 'open the email again' })}</a></p>
			<button type="button" class="mt-3 text-sm font-semibold text-emerald-900 underline" onclick={() => (result = null)}>{t({ th: 'แก้คำตอบ', en: 'Change my answers' })}</button>
		</div>
	</div>
{:else}
	<form onsubmit={submit} class="space-y-5" novalidate>
		{@render radios('employees', L.employees, EMPLOYEE_BANDS, employees, (v) => (employees = v as EmployeeBand | ''))}
		{@render radios('places', L.places, PLACES, places, (v) => (places = v as Places | ''))}
		{@render radios('plan', L.plan, PLAN_INTERESTS, plan, (v) => (plan = v as PlanInterest | ''))}
		<fieldset>
			<legend class={label}>{t(L.needs)}</legend>
			<div class="mt-2 flex flex-wrap gap-2">
				{#each NEEDS as n (n)}
					<button type="button" aria-pressed={needs.includes(n)} class={chip(needs.includes(n))} onclick={() => toggleNeed(n)}>{t(OPT[n])}</button>
				{/each}
			</div>
		</fieldset>
		{@render radios('timing', L.timing, TIMING, timing, (v) => (timing = v as Timing | ''))}
		<div class="grid gap-4 sm:grid-cols-2">
			<div>
				<label for="sc-name" class={label}>{t({ th: 'ชื่อผู้ติดต่อ', en: 'Your name' })}</label>
				<input id="sc-name" bind:value={name} maxlength="120" autocomplete="name" class={input} />
			</div>
			<div>
				<label for="sc-company" class={label}>{t({ th: 'บริษัท / ร้าน', en: 'Company' })}</label>
				<input id="sc-company" bind:value={company} maxlength="120" autocomplete="organization" class={input} />
			</div>
			<div>
				<label for="sc-phone" class={label}>{t({ th: 'เบอร์โทร หรือ LINE ID', en: 'Phone or LINE ID' })}</label>
				<input id="sc-phone" bind:value={phone} maxlength="60" autocomplete="tel" class={input} />
			</div>
			<div>
				<label for="sc-email" class={label}>{t({ th: 'อีเมล', en: 'Email' })}</label>
				<input id="sc-email" bind:value={email} maxlength="200" type="email" autocomplete="email" class={input} />
			</div>
		</div>
		<div>
			<label for="sc-note" class={label}>{needs.includes('customization') ? t({ th: 'เล่าความต้องการของคุณ', en: 'Tell us what you need' }) : t({ th: 'บอกเราสั้น ๆ', en: 'Anything else?' })} <span class="font-normal text-tnb-ink-soft">({t({ th: 'ไม่บังคับ', en: 'optional' })})</span></label>
			<textarea id="sc-note" bind:value={note} rows="3" maxlength="1500" class={input} placeholder={needs.includes('customization') ? t({ th: 'เช่น อยากได้แบบฟอร์มใบกำกับภาษีตามแบบเดิม และเชื่อมกับเครื่องชั่งในโรงงาน', en: 'For example: our own tax-invoice layout, and a link to the scales in our factory.' }) : ''}></textarea>
		</div>
		<p class="text-sm text-tnb-ink-soft">{t({ th: 'ชื่อและช่องทางติดต่อใช้เมื่อคุยกับทีมขายเท่านั้น เราใช้ข้อมูลนี้เพื่อติดต่อกลับเรื่องนี้เท่านั้น', en: 'Name and contact details are only needed if we pass you to sales. We use them only to reply to you about this.' })}</p>
		{#if error}<p class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>{/if}
		<button type="submit" class="btn-primary w-full justify-center sm:w-auto">{t({ th: 'ดูแพ็กเกจที่เหมาะ', en: 'See which plan fits' })}</button>
	</form>
{/if}
