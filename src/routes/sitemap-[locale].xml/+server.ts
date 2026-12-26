import { error } from "@sveltejs/kit";
import { resolveOrigin } from "$lib/seo";
import { ShopService } from "$plugins/shop/service";
import { SUPPORTED_LOCALES } from "$lib/i18n";
import { modulesContent } from "$lib/marketing/modules-data";
import { industries as industryPages } from "$lib/marketing/industry-pages-data";
import { features } from "$lib/marketing/features-data";
import { vendorCompares } from "$lib/marketing/compare-vendors";
import { SITE_UPDATED } from "$lib/seo/site";
import { listDocs } from "$lib/server/docs";
import { LEGAL_SLUGS, getLegalPage } from "$lib/server/legal";
import type { Locale } from "$lib/server/content/types";
import type { RequestHandler } from "./$types";

/**
 * GET /sitemap-en.xml | /sitemap-th.xml
 *
 * Per-locale sitemap. Lists every published article in this locale
 * (respecting scheduled publishing) and the static landing pages.
 * Each <url> entry includes <xhtml:link rel="alternate"> pairs so
 * search engines can pick the right locale per region.
 */
export const GET: RequestHandler = async ({
  params,
  url,
  locals,
  platform,
}) => {
  const locale = params.locale as Locale;
  if (!SUPPORTED_LOCALES.includes(locale)) {
    throw error(404, "Unknown locale");
  }

  const settings = await locals.content.getSettings().catch(() => null);
  const origin = resolveOrigin(url, settings?.cdnBaseUrl);

  // Pull every published article + page visible to the public. Pages
  // are tiny by count; articles capped at 500 (overkill for typical
  // CMS scale, bounded memory if a site ever grows).
  const [articles, pages] = await Promise.all([
    locals.content.listArticles({
      status: "published",
      onlyPublished: true,
      locale,
      page: 1,
      limit: 500,
    }),
    locals.content.listPages({ status: "published", onlyPublished: true }),
  ]);

  // Fork: bespoke marketing routes live in code, not the pages table —
  // without these entries they are invisible to the sitemap. Module pages
  // come from modules-data so a new module is listed automatically.
  // lastmod is the real last edit of the hand-built pages (SITE_UPDATED),
  // not "now": Google ignores lastmod values that change on every fetch.
  const staticPaths = [
    "",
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
    "/blog",
  ];
  // Help docs (code-owned Markdown) — each carries its own `updated` date.
  const docUpdated = new Map(
    listDocs(locale).map((d) => [`/docs${d.path}`, d.updated]),
  );
  staticPaths.push(...docUpdated.keys());
  // Legal pages (code-owned Markdown, src/content/legal) — they shadow the
  // CMS pages with the same slugs, which are skipped below.
  for (const slug of LEGAL_SLUGS) {
    const lp = getLegalPage(locale, slug);
    if (lp) docUpdated.set(`/${slug}`, lp.updated);
  }
  staticPaths.push(...LEGAL_SLUGS.map((s) => `/${s}`));
  const staticUrls = staticPaths.map((p) => ({
    path: `/${locale}${p}`,
    lastmod: docUpdated.get(p) || SITE_UPDATED,
    alternates: SUPPORTED_LOCALES.map((l) => ({
      locale: l,
      path: `/${l}${p}`,
    })),
  }));

  const articleUrls = articles.items.map((a) => ({
    path: `/${locale}/blog/${a.slug}`,
    lastmod: a.updatedAt,
    /** alternates only include locales that actually have content */
    alternates: SUPPORTED_LOCALES.filter((l) => a.localizations[l]).map(
      (l) => ({ locale: l, path: `/${l}/blog/${a.slug}` }),
    ),
  }));

  // Include pages that have a localization in this locale (or fall back
  // to EN). Hreflang siblings only for locales with real content.
  const pageUrls = pages
    .filter((p) => !(LEGAL_SLUGS as readonly string[]).includes(p.slug))
    .filter((p) => p.localizations[locale] || p.localizations.en)
    .map((p) => ({
      path: `/${locale}/${p.slug}`,
      lastmod: p.updatedAt,
      alternates: SUPPORTED_LOCALES.filter((l) => p.localizations[l]).map(
        (l) => ({ locale: l, path: `/${l}/${p.slug}` }),
      ),
    }));

  // Active shop products (#144). For a storefront these are the
  // highest-value URLs the sitemap can carry, and they were absent
  // entirely. Best-effort: a site without the shop tables (or with the
  // plugin disabled) must still get its article sitemap, so a shop
  // query failure degrades to an empty list rather than a 500.
  //
  // Product localizations share one slug (site-wide rule), so every
  // supported locale is a valid alternate — unlike articles, there is
  // no per-locale content check to make.
  let productUrls: Array<{
    path: string;
    lastmod: string;
    alternates: Array<{ locale: Locale; path: string }>;
  }> = [];
  const env = platform?.env;
  if (env?.DB) {
    try {
      const shop = new ShopService(env.DB);
      const products = await shop.listProducts({
        status: "active",
        limit: 500,
      });
      productUrls = products.map((p) => ({
        path: `/${locale}/products/${p.slug}`,
        lastmod: p.updatedAt,
        alternates: SUPPORTED_LOCALES.map((l) => ({
          locale: l,
          path: `/${l}/products/${p.slug}`,
        })),
      }));
    } catch {
      // Shop plugin absent or its tables missing — sitemap still valid.
    }
  }

  const renderEntry = (e: {
    path: string;
    lastmod: string;
    alternates?: Array<{ locale: Locale; path: string }>;
  }): string => {
    const alts = (e.alternates ?? [])
      .map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${a.locale}" href="${origin}${a.path}" />`,
      )
      .join("\n");
    // x-default = Thai, matching <Seo /> and the Thai-first root redirect.
    const thAlt = e.alternates?.find((a) => a.locale === "th");
    const xDefault = thAlt
      ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${thAlt.path}" />`
      : "";
    return `  <url>
    <loc>${origin}${e.path}</loc>
    <lastmod>${e.lastmod}</lastmod>
${alts}${xDefault}
  </url>`;
  };

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...staticUrls, ...pageUrls, ...productUrls, ...articleUrls].map(renderEntry).join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
};
