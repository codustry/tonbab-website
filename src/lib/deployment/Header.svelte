<script lang="ts">
	/**
	 * Tonbab marketing header, registered through setChrome() in
	 * $lib/deployment/chrome.ts. This used to be inline in (www)/+layout.svelte;
	 * since Khao Pad v5 (#174) the layout is engine-owned and this lives in
	 * deployment territory so engine merges stop conflicting on it.
	 */
	import { tick } from 'svelte';
	import { TonbabLogo } from '$lib/components/brand';
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale, getAlternateLocale } from '$lib/i18n';
	import { page } from '$app/state';
	import { cookieName, cookieMaxAge } from '$lib/paraglide/runtime';
	import HeaderSearch from '$lib/components/www/HeaderSearch.svelte';
	import {
		Menu,
		X,
		ChevronDown,
		ChevronRight,
		ArrowRight,
		FileDown,
		Search,
		Sparkles,
		LayoutGrid,
		ArrowLeftRight,
		Code,
		Globe,
		Boxes,
		Building2,
		Tag,
		HeartHandshake,
		Library,
		Factory,
		Ship,
		BrickWall,
		Zap,
		ShoppingBasket,
		Megaphone,
		BookMarked,
		CircleHelp,
		Newspaper,
		Flag,
		Scale,
		Info,
		FileCode2
	} from 'lucide-svelte';
	import { industryCards as industryList } from '$lib/marketing/industry-index.generated';
	import { brochureHref } from '$lib/marketing/brochure';
	import { navModules } from './nav-modules';
	import type { SiteHeaderProps } from '$lib/components/www/chrome';

	let props: SiteHeaderProps = $props();
	const loc = $derived(toLocale(props.locale));
	const alternateLocale = $derived(getAlternateLocale(loc));

	// The toggle is the ONE place a visitor states a language preference.
	// Remember it so bare `/` (Thai-first by default) sends them back to
	// the language they picked — see (www)/+page.server.ts.
	function rememberLocale() {
		try {
			document.cookie = `${cookieName}=${alternateLocale}; path=/; max-age=${cookieMaxAge}; SameSite=Lax`;
		} catch {
			/* cookies blocked — the link still switches language */
		}
	}

	// Product menu, "More" group: the cross-cutting pages next to the modules.
	// Same list (and labels) on desktop and mobile.
	const productLinks: { href: string; label: () => string; icon: typeof Sparkles; ai?: boolean }[] = [
		{ href: '/ai', label: m.mkt_nav_ai_full, icon: Sparkles, ai: true },
		{ href: '/features', label: m.mkt_nav_all_features, icon: LayoutGrid },
		{ href: '/migration', label: m.mkt_nav_switch, icon: ArrowLeftRight },
		{ href: '/developers', label: m.mkt_nav_for_developers, icon: Code },
		{ href: '/website-services', label: m.mkt_nav_website_build, icon: Globe }
	];
	const resourceLinks: { href: string; label: () => string; icon: typeof Sparkles; external?: boolean }[] = [
		{ href: '/whats-new', label: m.mkt_nav_whats_new, icon: Megaphone },
		{ href: '/docs', label: m.mkt_nav_docs, icon: BookMarked },
		{ href: '/faq', label: m.mkt_nav_faq, icon: CircleHelp },
		{ href: '/blog', label: m.nav_blog, icon: Newspaper },
		{ href: '/story', label: m.story_nav, icon: Flag },
		{ href: '/compare', label: m.mkt_nav_compare, icon: Scale },
		{ href: '/what-is-tonbab', label: m.mkt_nav_what_is, icon: Info },
		{ href: 'https://api.tonbab.com/docs', label: m.mkt_footer_api_docs, icon: FileCode2, external: true }
	];
	// One icon per industry page (slugs from industry-pages-data.ts).
	const industryIcons: Record<string, typeof Sparkles> = {
		manufacturing: Factory,
		importers: Ship,
		construction: BrickWall,
		contractors: Zap,
		'beauty-food': ShoppingBasket
	};
	const industryIcon = (slug: string) => industryIcons[slug] ?? Building2;

	let mobileOpen = $state(false);
	// Mobile accordions: collapsed by default, one open at a time, so every
	// top-level item fits on a 360×640 phone without scrolling.
	type Section = 'product' | 'industries' | 'resources';
	let mobileSection = $state<Section | null>(null);
	let menuButton = $state<HTMLButtonElement | null>(null);
	let closeButton = $state<HTMLButtonElement | null>(null);
	let drawerEl = $state<HTMLElement | null>(null);
	let drawerScroll = $state<HTMLElement | null>(null);
	// True while the menu list has more below the fold: the pinned footer
	// then casts a shadow so the cut-off rows read as "scroll for more".
	let moreBelow = $state(false);

	// Desktop dropdowns — one open at a time; outside click / Escape closes.
	let openMenu = $state<Section | null>(null);
	function toggleMenu(which: Section) {
		openMenu = openMenu === which ? null : which;
	}

	function openDrawer() {
		mobileSection = null;
		mobileOpen = true;
		tick().then(() => {
			closeButton?.focus();
			updateScrollCue();
		});
	}
	function closeDrawer(restoreFocus = true) {
		if (!mobileOpen) return;
		mobileOpen = false;
		mobileSection = null;
		if (restoreFocus) tick().then(() => menuButton?.focus());
	}
	async function toggleSection(which: Section, btn: HTMLElement) {
		mobileSection = mobileSection === which ? null : which;
		await tick();
		// Bring an opened section's header to the top if its rows would
		// otherwise start below the fold (Resources is last in the list).
		if (mobileSection === which && drawerScroll) {
			const panel = document.getElementById(`mnav-${which}`);
			const view = drawerScroll.getBoundingClientRect();
			if (panel && panel.getBoundingClientRect().top > view.bottom - 120) {
				const top = drawerScroll.scrollTop + btn.getBoundingClientRect().top - view.top - 8;
				drawerScroll.scrollTo({ top, behavior: 'smooth' });
			}
		}
		updateScrollCue();
	}
	function updateScrollCue() {
		const el = drawerScroll;
		moreBelow = !!el && el.scrollHeight - el.scrollTop - el.clientHeight > 4;
	}
	// Keep Tab / Shift+Tab inside the open drawer.
	function trapFocus(e: KeyboardEvent) {
		if (e.key !== 'Tab' || !drawerEl) return;
		const items = Array.from(
			drawerEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')
		).filter((el) => el.offsetParent !== null);
		if (items.length === 0) return;
		const first = items[0];
		const last = items[items.length - 1];
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}

	// Close menus whenever the route changes (client-side navigation keeps the layout mounted).
	$effect(() => {
		void page.url.pathname;
		mobileOpen = false;
		mobileSection = null;
		openMenu = null;
	});
	// While the mobile drawer is open: lock page scroll, and flag <html> so
	// the support chat bubble hides instead of covering the drawer's
	// buttons (CSS at the end of app.css).
	$effect(() => {
		if (typeof document === 'undefined') return;
		const root = document.documentElement;
		document.body.style.overflow = mobileOpen ? 'hidden' : '';
		if (mobileOpen) root.setAttribute('data-nav-open', '');
		else root.removeAttribute('data-nav-open');
		return () => {
			document.body.style.overflow = '';
			root.removeAttribute('data-nav-open');
		};
	});
</script>

<!-- Thai-first language toggle: TH always sits first; the current language
     is a highlighted label, the other one is the link (keeps the path).
     `big` is the drawer variant: 44px-tall segments for thumbs. -->
{#snippet langToggle(big = false)}
	<div
		class="inline-flex shrink-0 items-center rounded-lg border border-tnb-line bg-white text-[13px] font-semibold {big ? 'overflow-hidden' : 'p-0.5'}"
		role="group"
		aria-label="ภาษา / Language"
	>
		{#each ['th', 'en'] as const as l (l)}
			{#if l === loc}
				<span aria-current="true" class="bg-tnb-ink text-white {big ? 'inline-flex h-11 w-11 items-center justify-center' : 'rounded-md px-2 py-1'}">{l.toUpperCase()}</span>
			{:else}
				<a
					href={props.alternateHref}
					hreflang={l}
					lang={l}
					onclick={rememberLocale}
					data-sveltekit-reload
					class="text-tnb-ink-soft hover:bg-tnb-mist hover:text-tnb-ink {big ? 'inline-flex h-11 w-11 items-center justify-center' : 'rounded-md px-2 py-1'}"
					>{l.toUpperCase()}</a
				>
			{/if}
		{/each}
	</div>
{/snippet}

<!-- Soft icon tile used on every menu row (desktop dropdowns and the
     mobile menu): light blue tint + Tonbab blue icon; violet only for AI. -->
{#snippet tile(Icon: typeof Sparkles, ai = false, small = false)}
	<span class="inline-flex shrink-0 items-center justify-center rounded-lg {small ? 'h-8 w-8' : 'h-9 w-9'} {ai ? 'bg-violet-50 text-violet-600' : 'bg-tnb-blue/10 text-tnb-blue'}"><Icon class={small ? 'h-4 w-4' : 'h-[18px] w-[18px]'} aria-hidden="true" /></span>
{/snippet}

<svelte:window
	onclick={() => (openMenu = null)}
	onkeydown={(e) => {
		if (e.key === 'Escape') {
			openMenu = null;
			closeDrawer();
		}
	}}
/>

	<header class="sticky top-0 z-50 border-b border-tnb-hair bg-tnb-paper/90 backdrop-blur">
		<div class="container mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
			<a href={`/${loc}`} class="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-tnb-ink" aria-label={props.siteName}>
				{#if props.logoMediaId}
					<!-- A logo uploaded in the CMS (Design settings) overrides the built-in one. -->
					<img src={`/api/media/${props.logoMediaId}`} alt="" class="h-8 w-auto" height="32" />
				{:else}
					<TonbabLogo compact height={30} />
				{/if}
			</a>
			<!-- Desktop: Product ▾ · Industries ▾ · Pricing · Customers · Resources ▾ ... search · language · Log in · Start. -->
			<nav class="hidden min-w-0 flex-1 items-center gap-0.5 whitespace-nowrap text-[15px] lg:flex" aria-label={m.mkt_nav_main_menu()}>
				<div class="relative">
					<button type="button" class="inline-flex items-center gap-1 rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist" aria-expanded={openMenu === 'product'} aria-haspopup="true" onclick={(e) => { e.stopPropagation(); toggleMenu('product'); }}>
						{m.mkt_nav_product()}<ChevronDown class="h-4 w-4 transition {openMenu === 'product' ? 'rotate-180' : ''}" aria-hidden="true" />
					</button>
					{#if openMenu === 'product'}
						<div class="absolute left-0 top-full z-50 mt-2 grid w-[42rem] grid-cols-[1.5fr_1fr] gap-2 whitespace-normal rounded-xl border border-tnb-line bg-tnb-paper p-3 shadow-[0_10px_30px_rgba(23,22,28,0.12)]" onclick={(e) => e.stopPropagation()} role="presentation">
							<div>
								<p class="px-3 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-tnb-ink-soft">{m.mkt_nav_modules()}</p>
								{#each navModules as nm (nm.key)}
									<a href={localePath(loc, `/modules/${nm.key}`)} class="flex items-center gap-3 rounded-lg px-3 py-1.5 hover:bg-tnb-mist">
										{@render tile(nm.icon, false, true)}
										<span class="min-w-0">
											<span class="block font-medium leading-tight text-tnb-ink">{nm.label()}</span>
											<span class="block text-[13px] leading-snug text-tnb-ink-soft">{nm.desc()}</span>
										</span>
									</a>
								{/each}
								<div class="mx-1 my-1 h-px bg-tnb-line" aria-hidden="true"></div>
								<a href={localePath(loc, '/modules')} class="flex items-center gap-1 rounded-lg px-3 py-2 font-semibold text-tnb-blue hover:bg-tnb-mist">{m.mkt_nav_all_modules()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
							</div>
							<div class="self-start border-l border-tnb-hair pl-2">
								<p class="px-3 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-tnb-ink-soft">{m.mkt_nav_more()}</p>
								{#each productLinks as pl (pl.href)}
									<a href={localePath(loc, pl.href)} class="flex items-center gap-3 rounded-lg px-3 py-1.5 font-medium hover:bg-tnb-mist {pl.ai ? 'text-violet-600' : 'text-tnb-ink'}">{@render tile(pl.icon, pl.ai, true)}{pl.label()}</a>
								{/each}
							</div>
						</div>
					{/if}
				</div>
				<div class="relative">
					<button type="button" class="inline-flex items-center gap-1 rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist" aria-expanded={openMenu === 'industries'} aria-haspopup="true" onclick={(e) => { e.stopPropagation(); toggleMenu('industries'); }}>
						{m.mkt_nav_industries()}<ChevronDown class="h-4 w-4 transition {openMenu === 'industries' ? 'rotate-180' : ''}" aria-hidden="true" />
					</button>
					{#if openMenu === 'industries'}
						<div class="absolute left-0 top-full z-50 mt-2 w-[24rem] whitespace-normal rounded-xl border border-tnb-line bg-tnb-paper p-2 shadow-[0_10px_30px_rgba(23,22,28,0.12)]" onclick={(e) => e.stopPropagation()} role="presentation">
							{#each industryList as ind (ind.slug)}
								<a href={localePath(loc, `/industries/${ind.slug}`)} class="flex items-center gap-3 rounded-lg px-3 py-1.5 hover:bg-tnb-mist">
									{@render tile(industryIcon(ind.slug), false, true)}
									<span class="min-w-0">
										<span class="block font-medium leading-tight text-tnb-ink">{loc === 'th' ? ind.name.th : ind.name.en}</span>
										<span class="block text-[13px] leading-snug text-tnb-ink-soft">{loc === 'th' ? ind.line.th : ind.line.en}</span>
									</span>
								</a>
							{/each}
							<div class="mx-1 my-1 h-px bg-tnb-line" aria-hidden="true"></div>
							<a href={localePath(loc, '/industries')} class="flex items-center gap-1 rounded-lg px-3 py-2 font-semibold text-tnb-blue hover:bg-tnb-mist">{m.mkt_nav_all_industries()}<ArrowRight class="h-4 w-4" aria-hidden="true" /></a>
						</div>
					{/if}
				</div>
				<a href={localePath(loc, '/pricing')} class="rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist">{m.mkt_nav_pricing()}</a>
				<a href={localePath(loc, '/customers')} class="rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist">{m.mkt_nav_customers()}</a>
				<div class="relative">
					<button type="button" class="inline-flex items-center gap-1 rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist" aria-expanded={openMenu === 'resources'} aria-haspopup="true" onclick={(e) => { e.stopPropagation(); toggleMenu('resources'); }}>
						{m.mkt_nav_resources()}<ChevronDown class="h-4 w-4 transition {openMenu === 'resources' ? 'rotate-180' : ''}" aria-hidden="true" />
					</button>
					{#if openMenu === 'resources'}
						<div class="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-tnb-line bg-tnb-paper p-2 shadow-[0_10px_30px_rgba(23,22,28,0.12)]" onclick={(e) => e.stopPropagation()} role="presentation">
							{#each resourceLinks as rl (rl.href)}
								<a href={rl.external ? rl.href : localePath(loc, rl.href)} class="flex items-center gap-3 rounded-lg px-3 py-1.5 font-medium text-tnb-ink hover:bg-tnb-mist">{@render tile(rl.icon, false, true)}{rl.label()}{rl.external ? ' ↗' : ''}</a>
							{/each}
							<div class="mx-1 my-1 h-px bg-tnb-line" aria-hidden="true"></div>
							<a href={brochureHref('main', loc)} download class="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-tnb-blue hover:bg-tnb-mist"><FileDown class="h-4 w-4" aria-hidden="true" />{m.mkt_nav_brochure()}</a>
						</div>
					{/if}
				</div>
				{#each props.primaryNav as item (item.id)}
					<a href={item.href} class="rounded-md px-2 py-1.5 xl:px-3 text-tnb-ink hover:bg-tnb-mist">{item.label}</a>
				{/each}
				<div class="ml-auto flex shrink-0 items-center gap-1.5">
					<!-- 1024–1279: a narrower search box so the row fits (it overflowed by ~108px). -->
					<div class="max-xl:[&_input]:w-24 max-xl:[&_input:focus]:w-36">
						<HeaderSearch locale={loc} />
					</div>
					{@render langToggle()}
					<!-- Login is a plain link: app.tonbab.com routes signed-in/out itself. -->
					<a href="https://app.tonbab.com" class="btn-ghost text-[15px]">{m.mkt_login()}</a>
					<a href="https://app.tonbab.com/signup" class="btn-primary px-4 py-2 text-[15px]">{m.mkt_start_free()}</a>
				</div>
			</nav>
			<!-- Mobile: logo + one menu button; everything else lives in the drawer. -->
			<div class="ml-auto flex items-center gap-1 lg:hidden">
				<button
					bind:this={menuButton}
					type="button"
					class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-tnb-ink hover:bg-tnb-mist"
					aria-expanded={mobileOpen}
					aria-controls="mobile-drawer"
					aria-label={m.mkt_menu_open()}
					onclick={openDrawer}
				>
					<Menu class="h-6 w-6" aria-hidden="true" />
				</button>
			</div>
		</div>
	</header>
	{#if mobileOpen}
		<!-- Mobile menu: a full-screen sheet with its own top bar (logo, TH/EN,
		     close). Search, then five top-level items: Product ▾, Industries ▾,
		     Pricing, Customers, Resources ▾ (accordions, collapsed by default).
		     Log in + Start free stay pinned in one compact row at the bottom. -->
		<!-- Tablets (md–lg): the menu is a side sheet over a dimmed page. -->
		<button type="button" tabindex="-1" aria-hidden="true" class="fixed inset-0 z-[60] hidden cursor-default bg-tnb-ink/30 md:block lg:hidden" onclick={() => closeDrawer()}></button>
		<div
			bind:this={drawerEl}
			id="mobile-drawer"
			role="dialog"
			aria-modal="true"
			aria-label={m.mkt_nav_main_menu()}
			tabindex="-1"
			onkeydown={trapFocus}
			class="fixed inset-0 z-[60] flex flex-col bg-tnb-paper pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] md:left-auto md:w-[26rem] md:shadow-[0_0_40px_rgba(23,22,28,0.2)] lg:hidden"
		>
			<div class="shrink-0 border-b border-tnb-hair pt-[env(safe-area-inset-top)]">
				<div class="flex h-16 items-center gap-2 px-4">
					<a href={`/${loc}`} class="flex min-h-11 shrink-0 items-center text-tnb-ink" aria-label={props.siteName} onclick={() => closeDrawer(false)}>
						{#if props.logoMediaId}
							<img src={`/api/media/${props.logoMediaId}`} alt="" class="h-8 w-auto" height="32" />
						{:else}
							<TonbabLogo compact height={30} />
						{/if}
					</a>
					<div class="ml-auto flex items-center gap-2">
						{@render langToggle(true)}
						<button
							bind:this={closeButton}
							type="button"
							class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-tnb-ink hover:bg-tnb-mist"
							aria-label={m.mkt_menu_close()}
							onclick={() => closeDrawer()}
						>
							<X class="h-6 w-6" aria-hidden="true" />
						</button>
					</div>
				</div>
			</div>
			<nav bind:this={drawerScroll} onscroll={updateScrollCue} class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-3" aria-label={m.mkt_nav_main_menu()}>
				<form method="GET" action={localePath(loc, '/search')} role="search" aria-label={m.search_landmark_site()} class="relative mb-1">
					<Search class="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-tnb-ink-soft" aria-hidden="true" />
					<input
						type="search"
						name="q"
						aria-label={m.shop_search_label()}
						placeholder={m.mkt_search_placeholder()}
						autocomplete="off"
						enterkeyhint="search"
						class="h-11 w-full rounded-xl border border-transparent bg-tnb-mist pl-10 pr-3 text-[16px] text-tnb-ink placeholder:text-tnb-ink-soft focus-visible:border-tnb-blue focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnb-blue/20"
					/>
				</form>

				<!-- Every row: icon tile + label (+ one muted line). Top-level and
				     inner rows share one left edge so the tiles form one column. -->
				{#snippet sectionButton(which: Section, label: string, Icon: typeof Sparkles)}
					<button
						type="button"
						class="flex min-h-14 w-full items-center gap-3 px-2 text-left text-[17px] font-semibold text-tnb-ink"
						aria-expanded={mobileSection === which}
						aria-controls={`mnav-${which}`}
						onclick={(e) => toggleSection(which, e.currentTarget)}
					>
						{@render tile(Icon)}
						<span class="min-w-0 flex-1">{label}</span>
						<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition {mobileSection === which ? 'bg-tnb-blue/10 text-tnb-blue' : 'text-tnb-ink-soft'}">
							<ChevronDown class="h-5 w-5 transition-transform {mobileSection === which ? 'rotate-180' : ''}" aria-hidden="true" />
						</span>
					</button>
				{/snippet}
				{#snippet plainLink(href: string, label: string, Icon: typeof Sparkles)}
					<a {href} class="flex min-h-14 items-center gap-3 px-2 text-[17px] font-semibold text-tnb-ink">
						{@render tile(Icon)}
						<span class="min-w-0 flex-1">{label}</span>
						<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center text-tnb-ink-soft"><ChevronRight class="h-5 w-5" aria-hidden="true" /></span>
					</a>
				{/snippet}
				{#snippet subLabel(text: string)}
					<p class="px-2 pb-1 pt-2 text-xs font-semibold tracking-wide text-tnb-ink-soft">{text}</p>
				{/snippet}
				{#snippet row(href: string, Icon: typeof Sparkles, label: string, desc = '', ai = false, external = false)}
					<a {href} class="flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-tnb-mist">
						{@render tile(Icon, ai)}
						<span class="min-w-0">
							<span class="block text-[15px] font-semibold leading-snug {ai ? 'text-violet-600' : 'text-tnb-ink'}">{label}{external ? ' ↗' : ''}</span>
							{#if desc}<span class="block text-[13px] leading-snug text-tnb-ink-soft">{desc}</span>{/if}
						</span>
					</a>
				{/snippet}
				{#snippet seeAll(href: string, label: string, download = false)}
					<a {href} download={download || undefined} class="flex min-h-11 items-center gap-3 rounded-xl px-2 text-[15px] font-semibold text-tnb-blue hover:bg-tnb-mist">
						<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center">
							{#if download}<FileDown class="h-[18px] w-[18px]" aria-hidden="true" />{:else}<ArrowRight class="h-[18px] w-[18px]" aria-hidden="true" />{/if}
						</span>
						{label}
					</a>
				{/snippet}

				<ul class="divide-y divide-tnb-hair">
					<li>
						{@render sectionButton('product', m.mkt_nav_product(), Boxes)}
						{#if mobileSection === 'product'}
							<div id="mnav-product" class="pb-3">
								{@render subLabel(m.mkt_nav_modules())}
								<ul>
									{#each navModules as nm (nm.key)}
										<li>{@render row(localePath(loc, `/modules/${nm.key}`), nm.icon, nm.label(), nm.desc())}</li>
									{/each}
								</ul>
								{@render seeAll(localePath(loc, '/modules'), m.mkt_nav_all_modules())}
								<div class="mt-2 border-t border-tnb-hair pt-1">
									{@render subLabel(m.mkt_nav_more())}
									<ul>
										{#each productLinks as pl (pl.href)}
											<li>{@render row(localePath(loc, pl.href), pl.icon, pl.label(), '', pl.ai)}</li>
										{/each}
									</ul>
								</div>
							</div>
						{/if}
					</li>
					<li>
						{@render sectionButton('industries', m.mkt_nav_industries(), Building2)}
						{#if mobileSection === 'industries'}
							<div id="mnav-industries" class="pb-3">
								<ul>
									{#each industryList as ind (ind.slug)}
										<li>{@render row(localePath(loc, `/industries/${ind.slug}`), industryIcon(ind.slug), loc === 'th' ? ind.name.th : ind.name.en, loc === 'th' ? ind.line.th : ind.line.en)}</li>
									{/each}
								</ul>
								{@render seeAll(localePath(loc, '/industries'), m.mkt_nav_all_industries())}
							</div>
						{/if}
					</li>
					<li>{@render plainLink(localePath(loc, '/pricing'), m.mkt_nav_pricing(), Tag)}</li>
					<li>{@render plainLink(localePath(loc, '/customers'), m.mkt_nav_customers(), HeartHandshake)}</li>
					<li>
						{@render sectionButton('resources', m.mkt_nav_resources(), Library)}
						{#if mobileSection === 'resources'}
							<div id="mnav-resources" class="pb-3">
								<ul>
									{#each resourceLinks as rl (rl.href)}
										<li>{@render row(rl.external ? rl.href : localePath(loc, rl.href), rl.icon, rl.label(), '', false, rl.external)}</li>
									{/each}
								</ul>
								{@render seeAll(brochureHref('main', loc), m.mkt_nav_brochure(), true)}
							</div>
						{/if}
					</li>
					{#each props.primaryNav as item (item.id)}
						<li>{@render plainLink(item.href, item.label, ArrowRight)}</li>
					{/each}
				</ul>
			</nav>
			<div class="grid shrink-0 grid-cols-2 gap-3 border-t border-tnb-hair bg-tnb-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-shadow {moreBelow ? 'shadow-[0_-10px_18px_-12px_rgba(23,22,28,0.3)]' : ''}">
				<a href="https://app.tonbab.com" class="btn-ghost min-h-12 justify-center border border-tnb-line font-semibold text-tnb-ink">{m.mkt_login()}</a>
				<a href="https://app.tonbab.com/signup" class="btn-primary min-h-12 justify-center">{m.mkt_start_free()}</a>
			</div>
		</div>
	{/if}
