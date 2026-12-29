import * as m from "$lib/paraglide/messages";
import {
  Factory,
  Users,
  Store,
  Handshake,
  Wrench,
  BookOpen,
  Calculator,
  BadgeCheck,
} from "lucide-svelte";
import { SUITE_THEME } from "$lib/marketing/suite-data";

// One list feeds the desktop dropdown, the mobile menu, the footer and the
// /modules index, so a module can't be added to one and forgotten in the
// others, and every place shows the same name, icon and one-line summary.
//
// Naming rule (owner, 2026-12-29): each module has ONE name per language,
// the name its own module page uses (the part of `name` in modules-data.ts
// before the dash or colon). A brand word stays only where it IS the
// module's name (Operation, People, Commerce + POS, CRM, Docs); never an
// "English — Thai" combo. What the module does goes in `desc`, not the name.
// nav-modules.node.test.ts keeps the two lists in step.
export type NavModule = {
  key: string;
  label: () => string;
  desc: () => string;
  icon: typeof Factory;
  /** Soft icon chip colours, same as the /modules cards and the app. */
  chip: string;
};

export const navModules: NavModule[] = [
  {
    key: "operation",
    label: m.mkt_mod_operation_short,
    desc: m.mkt_mod_operation_nav_desc,
    icon: Factory,
    chip: SUITE_THEME.operation.chip,
  },
  {
    key: "people",
    label: m.mkt_mod_people_short,
    desc: m.mkt_mod_people_nav_desc,
    icon: Users,
    chip: SUITE_THEME.people.chip,
  },
  {
    key: "commerce",
    label: m.mkt_mod_commerce_short,
    desc: m.mkt_mod_commerce_nav_desc,
    icon: Store,
    chip: SUITE_THEME.commerce.chip,
  },
  {
    key: "crm",
    label: m.mkt_mod_crm_short,
    desc: m.mkt_mod_crm_nav_desc,
    icon: Handshake,
    chip: SUITE_THEME.crm.chip,
  },
  {
    key: "workshop",
    label: m.mkt_mod_service_short,
    desc: m.mkt_mod_workshop_nav_desc,
    icon: Wrench,
    chip: SUITE_THEME.service.chip,
  },
  {
    key: "docs",
    label: m.mkt_mod_docs_short,
    desc: m.mkt_mod_docs_nav_desc,
    icon: BookOpen,
    chip: SUITE_THEME.docs.chip,
  },
  {
    key: "accounting",
    label: m.mkt_mod_accounting_short,
    desc: m.mkt_mod_accounting_nav_desc,
    icon: Calculator,
    chip: SUITE_THEME.accounting.chip,
  },
  {
    // Compliance is emerald, like the app.
    key: "compliance",
    label: m.mkt_mod_compliance_short,
    desc: m.mkt_mod_compliance_nav_desc,
    icon: BadgeCheck,
    chip: "bg-emerald-50 text-emerald-700",
  },
];
