import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Guards for the code-owned legal pages (src/content/legal). The Thai and
 * English versions must stay in step (the Terms say the Thai text prevails,
 * so a section missing in one language is a real defect), and the pages must
 * never name vendors or customers the house rules keep off public surfaces.
 */
const read = (locale: string, slug: string) =>
  readFileSync(
    new URL(`../../content/legal/${locale}/${slug}.md`, import.meta.url),
    "utf8",
  );

const headings = (md: string, level: "##" | "###") =>
  md
    .split("\n")
    .filter((l) => l.startsWith(`${level} `))
    .map((l) => l.slice(level.length + 1).match(/^[\d.]+/)?.[0] ?? "");

const frontmatter = (md: string) =>
  Object.fromEntries(
    (md.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "")
      .split("\n")
      .map((l) => l.match(/^(\w+):\s*(.*)$/))
      .filter((m): m is RegExpMatchArray => m !== null)
      .map((m) => [m[1], m[2].replace(/^"(.*)"$/, "$1")]),
  );

const FORBIDDEN = [
  /cloudflare/i,
  /workers ai/i,
  /\bSAP\b/,
  /flowaccount/i,
  /supabase/i,
  /amazon web services|\bAWS\b/,
  /resend/i,
  /bigseller/i,
  /le horm/i,
  /house of scent/i,
  /kinetic/i,
  /ค่ะ/,
];

for (const slug of ["terms", "privacy"]) {
  describe(`legal page: ${slug}`, () => {
    const th = read("th", slug);
    const en = read("en", slug);

    it("TH and EN have the same numbered sections and sub-sections", () => {
      expect(headings(th, "##")).toEqual(headings(en, "##"));
      expect(headings(th, "###")).toEqual(headings(en, "###"));
      expect(headings(en, "##").every((n) => /^\d+\.$/.test(n))).toBe(true);
    });

    it("TH and EN share the update date and version", () => {
      const a = frontmatter(th);
      const b = frontmatter(en);
      expect(a.updated).toBe(b.updated);
      expect(a.version).toBe(b.version);
      expect(a.title && b.title && a.description && b.description).toBeTruthy();
    });

    it("names the legal entity and no forbidden vendors or customers", () => {
      expect(en).toContain("Codustry (Thailand) Co., Ltd.");
      expect(th).toContain("บริษัท โคดัสทรี (ประเทศไทย) จำกัด");
      for (const md of [th, en])
        for (const re of FORBIDDEN) expect(md).not.toMatch(re);
    });
  });
}
