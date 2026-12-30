<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { tick } from 'svelte';
	import * as m from '$lib/paraglide/messages';
	import { needsPrompt, type ConsentRecord } from '$lib/consent';

	/**
	 * Consent banner and "manage" sheet (PDPA consent v2).
	 *
	 * - The banner offers Reject all and Accept all with EQUAL weight (same
	 *   size, same style, side by side) plus a way into per-purpose choices.
	 *   Nothing is pre-ticked.
	 * - It shows when the visitor has not decided, or decided under an older
	 *   policy version (`needsPrompt`); their previous choices stay in effect
	 *   until they answer.
	 * - The sheet holds the same choices per purpose. It also opens from any
	 *   `[data-consent-manage]` element (the footer's "Privacy settings"
	 *   link, the account page) so a decision can be changed or withdrawn as
	 *   easily as it was given. The layout owns `manageOpen`.
	 * - Every save goes to /api/consent, which logs it server-side.
	 */
	type Source = 'banner' | 'footer' | 'account';

	let {
		consent,
		policyVersion,
		privacyHref,
		manageOpen = $bindable(false),
		manageSource = 'footer',
		onchange,
	}: {
		consent: ConsentRecord;
		/** Operator's current policy version (site setting). */
		policyVersion?: string;
		privacyHref?: string;
		/** Sheet visibility; bound by the layout. */
		manageOpen?: boolean;
		/** Where the sheet was opened from, for the consent log. */
		manageSource?: Source;
		/** Called with the saved record, so the layout can update its state. */
		onchange?: (next: ConsentRecord) => void;
	} = $props();

	let saving = $state(false);
	let failed = $state(false);
	let acceptAnalytics = $state(false);
	let acceptMarketing = $state(false);
	let acceptPersonalisation = $state(false);
	let sheetEl = $state<HTMLElement | null>(null);
	let openedFromBanner = $state(false);

	// FORK (tonbab.com): tell the page how tall the open banner is, so the
	// Tonbab chat bubble (third-party widget, fixed bottom-right) can sit above
	// it instead of covering "Accept all". The matching CSS is at the end of
	// app.css (`html[data-consent-open] .tbwc-*`).
	let bannerHeight = $state(0);
	$effect(() => {
		const root = document.documentElement;
		if (prompt && !manageOpen && bannerHeight > 0) {
			root.style.setProperty('--consent-banner-h', `${bannerHeight}px`);
			root.setAttribute('data-consent-open', '');
		} else {
			root.style.removeProperty('--consent-banner-h');
			root.removeAttribute('data-consent-open');
		}
		return () => {
			root.style.removeProperty('--consent-banner-h');
			root.removeAttribute('data-consent-open');
		};
	});

	const prompt = $derived(needsPrompt(consent, policyVersion ?? ''));
	const reprompt = $derived(prompt && !!consent.ts);

	// Re-sync the toggles with the saved record whenever the sheet opens.
	$effect(() => {
		if (manageOpen) {
			acceptAnalytics = consent.analytics;
			acceptMarketing = consent.marketing;
			acceptPersonalisation = consent.personalisation;
			failed = false;
			void tick().then(() => sheetEl?.focus());
		}
	});

	function openSheet() {
		openedFromBanner = true;
		manageOpen = true;
	}

	function closeSheet() {
		manageOpen = false;
		openedFromBanner = false;
	}

	async function save(verdict: 'all' | 'none' | 'custom') {
		saving = true;
		failed = false;
		try {
			const pick =
				verdict === 'all'
					? { a: true, mk: true, p: true }
					: verdict === 'none'
						? { a: false, mk: false, p: false }
						: { a: acceptAnalytics, mk: acceptMarketing, p: acceptPersonalisation };
			const body = new FormData();
			if (pick.a) body.append('analytics', '1');
			if (pick.mk) body.append('marketing', '1');
			if (pick.p) body.append('personalisation', '1');
			body.append('source', manageOpen && !openedFromBanner ? manageSource : 'banner');
			// Lets the server attribute this first visit (it was rendered
			// before consent existed). Ignored unless analytics is granted.
			body.append('landing', location.pathname + location.search);
			body.append('referrer', document.referrer);
			const res = await fetch('/api/consent', { method: 'POST', body });
			const saved = res.ok
				? ((await res.json().catch(() => null)) as { consent?: ConsentRecord } | null)
				: null;
			if (!saved?.consent) {
				failed = true;
				return;
			}
			onchange?.(saved.consent);
			closeSheet();
			await invalidateAll();
		} catch {
			failed = true;
		} finally {
			saving = false;
		}
	}

	function onKeydown(e: KeyboardEvent) {
		if (manageOpen && e.key === 'Escape') closeSheet();
	}

	// Equal weight: Accept all and Reject all share one class string.
	const choiceBtn =
		'min-h-11 flex-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50 md:min-h-10 md:flex-none';
	// FORK (tonbab.com): the secondary "Customize" action is 36px tall on phones
	// (WCAG 2.2 target minimum is 24px) and the copy is text-xs, so the banner
	// takes less of a phone screen. Accept / Reject keep the
	// engine's equal weight and 44px height. `lg:pr-24` on the bar keeps the
	// Tonbab chat bubble (fixed, bottom-right) from covering "Customize".
	const quietBtn =
		'min-h-9 sm:min-h-11 rounded-md border border-border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50';

	const purposes = [
		{ id: 'analytics', label: m.cookie_cat_analytics, help: m.cookie_cat_analytics_help },
		{ id: 'marketing', label: m.cookie_cat_marketing, help: m.cookie_cat_marketing_help },
		{
			id: 'personalisation',
			label: m.cookie_cat_personalisation,
			help: m.cookie_cat_personalisation_help,
		},
	] as const;
</script>

<svelte:window onkeydown={onKeydown} />

{#if prompt && !manageOpen}
	<!--
		FORK (tonbab.com): compact banner. Phones: a small floating card at the
		bottom (inset, rounded). md+: one thin bar — short copy on one line,
		then the links and the two equal choices. The long explanation lives in
		the "Manage choices" sheet and the privacy policy. Reject all and
		Accept all keep one shared class (equal weight, PDPA).
	-->
	<div
		class="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-border bg-background/95 shadow-lg backdrop-blur-sm md:inset-x-0 md:bottom-0 md:rounded-none md:border-x-0 md:border-b-0"
		role="region"
		aria-live="polite"
		aria-label={m.cookie_banner_title()}
		data-consent-banner
		bind:offsetHeight={bannerHeight}
	>
		<div
			class="container mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 md:flex-row md:items-center md:gap-4 md:py-2.5 lg:pr-24"
		>
			<div class="min-w-0 flex-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
				<p>
					<span class="sr-only">{m.cookie_banner_title()}. </span>
					{reprompt ? m.cookie_reprompt_body() : m.cookie_banner_short()}
				</p>
				<p class="mt-1 flex flex-wrap gap-x-4 gap-y-1">
					{#if privacyHref}
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- privacy href is operator-supplied; not a build-time route -->
						<a href={privacyHref} class="underline underline-offset-2 hover:text-foreground"
							>{m.cookie_banner_learn_more()}</a
						>
					{/if}
					<button
						type="button"
						onclick={openSheet}
						class="font-medium text-foreground underline underline-offset-2 hover:opacity-80"
					>
						{m.cookie_customize()}
					</button>
				</p>
				{#if failed}
					<p class="mt-1 text-destructive" role="alert">{m.cookie_save_failed()}</p>
				{/if}
			</div>
			<div class="flex shrink-0 gap-2">
				<button type="button" disabled={saving} onclick={() => save('none')} class={choiceBtn}>
					{m.cookie_reject()}
				</button>
				<button type="button" disabled={saving} onclick={() => save('all')} class={choiceBtn}>
					{m.cookie_accept_all()}
				</button>
			</div>
		</div>
	</div>
{/if}

{#if manageOpen}
	<div class="fixed inset-0 z-[55] flex items-end justify-center sm:items-center">
		<button
			type="button"
			class="absolute inset-0 bg-black/40"
			aria-label={m.cookie_close()}
			tabindex="-1"
			onclick={closeSheet}
		></button>
		<div
			bind:this={sheetEl}
			class="relative max-h-[90vh] w-full overflow-y-auto rounded-t-xl border border-border bg-background p-5 shadow-xl focus:outline-none sm:max-w-lg sm:rounded-xl"
			role="dialog"
			aria-modal="true"
			aria-labelledby="consent-sheet-title"
			tabindex="-1"
			data-consent-sheet
		>
			<div class="mb-3 flex items-start justify-between gap-4">
				<h2 id="consent-sheet-title" class="text-base font-semibold">
					{m.cookie_manage_title()}
				</h2>
				<button
					type="button"
					onclick={closeSheet}
					class="min-h-11 rounded-md px-3 text-sm hover:bg-muted"
				>
					{m.cookie_close()}
				</button>
			</div>
			<p class="mb-4 text-sm text-muted-foreground">
				{m.cookie_manage_intro()}
				{#if privacyHref}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- privacy href is operator-supplied; not a build-time route -->
					<a href={privacyHref} class="underline hover:text-foreground"
						>{m.cookie_banner_learn_more()}</a
					>
				{/if}
			</p>

			<ul class="space-y-3">
				<li class="flex items-start justify-between gap-4 rounded-md border border-border p-3">
					<div class="text-sm">
						<p class="font-medium">{m.cookie_cat_functional()}</p>
						<p class="text-muted-foreground">{m.cookie_cat_functional_help()}</p>
					</div>
					<span class="shrink-0 text-sm text-muted-foreground">{m.cookie_always_on()}</span>
				</li>
				{#each purposes as purpose (purpose.id)}
					<li class="rounded-md border border-border p-3">
						<label class="flex cursor-pointer items-start justify-between gap-4">
							<span class="text-sm">
								<span class="block font-medium">{purpose.label()}</span>
								<span class="block text-muted-foreground">{purpose.help()}</span>
							</span>
							{#if purpose.id === 'analytics'}
								<input
									type="checkbox"
									role="switch"
									name="analytics"
									bind:checked={acceptAnalytics}
									class="mt-1 h-5 w-5 shrink-0 accent-primary"
								/>
							{:else if purpose.id === 'marketing'}
								<input
									type="checkbox"
									role="switch"
									name="marketing"
									bind:checked={acceptMarketing}
									class="mt-1 h-5 w-5 shrink-0 accent-primary"
								/>
							{:else}
								<input
									type="checkbox"
									role="switch"
									name="personalisation"
									bind:checked={acceptPersonalisation}
									class="mt-1 h-5 w-5 shrink-0 accent-primary"
								/>
							{/if}
						</label>
					</li>
				{/each}
			</ul>

			{#if failed}
				<p class="mt-3 text-sm text-destructive" role="alert">{m.cookie_save_failed()}</p>
			{/if}

			<div class="mt-5 flex flex-col gap-2 sm:flex-row">
				<button type="button" disabled={saving} onclick={() => save('none')} class={choiceBtn}>
					{m.cookie_reject()}
				</button>
				<button type="button" disabled={saving} onclick={() => save('all')} class={choiceBtn}>
					{m.cookie_accept_all()}
				</button>
				<button
					type="button"
					disabled={saving}
					onclick={() => save('custom')}
					class="{quietBtn} sm:flex-1"
				>
					{m.cookie_save_choices()}
				</button>
			</div>
		</div>
	</div>
{/if}
