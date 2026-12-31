import { paraglideVitePlugin } from "@inlang/paraglide-js";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { ADMIN_ROUTE_STRATEGIES } from "./src/lib/i18n/route-strategies";
import { computeAdminLocales } from "./src/lib/i18n/admin-locale-coverage";

// Locales whose admin strings are at least 98% translated. Only these
// appear in the admin language menu (see $lib/i18n/admin-locale.ts).
const ADMIN_LOCALES = computeAdminLocales(
  fileURLToPath(new URL(".", import.meta.url)),
);

/**
 * Paraglide emits one tiny module per message (2,800+). Rollup turned every
 * message shared by two or more pages into its own chunk (200+ files, ~80
 * modulepreloads on the home page). The shared ones are grouped here by
 * name prefix: one chunk for the public site chrome and marketing pages,
 * and one each for pricing, the shop and the admin. Messages used by a
 * single page are left alone, so they stay inlined in that page's chunk.
 * The `experimentalMinChunkSize` route (merge small chunks anywhere) made
 * every page pull one ~1 MB bundle, so the groups are explicit and small.
 * Client build only; tree-shaking still drops unused messages.
 */
const PARAGLIDE_MESSAGE =
  /virtual:paraglide\/[0-9a-f]+\/messages\/([a-z0-9][A-Za-z0-9_]*?)(?:\/[^/]*)?\.js$/;
const PUBLIC_MESSAGE_PREFIXES = new Set([
  "mkt",
  "nav",
  "footer",
  "cookie",
  "consent",
  "lang",
  "skip",
  "site",
  "home",
  "cmp",
  "mod",
  "mods",
  "story",
  "careers",
  "blog",
  "search",
  "pagination",
  "error",
  "col",
  "comments",
  "status",
  "mcp",
  "seo",
]);
const ADMIN_MESSAGE_PREFIXES = new Set(["admin", "cms", "psync", "promo"]);
function paraglideChunk(id: string): string | undefined {
  // The runtime (locale, getLocale) is imported by every message. Without a
  // chunk of its own, Rollup parks it inside one message group's chunk and
  // every page then downloads that whole group (admin, 200 KB).
  if (/\/src\/lib\/paraglide\/runtime\.js$/.test(id)) return "messages-runtime";
  const name = PARAGLIDE_MESSAGE.exec(id)?.[1];
  if (!name || name === "_index") return undefined;
  const prefix = name.split("_")[0];
  if (PUBLIC_MESSAGE_PREFIXES.has(prefix) || name.startsWith("shop_search_")) {
    return "messages-public";
  }
  if (prefix === "pr") return "messages-pricing";
  if (prefix === "shop") return "messages-shop";
  if (ADMIN_MESSAGE_PREFIXES.has(prefix)) return "messages-admin";
  return undefined;
}

export default defineConfig(({ isSsrBuild }) => ({
  build: {
    rollupOptions: {
      output: isSsrBuild ? {} : { manualChunks: paraglideChunk },
    },
  },
  define: {
    __KP_ADMIN_LOCALES__: JSON.stringify(ADMIN_LOCALES),
  },
  plugins: [
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/lib/paraglide",
      strategy: ["url", "cookie", "baseLocale"],
      // The admin is locale-prefix-free: its locale lives in its own
      // KP_ADMIN_LOCALE cookie (see AdminLocaleToggle + hooks.server.ts).
      // Without this override the client-side `url` strategy matched
      // /admin/* against the unprefixed (= English) pattern, so hydration
      // flipped a Thai admin back to English.
      routeStrategies: ADMIN_ROUTE_STRATEGIES,
    }),
    tailwindcss(),
    sveltekit(),
  ],
}));
