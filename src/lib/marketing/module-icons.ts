/**
 * One lucide icon per module, by name, for every marketing page that shows a
 * module: the home module strip, the pricing page ("Included in every plan"
 * detail) and the /features cards. The header, footer and /modules index use
 * the same icons as components (deployment/nav-modules.ts);
 * module-icons.test.ts keeps the two lists in step.
 *
 * Names are lucide-svelte export names. Pages that draw icons from the inline
 * sprite (LIcon) need the name listed in scripts/perf/sprite-icons.json.
 */
import type { SuiteKey } from "./suite-data";

export type ModuleIconKey = SuiteKey | "compliance" | "api";

export const MODULE_ICON_NAME: Record<ModuleIconKey, string> = {
  operation: "Factory",
  people: "Users",
  commerce: "Store",
  crm: "Handshake",
  /** The Workshop module (suite key "service", page /modules/workshop). */
  service: "Wrench",
  docs: "BookOpen",
  accounting: "Calculator",
  compliance: "BadgeCheck",
  platform: "Layers",
  /** API & AI connector (pricing, developers). */
  api: "Plug",
};

/**
 * Plan icons, cheapest first, by stage (never headcount): a business getting
 * started, one with real processes, a growing company that needs control, a
 * group of companies.
 */
export const PLAN_ICON_NAME: Record<
  "starter" | "standard" | "business" | "enterprise",
  string
> = {
  starter: "Sprout",
  standard: "Workflow",
  business: "Building2",
  enterprise: "Landmark",
};
