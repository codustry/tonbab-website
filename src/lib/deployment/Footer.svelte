<script lang="ts">
	/**
	 * Tonbab marketing footer, registered via setChrome() in $lib/deployment/chrome.ts.
	 *
	 * Phone first (owner, 2026-12-30: "I think you can do better on the footer"):
	 * one compact CTA card, the link groups as accordions (collapsed by default,
	 * like the mobile menu), a contact card, then legal + language + copyright.
	 * From md up the same markup shows every group open as columns. Module names
	 * and icons come from nav-modules.ts so they match the menu exactly.
	 */
	import { TonbabLogo } from '$lib/components/brand';
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale, getAlternateLocale, SUPPORTED_LOCALES } from '$lib/i18n';
	import { page } from '$app/state';
	import { cookieName, cookieMaxAge } from '$lib/paraglide/runtime';
	import { brochureHref } from '$lib/marketing/brochure';
	import type { SiteFooterProps } from '$lib/components/www/chrome';
	import { ChevronDown, ArrowRight, MessageCircle, Mail, Phone, Globe } from 'lucide-svelte';
	import { navModules } from './nav-modules';

	let props: SiteFooterProps = $props();
	const loc = $derived(toLocale(props.locale));
	const alternateLocale = $derived(getAlternateLocale(loc));

	const SALES_EMAIL = 'sales@codustry.com';
	const PHONE_DISPLAY = '02-873-4448';
	const PHONE_HREF = 'tel:028734448';

	type FooterLink = { href: string; label: string; external?: boolean; download?: boolean };
	type Group = 'modules' | 'product' | 'resources' | 'company';

	// Labels are the same messages the header menu uses, so a page has one name.
	const productLinks = $derived<FooterLink[]>([
		{ href: localePath(loc, '/pricing'), label: m.mkt_nav_pricing() },
		{ href: localePath(loc, '/features'), label: m.mkt_nav_all_features() },
		{ href: localePath(loc, '/ai'), label: m.mkt_nav_ai_full() },
		{ href: localePath(loc, '/industries'), label: m.mkt_nav_industries() },
		{ href: localePath(loc, '/compare'), label: m.mkt_nav_compare() },
		{ href: localePath(loc, '/migration'), label: m.mkt_nav_switch() },
		{ href: localePath(loc, '/website-services'), label: m.mkt_nav_website_build() }
	]);
	const resourceLinks = $derived<FooterLink[]>([
		{ href: localePath(loc, '/whats-new'), label: m.mkt_nav_whats_new() },
		{ href: localePath(loc, '/docs'), label: m.mkt_nav_docs() },
		{ href: localePath(loc, '/faq'), label: m.mkt_nav_faq() },
		{ href: localePath(loc, '/blog'), label: m.nav_blog() },
		{ href: localePath(loc, '/developers'), label: m.mkt_nav_developers() },
		{ href: 'https://api.tonbab.com/docs', label: m.mkt_footer_api_docs(), external: true },
		{ href: brochureHref('main', loc), label: m.mkt_nav_brochure(), download: true }
	]);
	const companyLinks = $derived<FooterLink[]>([
		{ href: localePath(loc, '/what-is-tonbab'), label: m.mkt_nav_what_is() },
		{ href: localePath(loc, '/story'), label: m.story_nav() },
		{ href: localePath(loc, '/customers'), label: m.mkt_nav_customers() },
		{ href: 'https://www.codustry.com', label: m.mkt_footer_product_of(), external: true },
		// CMS footer menu (/admin/navigation): extra links an editor adds.
		...props.footerNav.map((item) => ({ href: item.href, label: item.label }))
	]);

	// Phone: one group open at a time, all closed at first. md and up ignore
	// this and show every group as a column.
	let openGroup = $state<Group | null>(null);
	const toggle = (g: Group) => (openGroup = openGroup === g ? null : g);

	const alternateHref = $derived.by(() => {
		const segments = page.url.pathname.split('/').filter(Boolean);
		if (SUPPORTED_LOCALES.includes(segments[0] as (typeof SUPPORTED_LOCALES)[number])) {
			segments[0] = alternateLocale;
		} else {
			segments.unshift(alternateLocale);
		}
		return `/${segments.join('/')}${page.url.search}`;
	});
	// Same as the header toggle: remember the choice so bare `/` follows it.
	function rememberLocale() {
		try {
			document.cookie = `${cookieName}=${alternateLocale}; path=/; max-age=${cookieMaxAge}; SameSite=Lax`;
		} catch {
			/* cookies blocked: the link still switches language */
		}
	}

	// The support chat bubble comes from app.tonbab.com/widget.js and has no
	// public open() API, so press its button. If it has not loaded (blocked,
	// offline), fall back to email.
	// The chat widget's greeting card waits for the visitor: app.css keeps it
	// hidden until <html data-chat-greet> is set, which happens once they
	// scroll past the first section (the hero) or after 15 s. CSS also hides
	// it while the cookie banner is open, and always on phones (round button
	// only). Once set it stays for the rest of the visit.
	$effect(() => {
		const root = document.documentElement;
		if (root.hasAttribute('data-chat-greet')) return;
		const allow = () => {
			root.setAttribute('data-chat-greet', '');
			cleanup();
		};
		const onScroll = () => {
			const first = document.querySelector('#main-content > section, #main-content section');
			const limit = first
				? first.getBoundingClientRect().bottom + window.scrollY
				: window.innerHeight;
			if (window.scrollY + window.innerHeight * 0.25 > limit) allow();
		};
		const timer = setTimeout(allow, 15000);
		window.addEventListener('scroll', onScroll, { passive: true });
		function cleanup() {
			clearTimeout(timer);
			window.removeEventListener('scroll', onScroll);
		}
		return cleanup;
	});

	function openChat() {
		const bubble = document.querySelector<HTMLButtonElement>('.tbwc-bubble');
		if (bubble) bubble.click();
		else location.href = `mailto:${SALES_EMAIL}`;
	}
</script>

{#snippet groupHead(g: Group, title: string)}
	<!-- Phone: a full-width toggle. md+: a plain column heading. -->
	<h2 class="md:mb-3">
		<button
			type="button"
			class="flex min-h-14 w-full items-center justify-between gap-3 text-left text-[16px] font-semibold text-tnb-ink md:hidden"
			aria-expanded={openGroup === g}
			aria-controls={`ft-${g}`}
			onclick={() => toggle(g)}
		>
			{title}
			<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition {openGroup === g ? 'bg-tnb-blue/10 text-tnb-blue' : 'text-tnb-ink-soft'}">
				<ChevronDown class="h-5 w-5 transition-transform {openGroup === g ? 'rotate-180' : ''}" aria-hidden="true" />
			</span>
		</button>
		<span class="hidden text-sm font-semibold text-tnb-ink md:block">{title}</span>
	</h2>
{/snippet}

{#snippet linkList(g: Group, links: FooterLink[])}
	<ul id={`ft-${g}`} class="{openGroup === g ? 'block' : 'hidden'} pb-3 md:block md:pb-0">
		{#each links as l (l.href)}
			<li>
				<a
					href={l.href}
					download={l.download || undefined}
					rel={l.external ? 'noopener' : undefined}
					class="flex min-h-11 items-center text-[15px] text-tnb-ink-soft hover:text-tnb-blue md:min-h-0 md:py-1.5 md:text-sm"
				>
					{l.label}{l.external ? ' ↗' : ''}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<footer class="border-t border-tnb-hair bg-tnb-paper text-sm">
	<div class="container mx-auto max-w-6xl px-4 pt-8 md:pt-12">
		<!-- Final CTA: one strong action + log in. Amber is the accent edge only. -->
		<div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-tnb-blue to-tnb-blue-deep px-5 py-6 text-white md:flex md:items-center md:justify-between md:gap-8 md:px-8 md:py-7">
			<span class="absolute inset-y-0 left-0 w-1.5 bg-tnb-amber" aria-hidden="true"></span>
			<div class="min-w-0">
				<p class="text-xl font-semibold leading-snug md:text-2xl">{m.mkt_footer_cta_title()}</p>
				<p class="mt-1.5 text-[15px] leading-relaxed text-white/85">{m.mkt_footer_cta_body()}</p>
			</div>
			<div class="mt-5 grid grid-cols-[1fr_auto] gap-3 md:mt-0 md:flex md:shrink-0">
				<a href="https://app.tonbab.com/signup" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-tnb-blue-deep shadow-sm transition hover:bg-tnb-wash">
					{m.mkt_start_free()}<ArrowRight class="h-4 w-4" aria-hidden="true" />
				</a>
				<a href="https://app.tonbab.com" class="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-5 text-[15px] font-semibold text-white transition hover:bg-white/10">
					{m.mkt_login()}
				</a>
			</div>
		</div>

		<!-- lg+: brand top-left, contact under it, link columns on the right. -->
		<div class="mt-6 md:mt-12 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,3fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
			<!-- Brand (md+). On phones the small logo sits by the copyright instead,
			     so the footer does not repeat the header logo large. -->
			<div class="mb-10 hidden md:block lg:col-start-1 lg:row-start-1 lg:mb-0">
				<a href={`/${loc}`} class="inline-flex min-h-11 items-center text-tnb-ink" aria-label={m.site_name()}>
					<TonbabLogo compact height={30} />
				</a>
				<p class="mt-2 leading-relaxed text-tnb-ink-soft"><span class="block">{m.mkt_footer_tagline()}</span><span class="block">{m.mkt_footer_tagline_2()}</span></p>
			</div>

			<div class="divide-y divide-tnb-hair border-y border-tnb-hair md:grid md:grid-cols-4 md:gap-8 md:divide-y-0 md:border-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
				<nav aria-label={m.mkt_footer_modules()}>
					{@render groupHead('modules', m.mkt_footer_modules())}
					<ul id="ft-modules" class="{openGroup === 'modules' ? 'grid' : 'hidden'} grid-cols-1 pb-3 min-[480px]:grid-cols-2 md:grid md:grid-cols-1 md:pb-0">
						{#each navModules as nm (nm.key)}
							<li>
								<a href={localePath(loc, `/modules/${nm.key}`)} class="flex min-h-11 items-center gap-2.5 text-[15px] text-tnb-ink hover:text-tnb-blue md:min-h-0 md:py-1 md:text-sm">
									<span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg {nm.chip}">
										<nm.icon class="h-4 w-4" aria-hidden="true" />
									</span>
									<span class="min-w-0">{nm.label()}</span>
								</a>
							</li>
						{/each}
						<li>
							<a href={localePath(loc, '/modules')} class="flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-tnb-blue hover:underline md:min-h-0 md:py-1.5 md:text-sm">
								<span class="inline-flex h-7 w-7 shrink-0 items-center justify-center"><ArrowRight class="h-4 w-4" aria-hidden="true" /></span>
								{m.mkt_nav_all_modules()}
							</a>
						</li>
					</ul>
				</nav>
				<nav aria-label={m.mkt_nav_product()}>
					{@render groupHead('product', m.mkt_nav_product())}
					{@render linkList('product', productLinks)}
				</nav>
				<nav aria-label={m.mkt_footer_resources()}>
					{@render groupHead('resources', m.mkt_footer_resources())}
					{@render linkList('resources', resourceLinks)}
				</nav>
				<nav aria-label={m.mkt_footer_company()}>
					{@render groupHead('company', m.mkt_footer_company())}
					{@render linkList('company', companyLinks)}
				</nav>
			</div>

		<!-- Contact: chat, email, phone. -->
		<section aria-labelledby="ft-contact" class="mt-8 md:mt-10 lg:col-start-1 lg:row-start-2 lg:mt-8">
			<h2 id="ft-contact" class="text-sm font-semibold text-tnb-ink">{m.mkt_footer_contact_title()}</h2>
			<ul class="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-1 lg:gap-2">
				<li>
					<button type="button" onclick={openChat} class="flex min-h-14 w-full items-center gap-3 rounded-xl bg-tnb-mist px-3 py-2 text-left transition hover:bg-tnb-wash">
						<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tnb-blue text-white"><MessageCircle class="h-[18px] w-[18px]" aria-hidden="true" /></span>
						<span class="min-w-0">
							<span class="block text-[15px] font-semibold leading-snug text-tnb-ink">{m.mkt_footer_chat()}</span>
							<span class="block text-[13px] leading-snug text-tnb-ink-soft">{m.mkt_footer_chat_hint()}</span>
						</span>
					</button>
				</li>
				<li>
					<a href={`mailto:${SALES_EMAIL}`} class="flex min-h-14 items-center gap-3 rounded-xl bg-tnb-mist px-3 py-2 transition hover:bg-tnb-wash">
						<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-tnb-blue"><Mail class="h-[18px] w-[18px]" aria-hidden="true" /></span>
						<span class="min-w-0">
							<span class="block break-all text-[15px] font-semibold leading-snug text-tnb-ink">{SALES_EMAIL}</span>
							<span class="block text-[13px] leading-snug text-tnb-ink-soft">{m.mkt_footer_email_hint()}</span>
						</span>
					</a>
				</li>
				<li>
					<a href={PHONE_HREF} class="flex min-h-14 items-center gap-3 rounded-xl bg-tnb-mist px-3 py-2 transition hover:bg-tnb-wash">
						<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-tnb-blue"><Phone class="h-[18px] w-[18px]" aria-hidden="true" /></span>
						<span class="min-w-0">
							<span class="block text-[15px] font-semibold leading-snug text-tnb-ink">{PHONE_DISPLAY}</span>
							<span class="block text-[13px] leading-snug text-tnb-ink-soft">{m.mkt_footer_phone_hint()}</span>
						</span>
					</a>
				</li>
			</ul>
			</section>
		</div>
	</div>

	<!-- Bottom bar. Extra bottom padding (safe area + the chat bubble) so the
	     last row is never under the bubble or a phone's browser bar. -->
	<div class="mt-8 border-t border-tnb-hair md:mt-10">
		<div class="container mx-auto max-w-6xl px-4 pt-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-tnb-ink-soft md:pb-24">
			<div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
				<nav aria-label={m.mkt_footer_legal()} class="-mx-2 flex flex-wrap items-center">
					<a href={localePath(loc, '/privacy')} class="inline-flex min-h-11 items-center px-2 text-[13px] hover:text-tnb-blue">{m.mkt_footer_privacy()}</a>
					<a href={localePath(loc, '/terms')} class="inline-flex min-h-11 items-center px-2 text-[13px] hover:text-tnb-blue">{m.mkt_footer_terms()}</a>
					<!-- PDPA: withdrawing consent must be as easy as giving it. The
					     layout opens the consent sheet for any [data-consent-manage]. -->
					<a href="#privacy-settings" data-consent-manage="footer" class="inline-flex min-h-11 items-center px-2 text-[13px] hover:text-tnb-blue">{m.consent_footer_link()}</a>
				</nav>
				<a
					href={alternateHref}
					hreflang={alternateLocale}
					lang={alternateLocale}
					onclick={rememberLocale}
					class="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-tnb-line px-3 text-[13px] font-medium text-tnb-ink hover:border-tnb-blue hover:text-tnb-blue md:self-auto"
				>
					<Globe class="h-4 w-4" aria-hidden="true" />
					<span class="sr-only">{m.mkt_footer_language()}:</span>
					{alternateLocale === 'en' ? 'English' : 'ภาษาไทย'}
				</a>
			</div>
			<div class="mt-4 flex items-start gap-3 md:items-center">
				<span class="mt-0.5 shrink-0 text-tnb-ink md:hidden" aria-hidden="true"><TonbabLogo compact height={22} /></span>
				<p class="text-[12px] leading-relaxed">{m.footer_copyright({ year: new Date().getFullYear().toString() })}</p>
			</div>
		</div>
	</div>
</footer>
