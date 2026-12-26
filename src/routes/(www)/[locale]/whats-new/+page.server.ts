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
    path: "/whats-new",
    title: th
      ? "อัปเดตล่าสุดของ Tonbab: ฟีเจอร์ใหม่และการปรับปรุง | Tonbab"
      : "What's new in Tonbab: new features and improvements",
    description: th
      ? "ฟีเจอร์ใหม่ใน Tonbab ล่าสุด: โมดูลมาตรฐานและการตรวจประเมิน ISO 9001 (early access) ตรวจคุณภาพและใบ NCR ประวัติการฝึกอบรม กล่องแชทโฉมใหม่ เครื่องรูดบัตร Beam Bolt+ (เบต้า) และเชื่อมเว็บไซต์ร้านค้า Khao Pad"
      : "The latest in Tonbab: Compliance & Audits for ISO 9001 (early access), quality inspections and NCRs, training records, a redesigned chat inbox, the Beam Bolt+ card terminal (beta) and the Khao Pad web store connector.",
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "อัปเดตล่าสุด" : "What's new", path: "/whats-new" },
    ],
  });
  return { locale, seo };
};
