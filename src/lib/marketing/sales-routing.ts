/**
 * "Which plan fits?" form on /pricing (owner D-C, codustry/tonbab #2550):
 * only Business and Enterprise leads get a sales rep. A lead goes to "talk to
 * sales" when the plan interest is Business or Enterprise, the company has more
 * than 30 employees, or it needs one of the control features below (or custom
 * work). Everyone else gets the self-service path (sign up and buy online),
 * with the same phone, chat and LINE support.
 *
 * The site has no lead endpoint for plan enquiries yet, so the sales path opens
 * an email to sales@codustry.com with every answer in the body (the existing
 * "talk to sales" channel). Follow-up: a public plan-lead endpoint in the app
 * (like /api/public/website-offer/lead) so these land in the Codustry CRM.
 */
export const EMPLOYEE_BANDS = ["1-10", "11-30", "31-200", "200+"] as const;
export const PLACES = ["1", "2-3", "4+", "companies"] as const;
export const PLAN_INTERESTS = [
  "starter",
  "standard",
  "business",
  "enterprise",
  "unsure",
] as const;
export const NEEDS = [
  "iso",
  "export",
  "boi",
  "sso",
  "multi_company",
  "branches",
  "customization",
] as const;
export const TIMING = ["now", "3m", "6m", "looking"] as const;

export type EmployeeBand = (typeof EMPLOYEE_BANDS)[number];
export type Places = (typeof PLACES)[number];
export type PlanInterest = (typeof PLAN_INTERESTS)[number];
export type Need = (typeof NEEDS)[number];
export type Timing = (typeof TIMING)[number];

export type LeadAnswers = {
  employees: EmployeeBand | "";
  places: Places | "";
  plan: PlanInterest | "";
  needs: Need[];
  timing: Timing | "";
};

export type Route = "sales" | "self";

/** Sales when Business/Enterprise, more than 30 employees, several companies, or a control need. */
export function routeLead(a: LeadAnswers): Route {
  if (a.plan === "business" || a.plan === "enterprise") return "sales";
  if (a.employees === "31-200" || a.employees === "200+") return "sales";
  if (a.places === "companies") return "sales";
  if (a.needs.length > 0) return "sales";
  return "self";
}

/** Self-service plan to suggest: Standard past 10 employees or several places, else Starter (unless they picked one). */
export function suggestSelfPlan(a: LeadAnswers): "starter" | "standard" {
  if (a.plan === "starter" || a.plan === "standard") return a.plan;
  if (a.employees === "11-30" || a.places === "2-3" || a.places === "4+")
    return "standard";
  return "starter";
}

/** Plain-text email body for sales@codustry.com (English labels so any rep can read it). */
export function leadEmailBody(
  a: LeadAnswers,
  contact: { name: string; company: string; phone: string; email: string },
  note: string,
  locale: "th" | "en",
): string {
  const rows = [
    "Tonbab plan enquiry (tonbab.com/pricing)",
    `Route: ${routeLead(a)}`,
    `Name: ${contact.name}`,
    `Company: ${contact.company}`,
    `Phone / LINE: ${contact.phone}`,
    `Email: ${contact.email}`,
    `Employees: ${a.employees || "-"}`,
    `Places: ${a.places || "-"}`,
    `Plan interest: ${a.plan || "-"}`,
    `Needs: ${a.needs.length ? a.needs.join(", ") : "-"}`,
    `Timing: ${a.timing || "-"}`,
    `Language: ${locale}`,
  ];
  if (note.trim()) rows.push("", note.trim());
  return rows.join("\n");
}
