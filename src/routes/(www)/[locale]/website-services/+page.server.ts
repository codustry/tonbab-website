import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import { HOME_CRUMB, faqJsonLd, marketingSeo } from "$lib/seo/site";
import {
  fetchWebsiteOffer,
  websiteServicesFaq,
} from "$lib/marketing/website-services-data";

export const load: PageServerLoad = async (event) => {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const th = locale === "th";
  // Live prices from the Tonbab app (one place to edit them); build-time defaults if it is unreachable.
  const offer = await fetchWebsiteOffer(event.fetch);
  return {
    locale,
    offer,
    seo: marketingSeo({
      url: event.url,
      cdnBaseUrl,
      locale,
      path: "/website-services",
      title: th
        ? `${offer.name.th}: เว็บไซต์ และร้านค้าออนไลน์ ฟรีโดเมนและโฮสติ้งปีแรก`
        : `${offer.name.en}: websites and online stores, free domain and hosting for year 1`,
      description: th
        ? `Codustry ผู้พัฒนา Tonbab รับทำเว็บไซต์และร้านค้าออนไลน์บน Khao Pad ฟรีโดเมนและโฮสติ้งปีแรก ขอใบเสนอราคาได้ฟรี${offer.enabled ? " ไม่มีการเรียกเก็บเงินตอนส่งแบบฟอร์ม" : "ทางอีเมล"}`
        : `Codustry, the company behind Tonbab, builds websites and online stores on Khao Pad with a free domain and hosting for the first year. ${offer.enabled ? "Ask for a free quote; nothing is charged when you send the form." : "Ask for a free quote by email."}`,
      breadcrumbs: [
        { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
        {
          name: th ? "บริการทำเว็บไซต์" : "Website services",
          path: "/website-services",
        },
      ],
      jsonLd: [
        faqJsonLd(
          websiteServicesFaq.map((f) => ({ q: f.q[locale], a: f.a[locale] })),
        ),
      ],
    }),
  };
};
