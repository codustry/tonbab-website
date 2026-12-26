<script lang="ts">
	/**
	 * Decorative browser window with a made-up sample shop (pure CSS, no images, no real brand).
	 * Shown in the hero of /website-services; hidden from assistive tech.
	 */
	let { class: className = '' }: { class?: string } = $props();
	const tiles = [
		{ tone: 'bg-sky-100', dot: 'bg-sky-300' },
		{ tone: 'bg-amber-100', dot: 'bg-amber-300' },
		{ tone: 'bg-emerald-100', dot: 'bg-emerald-300' }
	];
</script>

<div class="relative {className}" aria-hidden="true">
	<div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-tnb-wash via-white to-amber-50"></div>
	<div class="relative overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-tnb-line">
		<div class="flex items-center gap-2 border-b border-tnb-hair bg-tnb-mist px-4 py-2.5">
			<span class="h-2.5 w-2.5 rounded-full bg-red-300"></span><span class="h-2.5 w-2.5 rounded-full bg-amber-300"></span><span class="h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
			<span class="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-[11px] text-tnb-ink-soft ring-1 ring-tnb-hair">yourshop.com</span>
		</div>
		<div class="p-4 sm:p-5">
			<div class="flex items-center justify-between">
				<span class="flex items-center gap-1.5 text-sm font-bold text-tnb-ink"><span class="h-5 w-5 rounded-md bg-tnb-blue"></span>Your Shop</span>
				<span class="flex gap-3 text-[11px] text-tnb-ink-soft"><span>Home</span><span>Shop</span><span>Contact</span></span>
			</div>
			<div class="mt-4 rounded-xl bg-gradient-to-br from-tnb-blue to-tnb-blue-deep p-5 text-white">
				<div class="h-2.5 w-28 rounded-full bg-white/80"></div>
				<div class="mt-2.5 h-2 w-40 max-w-full rounded-full bg-white/50"></div>
				<div class="mt-4 inline-block rounded-md bg-tnb-amber px-3 py-1.5 text-[11px] font-bold text-tnb-ink">Shop now</div>
			</div>
			<div class="mt-4 grid grid-cols-3 gap-3">
				{#each tiles as t, i (i)}
					<div class="rounded-lg ring-1 ring-tnb-hair">
						<div class="flex aspect-[4/3] items-center justify-center rounded-t-lg {t.tone}"><span class="h-6 w-6 rounded-full {t.dot}"></span></div>
						<div class="space-y-1.5 p-2"><div class="h-1.5 w-3/4 rounded-full bg-tnb-hair"></div><div class="h-1.5 w-1/3 rounded-full bg-tnb-blue/40"></div></div>
					</div>
				{/each}
			</div>
		</div>
	</div>
	<div class="absolute -bottom-3 -left-3 hidden rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-emerald-700 shadow-lg ring-1 ring-tnb-line sm:block">SSL &#10003;</div>
	<div class="absolute -top-3 -right-3 hidden rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-tnb-blue shadow-lg ring-1 ring-tnb-line sm:block">PromptPay</div>
</div>
