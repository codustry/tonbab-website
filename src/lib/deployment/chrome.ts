/**
 * Tonbab deployment chrome (docs/THEME-CONTRACT.md). Registers the site
 * header, footer and homepage body with the engine's chrome registry.
 * Imported from `$lib/plugins/registrations` so it runs in both the server
 * and the storefront client bundle (SSR and hydration must agree).
 */
import { setChrome } from "$lib/components/www/chrome";
import TonbabHeader from "./TonbabHeader.svelte";
import TonbabFooter from "./TonbabFooter.svelte";
import TonbabHome from "./TonbabHome.svelte";

setChrome({ header: TonbabHeader, footer: TonbabFooter, home: TonbabHome });
