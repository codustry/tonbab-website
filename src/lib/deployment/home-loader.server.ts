/**
 * Tonbab home loader (deployment-owned). The engine owns the home route
 * and its load; this registers the Tonbab-specific SEO for it through the
 * reserved `seoOverrides` key (see $lib/server/home-seo): the marketing
 * title and description, the brand OG card, and the Organization,
 * SoftwareApplication and FAQ JSON-LD (appended after the engine's
 * WebSite entry). Picked up by $lib/server/deployment-entry.
 */
import { setHomeLoader } from "$lib/server/home-loader";
import {
  faqJsonLd,
  marketingSeo,
  organizationJsonLd,
  softwareJsonLd,
} from "$lib/seo/site";
import * as m from "$lib/paraglide/messages";
import { toLocale } from "$lib/i18n";

// The four Q&As rendered on the home page (TonbabHome.svelte `faqs`).
const HOME_FAQ = [
  [m.mkt_faq_q1, m.mkt_faq_a1],
  [m.mkt_faq_q6, m.mkt_faq_a6],
  [m.mkt_faq_q2, m.mkt_faq_a2],
  [m.mkt_faq_q4, m.mkt_faq_a4],
] as const;

setHomeLoader(async ({ locale: rawLocale, url, platform }) => {
  const locale = toLocale(rawLocale);
  const th = locale === "th";
  const seo = marketingSeo({
    url,
    cdnBaseUrl: platform?.env?.PUBLIC_SITE_URL,
    locale,
    path: "",
    og: "home",
    title: th
      ? "Tonbab (ต้นแบบ) — โปรแกรม ERP ออนไลน์ภาษาไทยสำหรับ SME ทดลองใช้ฟรี 90 วัน"
      : "Tonbab (ต้นแบบ) — Thai-First Cloud ERP for SMEs, 90-Day Free Trial",
    description: th
      ? "ระบบ ERP ภาษาไทยครบทุกฝ่าย: จัดซื้อ สต็อก การผลิต POS CRM งานบริการ HR เงินเดือน และบัญชีไทย ในฐานข้อมูลเดียว ใช้ได้บนเว็บ มือถือ แท็บเล็ต ทดลองใช้ฟรี 90 วัน แพ็กเกจเริ่ม ฿9,900/ปี"
      : "Thai-first ERP for SMEs: purchasing, inventory, manufacturing, POS, CRM, service, HR, payroll and Thai accounting in one database. 90-day free trial; plans from ฿9,900/yr.",
  });
  return {
    seoOverrides: {
      title: seo.title,
      description: seo.description,
      image: seo.image,
      jsonLd: [
        organizationJsonLd(),
        softwareJsonLd(locale),
        faqJsonLd(
          HOME_FAQ.map(([q, a]) => ({
            q: q({}, { locale }),
            a: a({}, { locale }),
          })),
        ),
      ],
    },
  };
});
