import { background } from "$lib/server/background";
import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { SUPPORTED_LOCALES } from "$lib/i18n";
import type { Locale } from "$lib/server/content/types";
import {
  canonicalUrl,
  resolveOrigin,
  websiteJsonLd,
  type PageSeo,
} from "$lib/seo";
import { trackView, trackVisitorSource } from "$lib/server/analytics";
import { CONSENT_COOKIE, parseConsent } from "$lib/consent";
import {
  faqJsonLd,
  marketingSeo,
  organizationJsonLd,
  softwareJsonLd,
} from "$lib/seo/site";
import * as m from "$lib/paraglide/messages";

// The four Q&As rendered on the home page (+page.svelte `faqs`).
const HOME_FAQ = [
  [m.mkt_faq_q1, m.mkt_faq_a1],
  [m.mkt_faq_q6, m.mkt_faq_a6],
  [m.mkt_faq_q2, m.mkt_faq_a2],
  [m.mkt_faq_q4, m.mkt_faq_a4],
] as const;
import "$lib/server/deployment-entry";
import { runHomeLoader } from "$lib/server/home-loader";
import { mergeHomeSeo, splitHomeSeoOverrides } from "$lib/server/home-seo";
import { loadHomeFeatured } from "$lib/server/home-featured";

export const load: PageServerLoad = async ({
  params,
  url,
  request,
  locals,
  cookies,
  platform,
}) => {
  if (!SUPPORTED_LOCALES.includes(params.locale as Locale)) {
    error(404, "Not found");
  }
  const locale = params.locale as Locale;
  const settings = await locals.content.getSettings().catch(() => null);
  const origin = resolveOrigin(url, platform?.env?.PUBLIC_SITE_URL);
  const canonical = canonicalUrl(origin, `/${locale}`);
  const alternates: Partial<Record<Locale, string>> = {};
  for (const l of SUPPORTED_LOCALES) {
    alternates[l] = canonicalUrl(origin, `/${l}`);
  }

  const th = locale === "th";
  const base = marketingSeo({
    url,
    cdnBaseUrl: settings?.cdnBaseUrl,
    locale,
    path: "",
    og: "home",
    title: th
      ? "Tonbab (ต้นแบบ) — โปรแกรม ERP ออนไลน์ภาษาไทยสำหรับ SME ทดลองใช้ฟรี 90 วัน"
      : "Tonbab (ต้นแบบ) — Thai-First Cloud ERP for SMEs, 90-Day Free Trial",
    description: th
      ? "ระบบ ERP ภาษาไทยครบทุกฝ่าย: จัดซื้อ สต็อก การผลิต POS CRM งานบริการ HR เงินเดือน และบัญชีไทย ในฐานข้อมูลเดียว ใช้ได้บนเว็บ มือถือ แท็บเล็ต ทดลองใช้ฟรี 90 วัน แพ็กเกจเริ่ม ฿9,900/ปี"
      : "Thai-first ERP for SMEs: purchasing, inventory, manufacturing, POS, CRM, service, HR, payroll and Thai accounting in one database. 90-day free trial; plans from ฿9,900/yr.",
    jsonLd: [
      organizationJsonLd(),
      websiteJsonLd({
        url: canonical,
        name: "Tonbab (ต้นแบบ)",
        searchUrl: `${origin}/${locale}/search?q={search_term_string}`,
      }),
      softwareJsonLd(locale),
      faqJsonLd(
        HOME_FAQ.map(([q, a]) => ({
          q: q({}, { locale }),
          a: a({}, { locale }),
        })),
      ),
    ],
  });
  const seo: PageSeo = { ...base, canonical, alternates };

  if (platform?.env?.DB) {
    const consent = parseConsent(cookies.get(CONSENT_COOKIE));
    background(
      platform,
      trackView(platform.env.DB, { path: url.pathname, kind: "home" }, consent),
    );
    // Same consent gate; background() keeps the write alive past the
    // response. The referrer is reduced to an origin and the utm_*
    // values to bounded tokens inside trackVisitorSource — nothing
    // here forwards a full referring URL.
    background(
      platform,
      trackVisitorSource(
        platform.env.DB,
        {
          path: url.pathname,
          referrer: request.headers.get("referer"),
          params: url.searchParams,
          selfHost: url.hostname,
        },
        consent,
      ),
    );
  }

  // v3.17 (D6): operator-configurable hero copy per locale. Missing
  // locale falls back to en; null tells the page to use its Paraglide
  // defaults (site_name / site_description).
  const heroTitle = settings?.homepageHeroTitle as
    Partial<Record<Locale, string>> | undefined;
  const heroSubtitle = settings?.homepageHeroSubtitle as
    Partial<Record<Locale, string>> | undefined;

  // Deployment-owned data (setHomeLoader) — namespaced under `deployment`
  // and spread FIRST so it can never overwrite an engine key. Absent when no
  // loader is registered; null when it failed. See $lib/server/home-loader.
  const deployment = await runHomeLoader({
    locale,
    url,
    platform,
    locals,
    cookies,
  });

  // Reserved `seoOverrides` key from the loader result: stripped from
  // `deployment` and merged over the engine seo (title/description/image/
  // jsonLd only — canonical/alternates/locale stay engine-owned).
  // v5.1 SF-07: products, collections and articles below the hero.
  const featured = await loadHomeFeatured({
    env: platform?.env,
    content: locals.content,
    settings,
    locale,
  });

  const { rest, overrides } = splitHomeSeoOverrides(deployment.deployment);
  if ("deployment" in deployment && rest !== undefined) {
    deployment.deployment = rest;
  }

  return {
    ...deployment,
    locale,
    seo: mergeHomeSeo(seo, overrides),
    hero: {
      title: heroTitle?.[locale] ?? heroTitle?.en ?? null,
      subtitle: heroSubtitle?.[locale] ?? heroSubtitle?.en ?? null,
    },
    featured,
  };
};
