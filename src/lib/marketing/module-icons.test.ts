import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { MODULE_ICON_NAME, PLAN_ICON_NAME } from "./module-icons";

// The header/footer/modules index (nav-modules.ts, lucide components) and the
// pages that draw icons by name (module-icons.ts) must show the same icon for
// each module. nav-modules uses the page key "workshop"; the suite key is "service".
const nav = readFileSync(
  new URL("../deployment/nav-modules.ts", import.meta.url),
  "utf8",
);
const navIcons = Object.fromEntries(
  [...nav.matchAll(/key: "([a-z]+)",[\s\S]*?icon: (\w+),/g)].map(
    ([, key, icon]) => [key === "workshop" ? "service" : key, icon],
  ),
);
const sprite = JSON.parse(
  readFileSync(
    new URL("../../../scripts/perf/sprite-icons.json", import.meta.url),
    "utf8",
  ),
) as Record<string, string[]>;

describe("module icons", () => {
  it("match the header and /modules icons", () => {
    expect(Object.keys(navIcons).length).toBeGreaterThanOrEqual(8);
    for (const [key, icon] of Object.entries(navIcons)) {
      expect(MODULE_ICON_NAME[key as keyof typeof MODULE_ICON_NAME]).toBe(
        icon,
      );
    }
  });

  it("are in the pricing and home sprites", () => {
    const pricing = new Set(sprite.pricing);
    for (const name of [
      ...Object.values(PLAN_ICON_NAME),
      MODULE_ICON_NAME.operation,
      MODULE_ICON_NAME.commerce,
      MODULE_ICON_NAME.crm,
      MODULE_ICON_NAME.people,
      MODULE_ICON_NAME.service,
      MODULE_ICON_NAME.docs,
      MODULE_ICON_NAME.accounting,
      MODULE_ICON_NAME.api,
    ]) {
      expect(pricing.has(name), name).toBe(true);
    }
    const home = new Set(sprite.home);
    for (const key of [
      "operation",
      "people",
      "commerce",
      "crm",
      "service",
      "docs",
      "accounting",
      "platform",
    ] as const) {
      expect(home.has(MODULE_ICON_NAME[key]), key).toBe(true);
    }
  });
});
