<script lang="ts">
	/** Phone bezel around a real 390-px-wide app screenshot. */
	import Shot from './Shot.svelte';
	import type { ShotKey } from '$lib/marketing/screenshots';

	let {
		shot,
		locale,
		eager = false,
		class: cls = ''
	}: { shot: ShotKey; locale: 'th' | 'en'; eager?: boolean; class?: string } = $props();
</script>

<div class="relative rounded-[2.2rem] bg-tnb-ink p-[7px] shadow-[0_30px_60px_-20px_rgba(23,22,28,0.55)] ring-1 ring-black/40 {cls}">
	<div class="relative overflow-hidden rounded-[1.8rem] bg-white">
		<span aria-hidden="true" class="absolute top-1.5 left-1/2 z-10 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-tnb-ink"></span>
		<Shot {shot} {locale} {eager} sizes="(min-width: 1024px) 280px, 60vw" />
	</div>
</div>
