import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import {
  HOME_CRUMB,
  faqJsonLd,
  marketingSeo,
  softwareJsonLd,
} from "$lib/seo/site";
import * as m from "$lib/paraglide/messages";
import { fetchWebsiteOffer } from "$lib/marketing/website-services-data";

// Same eleven Q&As the page renders (pricing/+page.svelte `faqs`).
const FAQ = [
  [m.pr_q1, m.pr_a1],
  [m.pr_q2, m.pr_a2],
  [m.pr_q3, m.pr_a3],
  [m.pr_q4, m.pr_a4],
  [m.pr_q5, m.pr_a5],
  [m.pr_q6, m.pr_a6],
  [m.pr_q7, m.pr_a7],
  [m.pr_q8, m.pr_a8],
  [m.pr_q9, m.pr_a9],
  [m.pr_q10, m.pr_a10],
  [m.pr_q11, m.pr_a11],
] as const;

export const load: PageServerLoad = async (event) => {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const th = locale === "th";
  const seo = marketingSeo({
    url: event.url,
    cdnBaseUrl,
    locale,
    path: "/pricing",
    title: th
      ? "ราคา Tonbab: ทดลองใช้ฟรี 90 วัน แพ็กเกจเริ่ม ฿9,900/ปี รวมโมดูลบัญชี"
      : "Tonbab Pricing: 90-Day Free Trial, Plans from ฿9,900/yr, Accounting Included",
    description: th
      ? "ราคาระบบ ERP Tonbab ต่อบริษัท ก่อน VAT: Starter ฿9,900, Standard ฿19,900, Business ฿49,900 และ Enterprise เริ่ม ฿120,000 ต่อปี ชำระรายปี ทดลอง Business ฟรี 90 วัน"
      : "Tonbab ERP pricing per company, before VAT: Starter ฿9,900, Standard ฿19,900, Business ฿49,900 and Enterprise from ฿120,000 per year, billed yearly. 90-day free Business trial.",
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "ราคา" : "Pricing", path: "/pricing" },
    ],
    jsonLd: [
      softwareJsonLd(locale),
      faqJsonLd(
        FAQ.map(([q, a]) => ({ q: q({}, { locale }), a: a({}, { locale }) })),
      ),
    ],
  });
  // Live website-services prices from the app (build-time defaults if unreachable).
  const websiteOffer = await fetchWebsiteOffer(event.fetch);
  return { locale, seo, websiteOffer };
};
