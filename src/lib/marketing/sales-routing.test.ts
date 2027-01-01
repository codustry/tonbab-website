import { describe, expect, it } from "vitest";
import {
  leadEmailBody,
  routeLead,
  suggestSelfPlan,
  type LeadAnswers,
} from "./sales-routing";

const base: LeadAnswers = {
  employees: "1-10",
  places: "1",
  plan: "",
  needs: [],
  timing: "",
};

describe("routeLead", () => {
  it("keeps small companies with no control needs on self-service", () => {
    expect(routeLead(base)).toBe("self");
    expect(routeLead({ ...base, employees: "11-30", plan: "standard" })).toBe(
      "self",
    );
    expect(routeLead({ ...base, places: "4+" })).toBe("self");
  });
  it("sends Business and Enterprise interest to sales", () => {
    expect(routeLead({ ...base, plan: "business" })).toBe("sales");
    expect(routeLead({ ...base, plan: "enterprise" })).toBe("sales");
  });
  it("sends more than 30 employees to sales", () => {
    expect(routeLead({ ...base, employees: "31-200" })).toBe("sales");
    expect(routeLead({ ...base, employees: "200+" })).toBe("sales");
  });
  it("sends several companies and control needs to sales", () => {
    expect(routeLead({ ...base, places: "companies" })).toBe("sales");
    for (const n of [
      "iso",
      "export",
      "boi",
      "sso",
      "multi_company",
      "branches",
      "customization",
    ] as const)
      expect(routeLead({ ...base, needs: [n] })).toBe("sales");
  });
});

describe("suggestSelfPlan", () => {
  it("suggests Standard past 10 employees or several places", () => {
    expect(suggestSelfPlan(base)).toBe("starter");
    expect(suggestSelfPlan({ ...base, employees: "11-30" })).toBe("standard");
    expect(suggestSelfPlan({ ...base, places: "2-3" })).toBe("standard");
    expect(
      suggestSelfPlan({ ...base, plan: "starter", employees: "11-30" }),
    ).toBe("starter");
  });
});

describe("leadEmailBody", () => {
  it("lists every answer and the note", () => {
    const body = leadEmailBody(
      { ...base, needs: ["iso", "export"], timing: "3m" },
      { name: "A", company: "B", phone: "0800000000", email: "a@example.com" },
      "Need ISO 9001",
      "th",
    );
    expect(body).toContain("Route: sales");
    expect(body).toContain("Needs: iso, export");
    expect(body).toContain("Timing: 3m");
    expect(body).toContain("Need ISO 9001");
  });
});
