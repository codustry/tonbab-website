<script lang="ts">
	/**
	 * Quote request for the Codustry website services (#2340). Posts straight to the Tonbab app's
	 * public lead endpoint (CORS allow-listed to this site), which creates a lead in Codustry's CRM.
	 * No account, no payment. Five fields up front (package, name, phone or LINE ID, email, a short
	 * note); URL, budget, timeline and company sit behind "add details". A hidden honeypot field
	 * catches bots; Cloudflare Turnstile is shown only when the app says it is configured.
	 */
	import { onMount } from 'svelte';
	import { CheckCircle2, ChevronDown } from 'lucide-svelte';
	import { LEAD_URL, SALES_EMAIL, type WebsiteOffer } from '$lib/marketing/website-services-data';

	type Locale = 'th' | 'en';
	let { locale, offer, pkg = $bindable('store') }: { locale: Locale; offer: WebsiteOffer; pkg?: string } = $props();
	const th = $derived(locale === 'th');

	let need = $state('');
	let websiteUrl = $state('');
	let budget = $state('');
	let timeline = $state('');
	let name = $state('');
	let contact = $state('');
	let email = $state('');
	let company = $state('');
	let hp = $state('');
	let more = $state(false);
	let token = $state<string | null>(null);
	let sending = $state(false);
	let done = $state(false);
	let error = $state<string | null>(null);
	let fields = $state<Record<string, string>>({});
	let tsBox = $state<HTMLDivElement | null>(null);

	const input = 'mt-1 block w-full rounded-lg border border-tnb-line bg-white px-3 py-2.5 text-[15px] text-tnb-ink focus:border-tnb-blue focus:outline-none focus:ring-2 focus:ring-tnb-blue/30';
	const label = 'block text-sm font-medium text-tnb-ink';
	const fe = (k: string) => (fields[k] ? (fields[k] === 'required' ? (th ? 'จำเป็นต้องกรอก' : 'Required') : th ? 'กรุณาตรวจสอบข้อมูลนี้' : 'Please check this field') : null);
	const pkgs = $derived([
		{ v: 'website', t: th ? 'เว็บไซต์' : 'Website' },
		{ v: 'store', t: th ? 'ร้านค้าออนไลน์' : 'Online store' },
		{ v: 'unsure', t: th ? 'ยังไม่แน่ใจ' : 'Not sure' }
	]);

	// Turnstile, only when the app reports a site key (explicit render, no cookies set by us).
	onMount(() => {
		const key = offer.turnstileSiteKey;
		if (!key) return;
		const s = document.createElement('script');
		s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
		s.async = true;
		s.onload = () => {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			(window as any).turnstile?.render(tsBox, { sitekey: key, callback: (t: string) => (token = t), 'expired-callback': () => (token = null) });
		};
		document.head.appendChild(s);
	});

	/** One box for "phone or LINE ID": a phone-looking value is sent as the phone, anything else as the LINE ID. */
	function splitContact(v: string): { phone: string; line_id: string } {
		const t = v.trim();
		const digits = t.replace(/\D/g, '');
		return /^[+\d\s().-]+$/.test(t) && digits.length >= 9 ? { phone: t, line_id: '' } : { phone: '', line_id: t };
	}

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		if (sending) return;
		sending = true;
		error = null;
		fields = {};
		try {
			const res = await fetch(LEAD_URL, {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ package: pkg, need, website_url: websiteUrl, budget, timeline, name, ...splitContact(contact), email, company, hp, locale, turnstile: token })
			});
			const out = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: Record<string, string> };
			if (out.ok) done = true;
			else if (res.status === 400 && out.fields) {
				fields = out.fields;
				if (fields.website_url) more = true;
			} else error = res.status === 429 ? (th ? 'ส่งคำขอบ่อยเกินไป กรุณาลองใหม่ภายหลังครับ' : 'Too many requests. Please try again later.') : th ? `ส่งคำขอไม่สำเร็จ กรุณาลองใหม่ หรืออีเมลถึง ${SALES_EMAIL} ครับ` : `Could not send your request. Please try again or email ${SALES_EMAIL}.`;
		} catch {
			error = th ? `ส่งคำขอไม่สำเร็จ กรุณาลองใหม่ หรืออีเมลถึง ${SALES_EMAIL} ครับ` : `Could not send your request. Please try again or email ${SALES_EMAIL}.`;
		} finally {
			sending = false;
		}
	}
</script>

{#if !offer.enabled}
	<p class="rounded-xl bg-tnb-mist p-5 text-tnb-ink">
		{th ? 'ขอใบเสนอราคาได้ทางอีเมล' : 'Ask for a quote by email'}:
		<a class="font-semibold text-tnb-blue hover:underline" href="mailto:{SALES_EMAIL}">{SALES_EMAIL}</a>
	</p>
{:else if done}
	<div class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900" role="status">
		<CheckCircle2 class="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
		<div>
			<p class="font-semibold">{th ? 'ขอบคุณครับ เราได้รับคำขอแล้ว' : 'Thank you, we got your request'}</p>
			<p class="mt-1">{th ? 'ทีมงานจะติดต่อกลับภายใน 1 วันทำการครับ' : 'Our team will contact you within 1 business day.'}</p>
		</div>
	</div>
{:else}
	<form onsubmit={submit} class="space-y-4" novalidate>
		<fieldset>
			<legend class={label}>{th ? 'แพ็กเกจ' : 'Package'}</legend>
			<div class="mt-1 grid grid-cols-3 gap-2" role="radiogroup">
				{#each pkgs as p (p.v)}
					<button type="button" role="radio" aria-checked={pkg === p.v} onclick={() => (pkg = p.v)} class="rounded-lg border px-2 py-2.5 text-sm font-semibold transition {pkg === p.v ? 'border-tnb-blue bg-tnb-wash text-tnb-blue-deep ring-2 ring-tnb-blue/30' : 'border-tnb-line bg-white text-tnb-ink hover:border-tnb-blue/50'}">{p.t}</button>
				{/each}
			</div>
		</fieldset>
		<div class="grid gap-4 sm:grid-cols-2">
			<div>
				<label for="ws-name" class={label}>{th ? 'ชื่อผู้ติดต่อ' : 'Your name'}</label>
				<input id="ws-name" bind:value={name} maxlength="120" required autocomplete="name" class={input} />
				{#if fe('name')}<p class="mt-1 text-sm text-red-700">{fe('name')}</p>{/if}
			</div>
			<div>
				<label for="ws-contact" class={label}>{th ? 'เบอร์โทร หรือ LINE ID' : 'Phone or LINE ID'}</label>
				<input id="ws-contact" bind:value={contact} maxlength="60" required autocomplete="tel" class={input} />
				{#if fe('phone')}<p class="mt-1 text-sm text-red-700">{fe('phone')}</p>{/if}
			</div>
		</div>
		<div>
			<label for="ws-email" class={label}>{th ? 'อีเมล' : 'Email'}</label>
			<input id="ws-email" bind:value={email} maxlength="200" type="email" autocomplete="email" class={input} />
			{#if fe('email')}<p class="mt-1 text-sm text-red-700">{fe('email')}</p>{/if}
		</div>
		<div>
			<label for="ws-need" class={label}>{th ? 'บอกเราสั้น ๆ' : 'Tell us briefly'} <span class="font-normal text-tnb-ink-soft">({th ? 'ไม่บังคับ' : 'optional'})</span></label>
			<textarea id="ws-need" bind:value={need} rows="3" maxlength="1500" class={input} placeholder={th ? 'เช่น ร้านขายสบู่ อยากได้เว็บไซต์พร้อมตะกร้าสินค้า' : 'For example: I sell soap and want a website with a cart.'}></textarea>
		</div>
		<div>
			<button type="button" class="inline-flex items-center gap-1.5 text-sm font-semibold text-tnb-blue hover:underline" aria-expanded={more} onclick={() => (more = !more)}>
				<ChevronDown class="h-4 w-4 transition {more ? 'rotate-180' : ''}" aria-hidden="true" />{th ? 'เพิ่มรายละเอียด (ไม่บังคับ)' : 'Add details (optional)'}
			</button>
			{#if more}
				<div class="mt-3 grid gap-4 sm:grid-cols-2">
					<div class="sm:col-span-2">
						<label for="ws-url" class={label}>{th ? 'เว็บไซต์ปัจจุบัน' : 'Your current website'}</label>
						<input id="ws-url" bind:value={websiteUrl} maxlength="200" class={input} placeholder="www.example.com" />
						{#if fe('website_url')}<p class="mt-1 text-sm text-red-700">{fe('website_url')}</p>{/if}
					</div>
					<div>
						<label for="ws-budget" class={label}>{th ? 'งบประมาณ' : 'Budget'}</label>
						<input id="ws-budget" bind:value={budget} maxlength="100" class={input} />
					</div>
					<div>
						<label for="ws-time" class={label}>{th ? 'ต้องการเมื่อไหร่' : 'When do you need it?'}</label>
						<input id="ws-time" bind:value={timeline} maxlength="100" class={input} />
					</div>
					<div class="sm:col-span-2">
						<label for="ws-company" class={label}>{th ? 'บริษัท / ร้าน' : 'Company'}</label>
						<input id="ws-company" bind:value={company} maxlength="120" autocomplete="organization" class={input} />
					</div>
				</div>
			{/if}
		</div>
		<!-- Honeypot: people never see or fill this. -->
		<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
			<label>Leave this empty<input tabindex="-1" autocomplete="off" bind:value={hp} /></label>
		</div>
		{#if offer.turnstileSiteKey}<div bind:this={tsBox}></div>{/if}
		<p class="text-sm text-tnb-ink-soft">{th ? 'เราใช้ข้อมูลนี้เพื่อติดต่อกลับเรื่องคำขอนี้เท่านั้น ไม่มีการเรียกเก็บเงินเมื่อส่งแบบฟอร์ม' : 'We use these details only to contact you about this request. Nothing is charged when you send the form.'}</p>
		{#if error}<p class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>{/if}
		<button type="submit" disabled={sending} class="btn-primary w-full justify-center disabled:opacity-60 sm:w-auto">{sending ? (th ? 'กำลังส่ง...' : 'Sending...') : th ? 'ส่งคำขอใบเสนอราคา' : 'Request a quote'}</button>
	</form>
{/if}
