/**
 * ROI calculator maths (owner 2027-01-01, codustry/tonbab #2550 / #2556).
 * Pure functions, no DOM: the /pricing calculator and the plan-card
 * "pays back in about X months" lines both use them, and roi.test.ts pins
 * the numbers to the research model (work-scratch/research/roi-model.md).
 *
 * Conservative on purpose: only half of the time saved counts as money,
 * "hard" value (time + tools replaced) is the headline, and stock and
 * cash-flow gains are shown separately as upside. Every default is either
 * sourced or labelled an estimate in ROI_SOURCES.
 */
import { ONBOARDING, planYearly } from "$lib/seo/site";

export type BizType = "trading" | "factory" | "retail" | "service";
export type RoiPlan = "starter" | "standard" | "business" | "enterprise";
export type ToolKey = "accounting" | "pos" | "hr" | "stock" | "crm" | "other";
export type OnboardingChoice =
  "none" | "quickStart" | "goLive" | "goLiveOnSite";

export const BIZ_TYPES: BizType[] = ["trading", "factory", "retail", "service"];
export const TOOL_KEYS: ToolKey[] = [
  "accounting",
  "pos",
  "hr",
  "stock",
  "crm",
  "other",
];
export const ROI_PLANS: RoiPlan[] = [
  "starter",
  "standard",
  "business",
  "enterprise",
];

/** Fixed model constants (A1–A11 in the research). */
export const ROI_ASSUMPTIONS = {
  /** A1: loaded cost of an office hour, THB (estimate). */
  rate: 150,
  /** Working weeks a year. */
  weeks: 48,
  /** A3: share of saved time counted as money (estimate). */
  realisation: 0.5,
  /** A7: stock reduction from visibility and reorder points (estimate). */
  stockCut: 0.05,
  /** A8: inventory carrying cost a year (vendor rule of thumb 20–30%). */
  carrying: 0.2,
  /** A9: stock loss and errors avoided (estimate). */
  stockLoss: 0.0025,
  /** A10: cost of money for faster collections (estimate). */
  costOfMoney: 0.07,
  /** A11: extra tax value of the 200% deduction, SME band (shown only once listed). */
  depaRate: 0.15,
} as const;

/** A6: the customer's own set-up time, hours, per plan (estimate). */
export const SETUP_HOURS: Record<RoiPlan, number> = {
  starter: 16,
  standard: 40,
  business: 80,
  enterprise: 200,
};

export type ToolLine = { on: boolean; price: number };
export type RoiInput = {
  type: BizType;
  plan: RoiPlan;
  staff: number;
  rate: number;
  hours: number;
  tools: Record<ToolKey, ToolLine>;
  stockValue: number;
  revenue: number;
  dsoDays: number;
  onboarding: OnboardingChoice;
  setupHours: number;
  includeUpside: boolean;
  perUser: { on: boolean; users: number; pricePerUser: number };
  depaEligible: boolean;
};

const tools = (
  t: Partial<Record<ToolKey, number>>,
): Record<ToolKey, ToolLine> =>
  Object.fromEntries(
    TOOL_KEYS.map((k) => [k, { on: (t[k] ?? 0) > 0, price: t[k] ?? 0 }]),
  ) as Record<ToolKey, ToolLine>;

/**
 * Defaults per business type (research §3.1, roi3.py). Tool prices are
 * official yearly list prices seen 2027-01-01 (A5): PEAK Pro Plus ฿12,000,
 * empeo Lite ฿13,900, ZORT ~฿6,300; PEAK Premium ฿35,000, empeo Basic
 * ฿28,900, ZORT Pro ~฿15,000; StoreHub ฿1,999/month, FlowAccount ฿5,490.
 */
export const TYPE_DEFAULTS: Record<
  BizType,
  Omit<RoiInput, "type" | "rate" | "includeUpside" | "perUser" | "depaEligible">
> = {
  trading: {
    plan: "standard",
    staff: 4,
    hours: 3,
    tools: tools({ accounting: 12000, hr: 13900, stock: 6300 }),
    stockValue: 5_000_000,
    revenue: 50_000_000,
    dsoDays: 3,
    onboarding: "none",
    setupHours: 40,
  },
  factory: {
    plan: "business",
    staff: 8,
    hours: 3,
    tools: tools({ accounting: 35000, hr: 28900, stock: 15000 }),
    stockValue: 15_000_000,
    revenue: 150_000_000,
    dsoDays: 3,
    onboarding: "goLive",
    setupHours: 80,
  },
  retail: {
    plan: "standard",
    staff: 3,
    hours: 3,
    tools: tools({ pos: 1999 * 12, accounting: 5490, hr: 13900 }),
    stockValue: 2_000_000,
    revenue: 40_000_000,
    dsoDays: 0,
    onboarding: "none",
    setupHours: 40,
  },
  service: {
    plan: "standard",
    staff: 3,
    hours: 3,
    tools: tools({ accounting: 5490, hr: 13900 }),
    stockValue: 0,
    revenue: 30_000_000,
    dsoDays: 5,
    onboarding: "none",
    setupHours: 30,
  },
};

export function defaultsFor(type: BizType): RoiInput {
  const d = TYPE_DEFAULTS[type];
  return {
    type,
    ...d,
    tools: Object.fromEntries(
      TOOL_KEYS.map((k) => [k, { ...d.tools[k] }]),
    ) as Record<ToolKey, ToolLine>,
    rate: ROI_ASSUMPTIONS.rate,
    includeUpside: false,
    perUser: { on: false, users: 15, pricePerUser: 6900 },
    depaEligible: false,
  };
}

/** Human onboarding is sold on Business only; Enterprise includes it; Starter and Standard are self-serve. */
export function onboardingChoices(plan: RoiPlan): OnboardingChoice[] {
  return plan === "business"
    ? ["none", "quickStart", "goLive", "goLiveOnSite"]
    : ["none"];
}

export function onboardingPrice(
  plan: RoiPlan,
  choice: OnboardingChoice,
): number {
  if (plan !== "business" || choice === "none") return 0;
  return ONBOARDING.packages[choice];
}

/** Yearly plan price used in the model; Enterprise uses its floor price. */
export const planPrice = (plan: RoiPlan): number => planYearly(plan);

/** Suggested plan from business type and office staff. The visitor can change it. */
export function suggestPlan(type: BizType, staff: number): RoiPlan {
  if (type === "factory" || staff >= 8) return "business";
  if (staff <= 2) return "starter";
  return "standard";
}

export type RoiResult = {
  time: number;
  tools: number;
  hard: number;
  stock: number;
  cash: number;
  upside: number;
  benefit: number;
  price: number;
  onboarding: number;
  setup: number;
  cost1: number;
  /** Months to pay back year-1 cost; null when there is no benefit. */
  paybackMonths: number | null;
  roi1: number | null;
  roi3: number | null;
  perUserYearly: number;
  depaSaving: number;
};

const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function computeRoi(i: RoiInput): RoiResult {
  const A = ROI_ASSUMPTIONS;
  const time =
    clean(i.staff) * clean(i.hours) * A.weeks * clean(i.rate) * A.realisation;
  const toolSum = TOOL_KEYS.reduce(
    (s, k) => s + (i.tools[k].on ? clean(i.tools[k].price) : 0),
    0,
  );
  const hard = time + toolSum;
  const stockValue = clean(i.stockValue);
  const stock = stockValue * A.stockCut * A.carrying + stockValue * A.stockLoss;
  const cash = (clean(i.revenue) / 365) * clean(i.dsoDays) * A.costOfMoney;
  const upside = stock + cash;
  const benefit = hard + (i.includeUpside ? upside : 0);
  const price = planPrice(i.plan);
  const onboarding = onboardingPrice(i.plan, i.onboarding);
  const setup = clean(i.setupHours) * clean(i.rate);
  const cost1 = price + onboarding + setup;
  const cost3 = 3 * price + onboarding + setup;
  return {
    time,
    tools: toolSum,
    hard,
    stock,
    cash,
    upside,
    benefit,
    price,
    onboarding,
    setup,
    cost1,
    paybackMonths: benefit > 0 ? cost1 / (benefit / 12) : null,
    roi1: cost1 > 0 ? (benefit - cost1) / cost1 : null,
    roi3: cost3 > 0 ? (3 * benefit - cost3) / cost3 : null,
    perUserYearly: i.perUser.on
      ? clean(i.perUser.users) * clean(i.perUser.pricePerUser)
      : 0,
    depaSaving: i.depaEligible ? price * A.depaRate : 0,
  };
}

/**
 * Typical company per plan (research §3, roi2.py), used only for the one
 * line on each plan card. Enterprise is worked out with sales.
 */
export const PLAN_PROFILES: Record<Exclude<RoiPlan, "enterprise">, RoiInput> = {
  starter: {
    ...defaultsFor("trading"),
    plan: "starter",
    staff: 2,
    hours: 2,
    tools: tools({ accounting: 2990 }),
    stockValue: 1_000_000,
    revenue: 10_000_000,
    setupHours: 16,
    onboarding: "none",
  },
  standard: { ...defaultsFor("trading") },
  business: { ...defaultsFor("factory") },
};

/** Whole months, rounded the way the research tables are (to one decimal, then to the month). */
export const wholeMonths = (p: number): number =>
  Math.max(1, Math.round(Math.round(p * 10) / 10));

/** Whole months a typical company takes to pay back year 1 (hard value only). */
export function planPaybackMonths(
  plan: Exclude<RoiPlan, "enterprise">,
): number {
  const r = computeRoi(PLAN_PROFILES[plan]);
  return r.paybackMonths === null ? 0 : wholeMonths(r.paybackMonths);
}

/** Text for the "send this to sales" email. */
export function roiEmailBody(i: RoiInput, r: RoiResult): string {
  const b = (n: number) => "฿" + Math.round(n).toLocaleString("en-US");
  const pct = (n: number | null) =>
    n === null ? "-" : `${Math.round(n * 100)}%`;
  const toolLines = TOOL_KEYS.filter((k) => i.tools[k].on).map(
    (k) => `  ${k}: ${b(i.tools[k].price)}/yr`,
  );
  return [
    "ROI estimate from tonbab.com/pricing",
    `Business type: ${i.type}`,
    `Plan: ${i.plan} (${b(r.price)}/yr)`,
    `Onboarding: ${i.onboarding} (${b(r.onboarding)})`,
    `Office staff: ${i.staff}, hours saved per person per week: ${i.hours}, cost per hour: ${b(i.rate)}`,
    "Tools today:",
    ...(toolLines.length ? toolLines : ["  none"]),
    `Stock value: ${b(i.stockValue)}, yearly revenue: ${b(i.revenue)}`,
    i.perUser.on
      ? `Per-user system: ${i.perUser.users} users x ${b(i.perUser.pricePerUser)}/yr`
      : "",
    "",
    `Hard savings a year: ${b(r.hard)} (time ${b(r.time)}, tools ${b(r.tools)})`,
    `Upside a year (stock and collections): ${b(r.upside)}${i.includeUpside ? " (included)" : " (not included)"}`,
    `Year-1 cost: ${b(r.cost1)} (plan ${b(r.price)} + onboarding ${b(r.onboarding)} + own set-up time ${b(r.setup)})`,
    `Payback: ${r.paybackMonths === null ? "-" : r.paybackMonths.toFixed(1)} months; ROI year 1 ${pct(r.roi1)}, 3 years ${pct(r.roi3)}`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}
