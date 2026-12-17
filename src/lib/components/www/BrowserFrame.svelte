<script lang="ts">
	/**
	 * A Safari-style window around a real 16:10 screenshot: traffic lights,
	 * back/forward, a centred address field with the lock, and the window's
	 * own hairline + shadow. The screenshot keeps its exact aspect below the
	 * toolbar (no crop, no stretch).
	 */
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

<div class="window {cls}">
	<div class="bar" aria-hidden="true">
		<span class="lights"><i style="--c:#ff5f57;--r:#e0443e"></i><i style="--c:#febc2e;--r:#dea123"></i><i style="--c:#28c840;--r:#1aab29"></i></span>
		<span class="nav">
			<svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg>
			<svg viewBox="0 0 16 16" class="dim"><path d="m6 3 5 5-5 5" /></svg>
		</span>
		<span class="url">
			<svg viewBox="0 0 16 16" class="lock"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" /></svg>
			<span class="truncate">{url}</span>
		</span>
		<span class="spacer"></span>
	</div>
	<Shot {shot} {locale} {eager} {sizes} />
</div>

<style>
	.window {
		container-type: inline-size;
		overflow: hidden;
		border-radius: 12px;
		background: #fff;
		box-shadow:
			0 0 0 1px rgba(23, 22, 28, 0.1),
			0 1px 1px rgba(23, 22, 28, 0.04),
			0 24px 60px -24px rgba(29, 63, 168, 0.45),
			0 50px 90px -50px rgba(23, 22, 28, 0.4);
	}
	.bar {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 12px;
		height: clamp(28px, 5.2cqw, 44px);
		padding: 0 clamp(10px, 1.6cqw, 16px);
		border-bottom: 1px solid #e4e2dc;
		background: linear-gradient(180deg, #fbfaf8, #f1efea);
	}
	.lights {
		display: inline-flex;
		gap: clamp(5px, 0.8cqw, 8px);
	}
	.lights i {
		display: block;
		width: clamp(8px, 1.3cqw, 12px);
		height: clamp(8px, 1.3cqw, 12px);
		border-radius: 999px;
		background: var(--c);
		box-shadow: inset 0 0 0 0.5px var(--r);
	}
	.nav {
		display: inline-flex;
		gap: 4px;
	}
	.nav svg,
	.lock {
		width: clamp(10px, 1.6cqw, 15px);
		height: clamp(10px, 1.6cqw, 15px);
		fill: none;
		stroke: #6b6a72;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.nav .dim {
		stroke: #c3c1bb;
	}
	.lock {
		flex: none;
		width: clamp(9px, 1.3cqw, 12px);
		fill: #6b6a72;
		stroke-width: 1.4;
	}
	.lock path {
		stroke: #6b6a72;
	}
	.url {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		justify-self: center;
		width: min(100%, 60cqw);
		height: clamp(18px, 3.4cqw, 28px);
		padding: 0 10px;
		border-radius: 7px;
		background: #e8e6e1;
		color: #3f3e45;
		font-size: clamp(9px, 1.45cqw, 13px);
		line-height: 1;
	}
	.spacer {
		width: clamp(20px, 5cqw, 56px);
	}
	@container (max-width: 420px) {
		.nav,
		.spacer {
			display: none;
		}
		.bar {
			grid-template-columns: auto minmax(0, 1fr);
		}
	}
</style>
