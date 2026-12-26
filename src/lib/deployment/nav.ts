/**
 * Tonbab site navigation lists (deployment-owned). One list feeds the
 * desktop dropdown, the mobile panel and the footer, so a new module can't
 * be added to one and forgotten in the others.
 */
import * as m from "$lib/paraglide/messages";

export const navModules: { key: string; label: () => string }[] = [
  { key: "operation", label: m.mkt_mod_operation_short },
  { key: "people", label: m.mkt_mod_people_short },
  { key: "commerce", label: m.mkt_mod_commerce_short },
  { key: "crm", label: m.mkt_mod_crm_short },
  { key: "service", label: m.mkt_mod_service_short },
  { key: "docs", label: m.mkt_mod_docs_short },
  { key: "accounting", label: m.mkt_mod_accounting_short },
];

// Product menu: the seven modules plus the cross-cutting pages.
export const productLinks: {
  href: string;
  label: () => string;
  ai?: boolean;
}[] = [
  { href: "/features", label: m.mkt_nav_features },
  { href: "/ai", label: m.mkt_nav_ai, ai: true },
  { href: "/developers", label: m.mkt_nav_developers },
  { href: "/migration", label: m.mkt_nav_migration },
];

export const resourceLinks: {
  href: string;
  label: () => string;
  external?: boolean;
}[] = [
  { href: "/docs", label: m.mkt_nav_docs },
  { href: "/faq", label: m.mkt_nav_faq },
  { href: "/blog", label: m.nav_blog },
  { href: "/story", label: m.story_nav },
  { href: "/compare", label: m.mkt_nav_compare },
  { href: "/what-is-tonbab", label: m.mkt_nav_what_is },
  {
    href: "https://api.tonbab.com/docs",
    label: m.mkt_footer_api_docs,
    external: true,
  },
];
