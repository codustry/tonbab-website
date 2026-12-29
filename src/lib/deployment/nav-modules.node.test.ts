import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { modulesContent } from "$lib/marketing/modules-data";

/**
 * The header, footer and mobile menu name each module with one short label
 * per language (nav-modules.ts → mkt_mod_*_short). It must be the same name
 * the module's own page uses (modules-data.ts `name`, up to the dash or
 * colon), with no "English — Thai" combos, and every module needs a short
 * one-line description for the menu.
 */
const src = readFileSync(new URL("./nav-modules.ts", import.meta.url), "utf8");
const messages = {
  th: JSON.parse(
    readFileSync(new URL("../../../messages/th.json", import.meta.url), "utf8"),
  ) as Record<string, string>,
  en: JSON.parse(
    readFileSync(new URL("../../../messages/en.json", import.meta.url), "utf8"),
  ) as Record<string, string>,
};
const entries = [
  ...src.matchAll(/key: "([a-z]+)",\s*label: m\.(\w+),\s*desc: m\.(\w+)/g),
].map(([, key, label, desc]) => ({ key, label, desc }));

describe("nav module names", () => {
  it("lists every module page, in the same order", () => {
    expect(entries.map((e) => e.key)).toEqual(
      modulesContent.map((mod) => mod.key),
    );
  });

  for (const locale of ["th", "en"] as const) {
    it(`${locale}: label matches the module page name and has a description`, () => {
      for (const e of entries) {
        const mod = modulesContent.find((x) => x.key === e.key)!;
        const pageName = mod.name[locale].split(/\s+—\s+|:\s+/)[0].trim();
        const label = messages[locale][e.label];
        expect(label, e.key).toBe(pageName);
        expect(label, e.key).not.toMatch(/—/);
        const desc = messages[locale][e.desc];
        expect(desc, e.key).toBeTruthy();
        expect(desc.length, e.key).toBeLessThanOrEqual(44);
      }
    });
  }
});
