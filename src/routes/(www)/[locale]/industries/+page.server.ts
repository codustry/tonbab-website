import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import { HOME_CRUMB, marketingSeo } from "$lib/seo/site";

export const load: PageServerLoad = async (event) => {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const th = locale === "th";
  const seo = marketingSeo({
    url: event.url,
    cdnBaseUrl,
    locale,
    path: "/industries",
    title: th
      ? "ระบบ ERP ตามอุตสาหกรรม: โรงงาน ผู้นำเข้า ร้านวัสดุ ผู้รับเหมา ความงามและอาหาร | Tonbab"
      : "ERP by Industry: Factories, Importers, Building Materials, Contractors, Beauty & Food | Tonbab",
    description: th
      ? "Tonbab จัดตามวิธีทำงานจริงของ SME ไทยห้าแบบ ปัญหาที่เจอทุกวันและฟีเจอร์ที่ตอบเรื่องนั้น พร้อมดาวน์โหลดโบรชัวร์ PDF ภาษาไทยและอังกฤษ"
      : "Tonbab set up around how five kinds of Thai SMEs really work: the everyday problems and the features that answer them, with Thai and English PDF brochures.",
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "อุตสาหกรรม" : "Industries", path: "/industries" },
    ],
  });
  return { locale, seo };
};
