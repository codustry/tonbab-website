<script lang="ts">
	/** Tonbab marketing footer — registered via setChrome() in $lib/deployment/chrome.ts. */
	import { TonbabLogo } from '$lib/components/brand';
	import * as m from '$lib/paraglide/messages';
	import { localePath, toLocale } from '$lib/i18n';
	import type { SiteFooterProps } from '$lib/components/www/chrome';
	import { navModules } from './nav-modules';

	let props: SiteFooterProps = $props();
	const loc = $derived(toLocale(props.locale));
</script>

	<footer class="border-t border-tnb-hair bg-tnb-paper text-sm">
		<div class="container mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
			<div>
				<p class="text-tnb-ink" aria-label={m.site_name()}><TonbabLogo height={44} /></p>
				<p class="mt-2 max-w-xs leading-relaxed text-tnb-ink-soft">{m.site_description()}</p>
				<div class="mt-5 flex items-center gap-2">
					<a href="https://app.tonbab.com/signup" class="btn-primary px-4 py-2">{m.mkt_start_free()}</a>
					<a href="https://app.tonbab.com" class="btn-ghost">{m.mkt_login()}</a>
				</div>
			</div>
			<nav aria-label={m.mkt_footer_modules()}>
				<p class="text-sm font-medium text-tnb-ink-soft">{m.mkt_footer_modules()}</p>
				<ul class="mt-2 space-y-0.5">
					{#each navModules as nm (nm.key)}
						<li><a href={localePath(loc, `/modules/${nm.key}`)} class="inline-block py-1 text-tnb-ink hover:underline">{nm.label()}</a></li>
					{/each}
					<li><a href={localePath(loc, '/modules')} class="inline-block py-1 font-medium text-tnb-blue hover:underline">{m.mkt_nav_all_modules()}</a></li>
				</ul>
			</nav>
			<nav aria-label={m.mkt_footer_resources()}>
				<p class="text-sm font-medium text-tnb-ink-soft">{m.mkt_footer_resources()}</p>
				<ul class="mt-2 space-y-0.5">
					<li><a href={localePath(loc, '/whats-new')} class="inline-block py-1 text-tnb-ink hover:underline">{loc === 'th' ? 'อัปเดตล่าสุด' : "What's new"}</a></li>
					<li><a href={localePath(loc, '/docs')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_docs()}</a></li>
					<li><a href={localePath(loc, '/faq')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_faq()}</a></li>
					<li><a href={localePath(loc, '/blog')} class="inline-block py-1 text-tnb-ink hover:underline">{m.nav_blog()}</a></li>
					<li><a href={localePath(loc, '/story')} class="inline-block py-1 text-tnb-ink hover:underline">{m.story_nav()}</a></li>
					<li><a href={localePath(loc, '/developers')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_developers()}</a></li>
					<li><a href="https://api.tonbab.com/docs" class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_footer_api_docs()}</a></li>
				</ul>
			</nav>
			<nav aria-label={m.mkt_footer_company()}>
				<p class="text-sm font-medium text-tnb-ink-soft">{m.mkt_footer_company()}</p>
				<ul class="mt-2 space-y-0.5">
					<li><a href={localePath(loc, '/what-is-tonbab')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_what_is()}</a></li>
					<li><a href={localePath(loc, '/industries')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_industries()}</a></li>
					<li><a href={localePath(loc, '/features')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_features()}</a></li>
					<li><a href={localePath(loc, '/ai')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_ai()}</a></li>
					<li><a href={localePath(loc, '/compare')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_compare()}</a></li>
					<li><a href={localePath(loc, '/pricing')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_pricing()}</a></li>
					<li><a href={localePath(loc, '/customers')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_customers()}</a></li>
					<li><a href={localePath(loc, '/migration')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_migration()}</a></li>
					<li><a href={localePath(loc, '/website-services')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_nav_website_services()}</a></li>
					<li><a href={localePath(loc, '/privacy')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_footer_privacy()}</a></li>
					<li><a href={localePath(loc, '/terms')} class="inline-block py-1 text-tnb-ink hover:underline">{m.mkt_footer_terms()}</a></li>
					{#each props.footerNav as item (item.id)}
						<li><a href={item.href} class="inline-block py-1 text-tnb-ink hover:underline">{item.label}</a></li>
					{/each}
				</ul>
			</nav>
		</div>
		<div class="border-t border-tnb-hair">
			<div class="container mx-auto max-w-6xl px-4 py-6 text-tnb-ink-soft">
				<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
					<p>{m.footer_copyright({ year: new Date().getFullYear().toString() })}</p>
					<p>
						<a href="https://www.codustry.com" class="hover:underline">{m.mkt_footer_product_of()}</a>
						<span class="mx-2 text-tnb-line">·</span>{m.mkt_footer_contact()}:
						<a href="mailto:sales@codustry.com" class="hover:underline">sales@codustry.com</a>
						<span class="mx-1">·</span><a href="tel:028734448" class="hover:underline">02-873-4448</a>
					</p>
				</div>
			</div>
		</div>
	</footer>