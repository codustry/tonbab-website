import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_OFFER,
  fetchWebsiteOffer,
  readWebsiteOffer,
  websiteServicesFaq,
} from "./website-services-data";

describe("readWebsiteOffer", () => {
  it("keeps only the public fields and the live prices", () => {
    const o = readWebsiteOffer({
      enabled: true,
      name: { th: "ชื่อ", en: "Name" },
      packages: { website: { price: 12000 }, store: { price: 33000 } },
      hostingPrice: 2500,
      turnstileSiteKey: "0xKEY",
      secretOwner: "u1",
    });
    expect(o).not.toBeNull();
    expect(o!.packages.website.price).toBe(12000);
    expect(o!.packages.store.price).toBe(33000);
    expect(o!.hostingPrice).toBe(2500);
    expect(o!.turnstileSiteKey).toBe("0xKEY");
    expect(JSON.stringify(o)).not.toContain("secretOwner");
    // an unset package field falls back to its default text
    expect(o!.packages.website.included.en).toEqual(
      DEFAULT_OFFER.packages.website.included.en,
    );
  });
  it("rejects junk", () => {
    for (const v of [null, [], "x", {}, { enabled: "yes" }])
      expect(readWebsiteOffer(v)).toBeNull();
  });
  it("a bad price falls back to the default", () => {
    const o = readWebsiteOffer({
      enabled: false,
      packages: { website: { price: -1 }, store: { price: "9" } },
      hostingPrice: 1.5,
    });
    expect([
      o!.packages.website.price,
      o!.packages.store.price,
      o!.hostingPrice,
    ]).toEqual([10000, 30000, 2400]);
  });
});

describe("fetchWebsiteOffer", () => {
  it("uses the endpoint's prices", async () => {
    const f = vi.fn(
      async () =>
        new Response(
          JSON.stringify({ enabled: true, hostingPrice: 2600, packages: {} }),
        ),
    );
    const o = await fetchWebsiteOffer(f as unknown as typeof fetch);
    expect(o.enabled).toBe(true);
    expect(o.hostingPrice).toBe(2600);
  });
  it("falls back to the build-time defaults (form off) on error, bad status or bad body", async () => {
    for (const f of [
      async () => {
        throw new Error("down");
      },
      async () => new Response("{}", { status: 503 }),
      async () => new Response("not json"),
    ]) {
      expect(await fetchWebsiteOffer(f as unknown as typeof fetch)).toEqual(
        DEFAULT_OFFER,
      );
    }
    expect(DEFAULT_OFFER.enabled).toBe(false);
  });
});

describe("faq", () => {
  it("is bilingual and names Codustry as the provider", () => {
    for (const f of websiteServicesFaq)
      for (const b of [f.q, f.a]) expect(b.th && b.en).toBeTruthy();
    expect(websiteServicesFaq[0].a.en).toContain("Codustry");
    expect(websiteServicesFaq[0].a.th).toContain("Codustry");
  });
});
