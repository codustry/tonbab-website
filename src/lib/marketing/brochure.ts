import type { IndustrySlug } from "./industry-pages-data";

/** Brochure PDFs served from static/brochures, in the visitor's language. */
export const brochureHref = (
  slug: IndustrySlug | "main",
  locale: "th" | "en",
) =>
  slug === "main"
    ? `/brochures/tonbab-brochure-${locale}.pdf`
    : `/brochures/tonbab-${slug}-${locale}.pdf`;
