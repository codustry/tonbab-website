import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { marketingContext } from "$lib/server/marketing/page";
import { industryBySlug } from "$lib/marketing/industry-pages-data";
import { HOME_CRUMB, marketingSeo } from "$lib/seo/site";

export const load: PageServerLoad = async (event) => {
  const { locale, cdnBaseUrl } = await marketingContext(event);
  const ind = industryBySlug(event.params.slug);
  if (!ind) error(404, "Not found");
  const th = locale === "th";
  const seo = marketingSeo({
    url: event.url,
    cdnBaseUrl,
    locale,
    path: `/industries/${ind.slug}`,
    title: `${ind.name[locale]}: ${ind.h1[locale].pre} ${ind.h1[locale].hl} | Tonbab`,
    description: ind.lead[locale],
    breadcrumbs: [
      { name: th ? HOME_CRUMB.th : HOME_CRUMB.en, path: "" },
      { name: th ? "อุตสาหกรรม" : "Industries", path: "/industries" },
      { name: ind.name[locale], path: `/industries/${ind.slug}` },
    ],
  });
  return { locale, seo, slug: ind.slug };
};
