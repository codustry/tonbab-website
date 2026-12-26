import type { Bi } from "./compare-data";

/**
 * Codustry website services (#2340, stage 1). The live prices, copy and on/off switch are edited
 * by a super admin in the Tonbab app (/admin/website-offer) and read from its small public JSON
 * endpoint, so the owner changes prices in ONE place. DEFAULT_OFFER below is only the build-time
 * fallback (used when the endpoint is unreachable); it mirrors the app's defaults. The fallback is
 * switched OFF for the form, so a failed fetch shows "email us" instead of a form that cannot send.
 */
export const APP_ORIGIN = "https://app.tonbab.com";
export const OFFER_URL = `${APP_ORIGIN}/api/public/website-offer`;
export const LEAD_URL = `${APP_ORIGIN}/api/public/website-offer/lead`;
export const SALES_EMAIL = "sales@codustry.com";

export type PackageKey = "website" | "store";
export interface OfferPackage {
  price: number;
  included: { th: string[]; en: string[] };
}
export interface WebsiteOffer {
  enabled: boolean;
  name: { th: string; en: string };
  packages: Record<PackageKey, OfferPackage>;
  hostingPrice: number;
  turnstileSiteKey: string | null;
}

export const DEFAULT_OFFER: WebsiteOffer = {
  enabled: false,
  name: {
    th: "บริการทำเว็บไซต์โดย Codustry",
    en: "Codustry Website Services",
  },
  packages: {
    website: {
      price: 10000,
      included: {
        th: [
          "ฟรีโดเมนปีแรก",
          "ฟรีโฮสติ้งปีแรก",
          "สร้างบน Khao Pad เว็บเอนจินของเราเอง",
          "อัปเกรดเป็นร้านค้าออนไลน์ภายหลังได้ ไม่ต้องทำใหม่",
        ],
        en: [
          "Free domain name for the first year",
          "Free hosting for the first year",
          "Built on Khao Pad, our own website engine",
          "Upgrade to an online store later, no rebuild",
        ],
      },
    },
    store: {
      price: 30000,
      included: {
        th: [
          "ฟรีโดเมนปีแรก",
          "ฟรีโฮสติ้งปีแรก",
          "ร้านค้าออนไลน์ขับเคลื่อนด้วย Khao Pad",
          "ออเดอร์ สต็อก สินค้า การชำระเงินและโปรโมชันซิงก์กับ Tonbab",
        ],
        en: [
          "Free domain name for the first year",
          "Free hosting for the first year",
          "Online shop powered by Khao Pad",
          "Orders, stock, products, payments and promotions sync with Tonbab",
        ],
      },
    },
  },
  hostingPrice: 2400,
  turnstileSiteKey: null,
};

const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const money = (v: unknown, fb: number) =>
  typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10_000_000
    ? v
    : fb;
const list = (v: unknown, fb: string[]) => {
  if (!Array.isArray(v)) return fb;
  const out = v
    .map((x) => text(x, 120))
    .filter(Boolean)
    .slice(0, 8);
  return out.length ? out : fb;
};

/**
 * Reads the endpoint's JSON defensively: only the known public fields are kept and every field
 * falls back to the default on its own. Returns null for anything that is not an offer object.
 */
export function readWebsiteOffer(raw: unknown): WebsiteOffer | null {
  if (!isObj(raw) || typeof raw.enabled !== "boolean") return null;
  const d = DEFAULT_OFFER;
  const name = isObj(raw.name) ? raw.name : {};
  const pk = isObj(raw.packages) ? raw.packages : {};
  const pack = (k: PackageKey): OfferPackage => {
    const p = isObj(pk[k]) ? (pk[k] as Record<string, unknown>) : {};
    const inc = isObj(p.included) ? p.included : {};
    return {
      price: money(p.price, d.packages[k].price),
      included: {
        th: list(inc.th, d.packages[k].included.th),
        en: list(inc.en, d.packages[k].included.en),
      },
    };
  };
  return {
    enabled: raw.enabled,
    name: {
      th: text(name.th, 80) || d.name.th,
      en: text(name.en, 80) || d.name.en,
    },
    packages: { website: pack("website"), store: pack("store") },
    hostingPrice: money(raw.hostingPrice, d.hostingPrice),
    turnstileSiteKey:
      typeof raw.turnstileSiteKey === "string" && raw.turnstileSiteKey
        ? raw.turnstileSiteKey.slice(0, 200)
        : null,
  };
}

/** Live offer from the app, or the build-time default (form off) on any failure or a 3 s timeout. */
export async function fetchWebsiteOffer(
  doFetch: typeof fetch,
): Promise<WebsiteOffer> {
  try {
    const res = await doFetch(OFFER_URL, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return DEFAULT_OFFER;
    return readWebsiteOffer(await res.json()) ?? DEFAULT_OFFER;
  } catch {
    return DEFAULT_OFFER;
  }
}

export const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

/** Visible FAQ on /website-services; also emitted as FAQPage JSON-LD. */
export const websiteServicesFaq: { q: Bi; a: Bi }[] = [
  {
    q: {
      th: "ใครเป็นผู้ให้บริการทำเว็บไซต์?",
      en: "Who provides the website service?",
    },
    a: {
      th: "บริการนี้ให้บริการโดย Codustry (บริษัท โคดัสทรี (ประเทศไทย) จำกัด) บริษัทผู้พัฒนา Tonbab ไม่ใช่ฟีเจอร์ของซอฟต์แวร์ Tonbab และใช้ Tonbab หรือไม่ก็ใช้บริการนี้ได้",
      en: "The service is provided by Codustry (Codustry (Thailand) Co., Ltd.), the company behind Tonbab. It is not a feature of the Tonbab software, and you can use it with or without Tonbab.",
    },
  },
  {
    q: {
      th: "ราคาที่แสดงเป็นราคาสุดท้ายหรือไม่?",
      en: "Are the prices final?",
    },
    a: {
      th: "เป็นราคาเริ่มต้น ทีมงานจะติดต่อกลับเพื่อสอบถามความต้องการ แล้วส่งใบเสนอราคาที่ระบุขอบเขตงานและภาษีมูลค่าเพิ่มให้ชัดเจนก่อนเริ่มงาน การส่งแบบฟอร์มไม่มีการเรียกเก็บเงิน",
      en: "They are starting prices. Our team contacts you to understand what you need, then sends a quotation with the scope and VAT stated before any work starts. Sending the form charges nothing.",
    },
  },
  {
    q: {
      th: "หลังปีแรกต้องจ่ายอะไรอีก?",
      en: "What do I pay after the first year?",
    },
    a: {
      th: "โดเมนและโฮสติ้งฟรีในปีแรก ตั้งแต่ปีที่ 2 ค่าโฮสติ้งตามราคาที่แสดงด้านบนต่อปี ใบเสนอราคาจะระบุเงื่อนไขการต่ออายุโดเมนให้ชัดเจน",
      en: "The domain and hosting are free in the first year. From year 2 hosting is the yearly price shown above. Your quotation states the domain renewal terms clearly.",
    },
  },
  {
    q: {
      th: "ต่างกันอย่างไรระหว่างเว็บไซต์กับร้านค้าออนไลน์?",
      en: "What is the difference between a website and an online store?",
    },
    a: {
      th: "ทั้งสองแพ็กเกจสร้างบน Khao Pad เว็บเอนจินของ Codustry แพ็กเกจเว็บไซต์ปิดส่วนร้านค้าไว้ ส่วนร้านค้าออนไลน์เปิดตะกร้า การสั่งซื้อและการชำระเงิน อัปเกรดจากเว็บไซต์เป็นร้านค้าได้ภายหลังโดยไม่ต้องทำใหม่ เนื้อหาและโดเมนคงเดิม",
      en: "Both packages are built on Khao Pad, Codustry's own website engine. The website package keeps the shop switched off; the online store has the cart, orders and payments on. You can upgrade a website to a store later without a rebuild, keeping your content and domain.",
    },
  },
  {
    q: {
      th: "ร้านค้าออนไลน์เชื่อมกับ Tonbab ได้ไหม?",
      en: "Does the online store connect to Tonbab?",
    },
    a: {
      th: "ได้ ร้านค้าออนไลน์ที่สร้างบน Khao Pad ซิงก์ออเดอร์ สต็อก สินค้า การชำระเงินและโปรโมชันกับ Tonbab ผ่านตัวเชื่อมต่อที่มีอยู่แล้ว การเชื่อมแชทจากเว็บเข้ากล่องแชท Tonbab ประเมินราคาตามงาน สอบถามได้เลย",
      en: "Yes. An online store built on Khao Pad syncs orders, stock, products, payments and promotions with Tonbab through the existing connector. Connecting your website chat to your Tonbab inbox is quoted per project: ask us.",
    },
  },
  {
    q: {
      th: "มีแพ็กเกจรวมกับ Tonbab ไหม?",
      en: "Are there bundles with Tonbab plans?",
    },
    a: {
      th: "กำลังเตรียมแพ็กเกจรวมกับแพลน Tonbab สอบถามทีมงานได้เลยผ่านแบบฟอร์มด้านล่าง",
      en: "Bundles with Tonbab plans are being prepared. Ask us through the form below.",
    },
  },
];
