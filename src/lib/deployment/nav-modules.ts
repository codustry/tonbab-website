import * as m from "$lib/paraglide/messages";

// One list feeds the desktop dropdown, the mobile panel and the footer,
// so a new module can't be added to one and forgotten in the others.
export const navModules: { key: string; label: () => string }[] = [
  { key: "operation", label: m.mkt_mod_operation_short },
  { key: "people", label: m.mkt_mod_people_short },
  { key: "commerce", label: m.mkt_mod_commerce_short },
  { key: "crm", label: m.mkt_mod_crm_short },
  { key: "workshop", label: m.mkt_mod_service_short },
  { key: "docs", label: m.mkt_mod_docs_short },
  { key: "accounting", label: m.mkt_mod_accounting_short },
  { key: "compliance", label: m.mkt_mod_compliance_short },
];
