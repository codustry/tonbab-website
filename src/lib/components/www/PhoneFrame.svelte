<script lang="ts">
	/**
	 * A modern iPhone drawn in CSS around a real 390×844 app screenshot:
	 * titanium band, black bezel, Dynamic Island, status bar, side buttons
	 * and home indicator. Every size is in container units (cqw) so the
	 * phone keeps true proportions at any width. The screen is exactly
	 * 390:844 — the status bar sits on top of it like on a real phone and
	 * the screenshot fills the rest (object-cover from the top, no stretch,
	 * no letterbox).
	 */
	import Shot from './Shot.svelte';
	import type { ShotKey } from '$lib/marketing/screenshots';

	let {
		shot,
		locale,
		eager = false,
		sizes = '(min-width: 1024px) 300px, 60vw',
		class: cls = ''
	}: { shot: ShotKey; locale: 'th' | 'en'; eager?: boolean; sizes?: string; class?: string } = $props();
</script>

<div class="iphone relative {cls}">
	<!-- side buttons: action + volume (left), power (right) -->
	<span aria-hidden="true" class="btn left-side" style="top:19%;height:5.5%"></span>
	<span aria-hidden="true" class="btn left-side" style="top:27%;height:10%"></span>
	<span aria-hidden="true" class="btn left-side" style="top:39%;height:10%"></span>
	<span aria-hidden="true" class="btn right-side" style="top:30%;height:15%"></span>
	<div class="band">
		<div class="bezel">
			<div class="screen">
				<div class="status" aria-hidden="true">
					<span class="time">9:41</span>
					<span class="island"></span>
					<span class="icons">
						<svg viewBox="0 0 18 12" class="sig"><rect x="0" y="8" width="3" height="4" rx="0.8" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.8" /><rect x="10" y="3" width="3" height="9" rx="0.8" /><rect x="15" y="0" width="3" height="12" rx="0.8" /></svg>
						<svg viewBox="0 0 16 12" class="wifi"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0Z" /><path d="M3.5 7.1a6.4 6.4 0 0 1 9 0l-1.4 1.4a4.4 4.4 0 0 0-6.2 0Z" /><path d="M1.3 4.9a9.5 9.5 0 0 1 13.4 0l-1.4 1.4a7.5 7.5 0 0 0-10.6 0Z" /></svg>
						<svg viewBox="0 0 27 13" class="batt"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" stroke-opacity="0.4" /><rect x="2.2" y="2.2" width="19.6" height="8.6" rx="2.2" /><path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill-opacity="0.45" /></svg>
					</span>
				</div>
				<div class="view">
					<Shot {shot} {locale} {eager} {sizes} fill />
				</div>
				<span aria-hidden="true" class="home"></span>
			</div>
		</div>
	</div>
</div>

<style>
	.iphone {
		container-type: inline-size;
	}
	.band {
		/* titanium edge */
		border-radius: 16.4cqw;
		padding: 1.15cqw;
		background: linear-gradient(140deg, #6b6e76 0%, #2b2c31 22%, #1b1c20 50%, #3a3c43 78%, #7a7d85 100%);
		box-shadow:
			inset 0 0 0 0.3cqw rgba(255, 255, 255, 0.22),
			0 3cqw 6cqw -1cqw rgba(23, 22, 28, 0.45),
			0 10cqw 20cqw -6cqw rgba(29, 63, 168, 0.35);
	}
	.bezel {
		border-radius: 15.2cqw;
		padding: 2.5cqw;
		background: #050507;
		box-shadow: inset 0 0 0 0.25cqw #1c1d22;
	}
	.screen {
		position: relative;
		display: flex;
		flex-direction: column;
		aspect-ratio: 390 / 844;
		overflow: hidden;
		border-radius: 12.7cqw;
		background: #fff;
		/* Safari: keep the rounded clip on the composited image */
		isolation: isolate;
	}
	.status {
		position: relative;
		display: flex;
		flex: none;
		align-items: center;
		justify-content: space-between;
		height: 12.8cqw;
		padding: 1.4cqw 6.6cqw 0 9.4cqw;
		color: #17161c;
		font:
			600 3.9cqw/1 -apple-system,
			'SF Pro Text',
			system-ui,
			sans-serif;
		letter-spacing: -0.01em;
	}
	.island {
		position: absolute;
		top: 2.5cqw;
		left: 50%;
		width: 29.4cqw;
		height: 8.6cqw;
		transform: translateX(-50%);
		border-radius: 999px;
		background: #000;
	}
	.icons {
		display: inline-flex;
		align-items: center;
		gap: 1.3cqw;
	}
	.icons svg {
		fill: currentColor;
	}
	.sig {
		width: 4.4cqw;
	}
	.wifi {
		width: 4cqw;
	}
	.batt {
		width: 6.4cqw;
	}
	.view {
		position: relative;
		flex: 1 1 auto;
		min-height: 0;
	}
	.home {
		position: absolute;
		bottom: 1.9cqw;
		left: 50%;
		width: 33cqw;
		height: 1.25cqw;
		transform: translateX(-50%);
		border-radius: 999px;
		background: rgba(23, 22, 28, 0.85);
	}
	.btn {
		position: absolute;
		width: 0.9cqw;
		border-radius: 0.6cqw;
		background: linear-gradient(90deg, #2a2b30, #64666d);
	}
	.left-side {
		left: -0.6cqw;
	}
	.right-side {
		right: -0.6cqw;
		background: linear-gradient(270deg, #2a2b30, #64666d);
	}
</style>
