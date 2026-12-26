/**
 * Tonbab sitemap source (deployment-owned). The bespoke marketing routes
 * live in code, not the pages table, so without these entries they are
 * invisible to the sitemap. Picked up by $lib/server/deployment-entry and
 * appended to the engine's /sitemap-{locale}.xml (which already lists the
 * home page and /blog).
 *
 * lastmod is the real last edit of the hand-built pages (SITE_UPDATED),
 * not "now": Google ignores lastmod values that change on every fetch.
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
  const paths = [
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
    "/customers",
    "/ai",
    "/connect/claude",
    "/developers",
    "/story",
  ];
  // Help docs (code-owned Markdown) — each carries its own `updated` date.
  const updated = new Map(
    listDocs(locale).map((d) => [`/docs${d.path}`, d.updated]),
  );
  paths.push(...updated.keys());
  // Legal pages (code-owned Markdown, src/content/legal).
  for (const slug of LEGAL_SLUGS) {
    const lp = getLegalPage(locale, slug);
    if (lp) updated.set(`/${slug}`, lp.updated);
  }
  paths.push(...LEGAL_SLUGS.map((s) => `/${s}`));

  return paths.map((p) => ({
    path: `/${locale}${p}`,
    lastmod: updated.get(p) || SITE_UPDATED,
    alternates: Object.fromEntries(
      SUPPORTED_LOCALES.map((l) => [l, `/${l}${p}`]),
    ) as Partial<Record<Locale, string>>,
  }));
});
