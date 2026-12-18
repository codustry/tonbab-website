<script lang="ts">
	/**
	 * A MacBook-style laptop drawn in CSS around a real 1600×1000 (16:10)
	 * app screenshot: thin black bezel with camera, aluminium edge, hinge
	 * and base with the thumb notch. The screen is exactly 16:10 — the
	 * screenshot fills it with no stretch and no letterbox. Sizes are in
	 * container units so proportions hold from 320 px to 1440 px.
	 */
	import Shot from './Shot.svelte';
	import type { ShotKey } from '$lib/marketing/screenshots';

	let {
		shot,
		locale,
		eager = false,
		sizes = '(min-width: 1024px) 680px, 86vw',
		class: cls = ''
	}: { shot: ShotKey; locale: 'th' | 'en'; eager?: boolean; sizes?: string; class?: string } = $props();
</script>

<div class="laptop {cls}">
	<div class="lid">
		<span aria-hidden="true" class="cam"></span>
		<div class="screen">
			<Shot {shot} {locale} {eager} {sizes} />
		</div>
	</div>
	<div aria-hidden="true" class="base"><span class="notch"></span></div>
</div>

<style>
	.laptop {
		container-type: inline-size;
		position: relative;
	}
	.lid {
		position: relative;
		width: 84%;
		margin: 0 auto;
		padding: 1.9cqw 1.7cqw 2.3cqw;
		border-radius: 2.6cqw 2.6cqw 0.6cqw 0.6cqw;
		background: #0b0b0e;
		box-shadow:
			0 0 0 0.32cqw #c4c7ce,
			0 0 0 0.42cqw #9fa3ab,
			0 4cqw 8cqw -3cqw rgba(29, 63, 168, 0.35);
	}
	.cam {
		position: absolute;
		top: 0.7cqw;
		left: 50%;
		width: 0.6cqw;
		height: 0.6cqw;
		transform: translateX(-50%);
		border-radius: 999px;
		background: radial-gradient(circle at 35% 35%, #3a4766, #0d0f16 70%);
	}
	.screen {
		overflow: hidden;
		aspect-ratio: 16 / 10;
		border-radius: 0.5cqw;
		background: #fff;
	}
	.base {
		position: relative;
		height: 2.3cqw;
		margin-top: 0.42cqw;
		border-radius: 0.3cqw 0.3cqw 50% 50% / 0.3cqw 0.3cqw 100% 100%;
		background: linear-gradient(180deg, #eceef2 0%, #d3d6dc 35%, #b5b9c1 70%, #8d929b 100%);
		box-shadow:
			0 2.2cqw 3cqw -1.4cqw rgba(23, 22, 28, 0.45),
			inset 0 0.12cqw 0 rgba(255, 255, 255, 0.9);
	}
	.notch {
		position: absolute;
		top: 0;
		left: 50%;
		width: 13%;
		height: 0.85cqw;
		transform: translateX(-50%);
		border-radius: 0 0 1cqw 1cqw;
		background: linear-gradient(180deg, #a7abb3, #c9ccd2);
	}
</style>
