<script lang="ts">
	/** Desktop browser chrome around a real screenshot. */
	import Shot from './Shot.svelte';
	import { SHOTS, type ShotKey } from '$lib/marketing/screenshots';

	let {
		shot,
		locale,
		eager = false,
		sizes,
		class: cls = ''
	}: { shot: ShotKey; locale: 'th' | 'en'; eager?: boolean; sizes?: string; class?: string } = $props();
	const url = $derived(`app.tonbab.com${SHOTS[shot].path}`);
</script>

<div class="overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-30px_rgba(29,63,168,0.45),0_0_0_1px_rgba(23,22,28,0.08)] {cls}">
	<div class="flex items-center gap-2 border-b border-tnb-line bg-tnb-mist px-3 py-2" aria-hidden="true">
		<span class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span><span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span><span class="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span></span>
		<span class="ml-2 min-w-0 flex-1 truncate rounded-md bg-white px-3 py-0.5 text-center text-[11px] text-tnb-ink-soft ring-1 ring-tnb-line">{url}</span>
	</div>
	<Shot {shot} {locale} {eager} {sizes} />
</div>
