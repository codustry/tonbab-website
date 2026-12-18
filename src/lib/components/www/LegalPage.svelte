<script lang="ts">
	interface Props {
		data: {
			locale: string;
			page: { title: string; updated: string; effective: string; version: string };
			html: string;
			headings: { id: string; text: string; level: 2 | 3 }[];
		};
	}
	let { data }: Props = $props();
	const th = $derived(data.locale === 'th');
	// Outline: numbered H2 sections only (sub-sections would make it too long).
	const outline = $derived(data.headings.filter((h) => h.level === 2));
</script>

<div class="container mx-auto max-w-7xl px-4 py-10 sm:py-14">
	<div class="grid gap-10 xl:grid-cols-[minmax(0,1fr)_15rem]">
		<article class="min-w-0 max-w-3xl">
			<p class="text-sm text-tnb-ink-soft">
				{th ? 'บริษัท โคดัสทรี (ประเทศไทย) จำกัด' : 'Codustry (Thailand) Co., Ltd.'}
			</p>
			<h1 class="mt-2 text-3xl leading-tight font-bold tracking-tight text-balance text-tnb-ink sm:text-4xl">{data.page.title}</h1>
			{#if outline.length > 1}
				<details class="mt-6 rounded-lg border border-tnb-hair bg-tnb-mist px-4 py-3 text-sm xl:hidden">
					<summary class="cursor-pointer font-semibold text-tnb-ink">{th ? 'สารบัญ' : 'Contents'}</summary>
					<ol class="mt-2 space-y-1.5">
						{#each outline as h (h.id)}<li><a href="#{h.id}" class="text-tnb-ink-soft hover:text-tnb-blue hover:underline">{h.text}</a></li>{/each}
					</ol>
				</details>
			{/if}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own reviewed Markdown (src/content/legal) -->
			<div class="doc-prose mt-6">{@html data.html}</div>
			{#if data.page.updated}
				<p class="mt-10 border-t border-tnb-hair pt-6 text-xs text-tnb-ink-soft">
					{th ? 'ปรับปรุงล่าสุด' : 'Last updated'} <time datetime={data.page.updated}>{data.page.effective || data.page.updated}</time>{#if data.page.version} · {th ? 'ฉบับที่' : 'Version'} {data.page.version}{/if}
				</p>
			{/if}
		</article>
		{#if outline.length > 1}
			<aside class="hidden xl:block">
				<nav aria-label={th ? 'สารบัญ' : 'Contents'} class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto text-sm">
					<p class="font-semibold text-tnb-ink">{th ? 'สารบัญ' : 'Contents'}</p>
					<ul class="mt-2 space-y-1.5 border-l border-tnb-hair">
						{#each outline as h (h.id)}<li><a href="#{h.id}" class="-ml-px block border-l border-transparent py-0.5 pl-3 text-tnb-ink-soft hover:border-tnb-blue hover:text-tnb-ink">{h.text}</a></li>{/each}
					</ul>
				</nav>
			</aside>
		{/if}
	</div>
</div>
