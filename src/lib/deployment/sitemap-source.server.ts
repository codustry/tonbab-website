/**
 * Tonbab's hand-built marketing routes live in code, not the CMS pages table,
 * so the engine sitemap cannot see them. This registers them with the engine's
 * setSitemapSource seam (Khao Pad v5, theme contract 1.2). The engine already
 * lists the home page and /blog, so they are left out here.
 *
 * lastmod is the real last edit of the hand-built pages (SITE_UPDATED), not
 * "now": Google ignores lastmod values that change on every fetch.
 */
import { setSitemapSource } from "$lib/server/sitemap-source";
import { SUPPORTED_LOCALES } from "$lib/i18n";
import { modulesContent } from "$lib/marketing/modules-data";
import { industries as industryPages } from "$lib/marketing/industry-pages-data";
import { features } from "$lib/marketing/features-data";
import { vendorCompares } from "$lib/marketing/compare-vendors";
import { SITE_UPDATED } from "$lib/seo/site";
import { listDocs } from "$lib/server/docs";
import { LEGAL_SLUGS, getLegalPage } from "$lib/server/legal";
import type { Locale } from "$lib/server/content/types";

setSitemapSource(({ locale }) => {
  const staticPaths = [
    "/what-is-tonbab",
    "/modules",
    "/industries",
    ...industryPages.map((i) => `/industries/${i.slug}`),
    ...modulesContent.map((mc) => `/modules/${mc.key}`),
    "/features",
    ...features.map((f) => `/features/${f.key}`),
    "/pricing",
    "/compare",
    ...vendorCompares.map((v) => `/compare/${v.slug}`),
    "/migration",
    "/website-services",
    "/customers",
    "/ai",
    "/connect/claude",
    "/developers",
    "/story",
    "/whats-new",
  ];
  // Help docs (code-owned Markdown) — each carries its own `updated` date.
  const lastmod = new Map(
    listDocs(locale).map((d) => [`/docs${d.path}`, d.updated]),
  );
  staticPaths.push(...lastmod.keys());
  // Legal pages (code-owned Markdown, src/content/legal).
  for (const slug of LEGAL_SLUGS) {
    const lp = getLegalPage(locale, slug);
    if (lp) lastmod.set(`/${slug}`, lp.updated);
  }
  staticPaths.push(...LEGAL_SLUGS.map((s) => `/${s}`));

  return staticPaths.map((p) => ({
    path: `/${locale}${p}`,
    lastmod: lastmod.get(p) || SITE_UPDATED,
    alternates: Object.fromEntries(
      SUPPORTED_LOCALES.map((l) => [l, `/${l}${p}`]),
    ) as Partial<Record<Locale, string>>,
  }));
});
