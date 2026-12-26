<script lang="ts">
	/**
	 * Quote request for the Codustry website services (#2340). Posts straight to the Tonbab app's
	 * public lead endpoint (CORS allow-listed to this site), which creates a lead in Codustry's CRM.
	 * No account, no payment. A hidden honeypot field catches bots; Cloudflare Turnstile is shown
	 * only when the app says it is configured.
	 */
	import { onMount } from 'svelte';
	import { CheckCircle2 } from 'lucide-svelte';
	import { LEAD_URL, SALES_EMAIL, type WebsiteOffer } from '$lib/marketing/website-services-data';

	type Locale = 'th' | 'en';
	let { locale, offer }: { locale: Locale; offer: WebsiteOffer } = $props();
	const th = $derived(locale === 'th');

	let pkg = $state('unsure');
	let need = $state('');
	let websiteUrl = $state('');
	let budget = $state('');
	let timeline = $state('');
	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let company = $state('');
	let hp = $state('');
	let token = $state<string | null>(null);
	let sending = $state(false);
	let done = $state(false);
	let error = $state<string | null>(null);
	let fields = $state<Record<string, string>>({});
	let tsBox = $state<HTMLDivElement | null>(null);

	const input = 'mt-1 block w-full rounded-lg border border-tnb-line bg-white px-3 py-2 text-[15px] text-tnb-ink focus:border-tnb-blue focus:outline-none focus:ring-2 focus:ring-tnb-blue/30';
	const label = 'block text-sm font-medium text-tnb-ink';
	const fe = (k: string) => (fields[k] ? (fields[k] === 'required' ? (th ? 'จำเป็นต้องกรอก' : 'Required') : th ? 'กรุณาตรวจสอบข้อมูลนี้' : 'Please check this field') : null);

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
				body: JSON.stringify({ package: pkg, need, website_url: websiteUrl, budget, timeline, name, phone, email, company, hp, locale, turnstile: token })
			});
			const out = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: Record<string, string> };
			if (out.ok) done = true;
			else if (res.status === 400 && out.fields) fields = out.fields;
			else error = res.status === 429 ? (th ? 'ส่งคำขอบ่อยเกินไป กรุณาลองใหม่ภายหลังครับ' : 'Too many requests. Please try again later.') : th ? `ส่งคำขอไม่สำเร็จ กรุณาลองใหม่ หรืออีเมลถึง ${SALES_EMAIL} ครับ` : `Could not send your request. Please try again or email ${SALES_EMAIL}.`;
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
		<div>
			<label for="ws-pkg" class={label}>{th ? 'แพ็กเกจ' : 'Package'}</label>
			<select id="ws-pkg" bind:value={pkg} class={input}>
				<option value="website">{th ? 'เว็บไซต์' : 'Website'}</option>
				<option value="store">{th ? 'ร้านค้าออนไลน์' : 'Online store'}</option>
				<option value="unsure">{th ? 'ยังไม่แน่ใจ' : 'Not sure yet'}</option>
			</select>
		</div>
		<div>
			<label for="ws-need" class={label}>{th ? 'ต้องการอะไร' : 'What do you need?'}</label>
			<textarea id="ws-need" bind:value={need} rows="4" maxlength="1500" required class={input} placeholder={th ? 'เช่น เว็บไซต์สำหรับร้านของผม มีหน้าติดต่อและรูปสินค้า' : 'For example: a website for my shop with a contact page and product photos.'}></textarea>
			{#if fe('need')}<p class="mt-1 text-sm text-red-700">{fe('need')}</p>{/if}
		</div>
		<div class="grid gap-4 sm:grid-cols-3">
			<div class="sm:col-span-3">
				<label for="ws-url" class={label}>{th ? 'เว็บไซต์ปัจจุบัน (ถ้ามี)' : 'Your current website (optional)'}</label>
				<input id="ws-url" bind:value={websiteUrl} maxlength="200" class={input} placeholder="www.example.com" />
				{#if fe('website_url')}<p class="mt-1 text-sm text-red-700">{fe('website_url')}</p>{/if}
			</div>
			<div class="sm:col-span-3 grid gap-4 sm:grid-cols-2">
				<div>
					<label for="ws-budget" class={label}>{th ? 'งบประมาณ (ไม่บังคับ)' : 'Budget (optional)'}</label>
					<input id="ws-budget" bind:value={budget} maxlength="100" class={input} />
				</div>
				<div>
					<label for="ws-time" class={label}>{th ? 'ต้องการเมื่อไหร่ (ไม่บังคับ)' : 'When do you need it? (optional)'}</label>
					<input id="ws-time" bind:value={timeline} maxlength="100" class={input} />
				</div>
			</div>
		</div>
		<div class="grid gap-4 sm:grid-cols-2">
			<div>
				<label for="ws-name" class={label}>{th ? 'ชื่อผู้ติดต่อ' : 'Contact name'}</label>
				<input id="ws-name" bind:value={name} maxlength="120" required autocomplete="name" class={input} />
				{#if fe('name')}<p class="mt-1 text-sm text-red-700">{fe('name')}</p>{/if}
			</div>
			<div>
				<label for="ws-company" class={label}>{th ? 'บริษัท / ร้าน (ไม่บังคับ)' : 'Company (optional)'}</label>
				<input id="ws-company" bind:value={company} maxlength="120" autocomplete="organization" class={input} />
			</div>
			<div>
				<label for="ws-phone" class={label}>{th ? 'เบอร์โทร' : 'Phone'}</label>
				<input id="ws-phone" bind:value={phone} maxlength="30" required type="tel" autocomplete="tel" class={input} />
				{#if fe('phone')}<p class="mt-1 text-sm text-red-700">{fe('phone')}</p>{/if}
			</div>
			<div>
				<label for="ws-email" class={label}>{th ? 'อีเมล' : 'Email'}</label>
				<input id="ws-email" bind:value={email} maxlength="200" type="email" autocomplete="email" class={input} />
				{#if fe('email')}<p class="mt-1 text-sm text-red-700">{fe('email')}</p>{/if}
			</div>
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
