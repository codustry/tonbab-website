import { describe, expect, it } from "vitest";
import {
  computeRoi,
  defaultsFor,
  onboardingChoices,
  onboardingPrice,
  planPaybackMonths,
  PLAN_PROFILES,
  roiEmailBody,
  suggestPlan,
} from "./roi";

// Numbers pinned to work-scratch/research/roi-model.md §3 and §3.1 (roi2.py / roi3.py).
describe("computeRoi per plan profile", () => {
  it("Starter: ฿12,300 year 1, ฿17,390 hard, 8.5 months", () => {
    const r = computeRoi(PLAN_PROFILES.starter);
    expect(r.cost1).toBe(12300);
    expect(r.hard).toBe(17390);
    expect(r.paybackMonths).toBeCloseTo(8.5, 1);
    expect(r.upside).toBeCloseTo(18253, 0);
  });
  it("Standard: ฿30,900 year 1, ฿75,400 hard, 4.9 months, +144%", () => {
    const r = computeRoi(PLAN_PROFILES.standard);
    expect(r.cost1).toBe(30900);
    expect(r.hard).toBe(75400);
    expect(r.paybackMonths).toBeCloseTo(4.9, 1);
    expect(Math.round((r.roi1 ?? 0) * 100)).toBe(144);
    expect(Math.round((r.roi3 ?? 0) * 100)).toBe(180);
  });
  it("Business: ฿100,900 year 1 with Go-Live, ฿165,300 hard, 7.3 months", () => {
    const r = computeRoi(PLAN_PROFILES.business);
    expect(r.onboarding).toBe(39000);
    expect(r.cost1).toBe(100900);
    expect(r.hard).toBe(165300);
    expect(r.paybackMonths).toBeCloseTo(7.3, 1);
    expect(Math.round((r.roi1 ?? 0) * 100)).toBe(64);
    expect(Math.round((r.roi3 ?? 0) * 100)).toBe(147);
  });
  it("plan-card lines round to 9, 5 and 7 months", () => {
    expect(planPaybackMonths("starter")).toBe(9);
    expect(planPaybackMonths("standard")).toBe(5);
    expect(planPaybackMonths("business")).toBe(7);
  });
});

describe("computeRoi per business type", () => {
  it("retail: ฿75,778 hard, ฿25,000 upside", () => {
    const r = computeRoi(defaultsFor("retail"));
    expect(r.hard).toBe(75778);
    expect(r.upside).toBe(25000);
    expect(r.paybackMonths).toBeCloseTo(4.9, 1);
  });
  it("service: ฿29,400 year 1, ฿51,790 hard, 6.8 months", () => {
    const r = computeRoi(defaultsFor("service"));
    expect(r.cost1).toBe(29400);
    expect(r.hard).toBe(51790);
    expect(r.paybackMonths).toBeCloseTo(6.8, 1);
  });
  it("upside only counts when switched on", () => {
    const i = defaultsFor("factory");
    const off = computeRoi(i);
    const on = computeRoi({ ...i, includeUpside: true });
    expect(off.benefit).toBe(off.hard);
    expect(on.benefit).toBeCloseTo(off.hard + off.upside, 6);
    expect(on.paybackMonths ?? 99).toBeLessThan(off.paybackMonths ?? 0);
  });
  it("unticked tools are not counted", () => {
    const i = defaultsFor("trading");
    i.tools.accounting.on = false;
    expect(computeRoi(i).tools).toBe(13900 + 6300);
  });
});

describe("guards", () => {
  it("no benefit gives no payback instead of Infinity", () => {
    const i = defaultsFor("service");
    i.staff = 0;
    for (const k of Object.keys(i.tools) as (keyof typeof i.tools)[])
      i.tools[k].on = false;
    expect(computeRoi(i).paybackMonths).toBeNull();
  });
  it("negative and NaN inputs count as zero", () => {
    const i = defaultsFor("trading");
    i.staff = -5;
    i.stockValue = Number.NaN;
    const r = computeRoi(i);
    expect(r.time).toBe(0);
    expect(r.stock).toBe(0);
  });
  it("human onboarding is sold on Business only", () => {
    expect(onboardingChoices("starter")).toEqual(["none"]);
    expect(onboardingChoices("standard")).toEqual(["none"]);
    expect(onboardingChoices("enterprise")).toEqual(["none"]);
    expect(onboardingChoices("business")).toContain("goLive");
    expect(onboardingPrice("standard", "goLive")).toBe(0);
    expect(onboardingPrice("business", "goLiveOnSite")).toBe(69000);
  });
  it("depa saving stays zero unless eligible", () => {
    expect(computeRoi(defaultsFor("trading")).depaSaving).toBe(0);
    expect(
      computeRoi({ ...defaultsFor("trading"), depaEligible: true }).depaSaving,
    ).toBeCloseTo(24900 * 0.15, 6);
  });
  it("per-user comparison", () => {
    const i = {
      ...defaultsFor("trading"),
      perUser: { on: true, users: 30, pricePerUser: 6900 },
    };
    expect(computeRoi(i).perUserYearly).toBe(207000);
  });
});

describe("suggestPlan", () => {
  it("factory or 8+ office staff → Business; 1–2 → Starter; else Standard", () => {
    expect(suggestPlan("factory", 3)).toBe("business");
    expect(suggestPlan("trading", 8)).toBe("business");
    expect(suggestPlan("retail", 2)).toBe("starter");
    expect(suggestPlan("service", 4)).toBe("standard");
  });
});

describe("roiEmailBody", () => {
  it("lists inputs and results", () => {
    const i = defaultsFor("factory");
    const body = roiEmailBody(i, computeRoi(i));
    expect(body).toContain("Plan: business (฿49,900/yr)");
    expect(body).toContain("Onboarding: goLive (฿39,000)");
    expect(body).toContain("Hard savings a year: ฿165,300");
  });
});
