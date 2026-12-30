import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import { HOME_CRUMB, faqJsonLd, marketingSeo } from "$lib/seo/site";
import { migrationFaq } from "$lib/marketing/migration-data";

export const load: PageServerLoad = async (event) => {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const th = locale === "th";
  return {
    locale,
    seo: marketingSeo({
      url: event.url,
      cdnBaseUrl,
      locale,
      path: "/migration",
      title: th
        ? "ย้ายข้อมูลจากโปรแกรมบัญชีเดิมมา Tonbab | Tonbab"
        : "Migrate from your current accounting software | Tonbab",
      description: th
        ? "ย้ายข้อมูลจากโปรแกรมบัญชีและ CRM เดิมมา Tonbab ด้วย Excel หรือ API และผู้ช่วย AI: ลูกค้า ผู้ขาย สินค้า ยอดยกมา เอกสารและประวัติย้อนหลัง"
        : "Move your accounting and CRM data to Tonbab with Excel, or the API and an AI assistant: customers, vendors, products, opening balances, documents and history.",
      breadcrumbs: [
        { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
        { name: th ? "ย้ายข้อมูล" : "Migration", path: "/migration" },
      ],
      jsonLd: [
        faqJsonLd(
          migrationFaq.map((f) => ({ q: f.q[locale], a: f.a[locale] })),
        ),
      ],
    }),
  };
};
