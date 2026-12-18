/**
 * Legal pages (/[locale]/terms, /[locale]/privacy) — code-owned Markdown in
 * src/content/legal/<th|en>/<slug>.md, bundled at build time like the help
 * docs, so every wording change is reviewed as a PR and ships with a deploy.
 *
 * These routes shadow the old CMS pages with the same slugs (SvelteKit
 * prefers the specific route over the [...slug] catch-all). TH and EN must
 * say the same thing; the Terms say the Thai version prevails.
 */
import { error } from "@sveltejs/kit";
import type { Locale } from "$lib/server/content/types";
import { renderDoc, type Doc } from "$lib/server/docs";
import { marketingContext } from "$lib/server/marketing/page";
import { HOME_CRUMB, marketingSeo } from "$lib/seo/site";

const RAW = import.meta.glob("/src/content/legal/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const LEGAL_SLUGS = ["terms", "privacy"] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export interface LegalPage {
  locale: Locale;
  slug: LegalSlug;
  title: string;
  description: string;
  /** ISO date of the last edit (sitemap lastmod). */
  updated: string;
  /** Human effective date in the page's language. */
  effective: string;
  version: string;
  body: string;
}

function parse(file: string, raw: string): LegalPage | null {
  const m = file.match(/\/src\/content\/legal\/(th|en)\/([a-z-]+)\.md$/);
  if (!m || !(LEGAL_SLUGS as readonly string[]).includes(m[2])) return null;
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta: Record<string, string> = {};
  for (const line of fm?.[1].split("\n") ?? []) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return {
    locale: m[1] as Locale,
    slug: m[2] as LegalSlug,
    title: meta.title ?? m[2],
    description: meta.description ?? "",
    updated: meta.updated ?? "",
    effective: meta.effective ?? "",
    version: meta.version ?? "",
    body: fm ? raw.slice(fm[0].length) : raw,
  };
}

const ALL: LegalPage[] = Object.entries(RAW)
  .map(([f, raw]) => parse(f, raw))
  .filter((p): p is LegalPage => p !== null);

export function getLegalPage(
  locale: Locale,
  slug: LegalSlug,
): LegalPage | undefined {
  return ALL.find((p) => p.locale === locale && p.slug === slug);
}

/** Render with the docs renderer (stable heading ids + outline, scrollable tables). */
export function renderLegalPage(page: LegalPage) {
  const doc: Doc = {
    locale: page.locale,
    section: "legal",
    slug: page.slug,
    path: `/${page.slug}`,
    title: page.title,
    description: page.description,
    order: 0,
    updated: page.updated,
    body: page.body,
  };
  return renderDoc(doc);
}

/** Shared `load` for the /terms and /privacy routes. */
export async function loadLegalPage(
  event: Parameters<typeof marketingContext>[0] & { url: URL },
  slug: LegalSlug,
) {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const page = getLegalPage(locale, slug);
  if (!page) error(404, "Not found");
  const th = locale === "th";
  const { html, headings } = renderLegalPage(page);
  return {
    locale,
    page: {
      slug: page.slug,
      title: page.title,
      updated: page.updated,
      effective: page.effective,
      version: page.version,
    },
    html,
    headings,
    seo: marketingSeo({
      url: event.url,
      cdnBaseUrl,
      locale,
      path: `/${slug}`,
      og: "home",
      title: `${page.title} | Tonbab (ต้นแบบ)`,
      description: page.description,
      breadcrumbs: [
        { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
        { name: page.title, path: `/${slug}` },
      ],
    }),
  };
}
