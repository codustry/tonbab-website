<script lang="ts">
	/**
	 * Lucide icon drawn from an inline sprite (home-sprite.generated.ts)
	 * instead of one Svelte component and 1-4 path elements per icon. The
	 * page that uses it renders `{@html HOME_SPRITE}` once. Same viewBox,
	 * stroke and 24px default as lucide-svelte; size with a class (h-4 w-4).
	 */
	import { ICON_ID } from './home-sprite.generated';
	let { name, class: className = '', ...rest }: { name: string; class?: string; [key: string]: unknown } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-icon lucide {className}" {...rest}><use href="#lc-{ICON_ID[name]}"/></svg>
