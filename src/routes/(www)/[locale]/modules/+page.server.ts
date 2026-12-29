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
    path: "/modules",
    title: th
      ? "โมดูลของระบบ ERP Tonbab: จัดซื้อ สต็อก POS CRM HR เวิร์กช็อป บัญชี"
      : "Tonbab ERP Modules: Operation, Commerce, CRM, People, Workshop, Docs, Accounting",
    description: th
      ? "Tonbab มี 7 โมดูลหลักในฐานข้อมูลเดียว: Operation (จัดซื้อ คลัง), Commerce (POS ออเดอร์ แชท), CRM, People (HR เงินเดือน), เวิร์กช็อป (ผลิต ซ่อม), Docs และบัญชี ทุกแพ็กเกจได้ครบ พร้อมโมดูลมาตรฐานและการตรวจประเมินสำหรับ Business ขึ้นไป"
      : "Seven core modules, one database: Operation, Commerce (POS, orders, chat), CRM, People (HR, payroll), Workshop (build, repair), Docs and Accounting, all in every plan. Compliance & Audits is added on Business and up.",
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "โมดูล" : "Modules", path: "/modules" },
    ],
  });
  return { locale, seo };
};
