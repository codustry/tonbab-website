import { describe, expect, it } from "vitest";
import { industries } from "./industry-pages-data";
import { features } from "./features-data";
import { industryCards } from "./industry-index.generated";
import { assistants, builtInLive } from "./ai-data";
import { assistantKeys, builtInLiveCards } from "./ai-index.generated";
import { featureHomeCards, featureTags } from "./features-index.generated";

// The slim lists are generated from the full data files so the header and
// home page need not ship them. If this fails, run
// `pnpm exec tsx scripts/perf/gen-marketing-index.ts`.
describe("slim marketing indexes match their sources", () => {
  it("industries", () => {
    expect(industryCards).toEqual(
      industries.map((i) => ({
        slug: i.slug,
        name: i.name,
        line: i.line,
        photo: i.photos[0].src,
      })),
    );
  });
  it("feature tags", () => {
    expect(featureTags).toEqual(
      features.map((f) => ({
        key: f.key,
        module: f.module,
        keyword: f.keyword,
        ai: f.ai ?? false,
      })),
    );
  });
  it("home cards", () => {
    for (const c of featureHomeCards) {
      const f = features.find((x) => x.key === c.key)!;
      expect(c).toEqual({
        key: f.key,
        module: f.module,
        visual: f.visual,
        eyebrow: f.eyebrow,
        h1: f.h1,
        lede: f.lede,
      });
    }
    expect(featureHomeCards.length).toBe(4);
  });
  it("ai", () => {
    expect(assistantKeys).toEqual(assistants.map((a) => a.key));
    expect(builtInLiveCards).toEqual(
      builtInLive.map((f) => ({
        key: f.key,
        title: f.title,
        credits: f.credits,
        where: f.where,
        href: f.href ?? null,
      })),
    );
  });
});
