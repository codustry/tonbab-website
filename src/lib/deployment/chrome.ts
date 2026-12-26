/**
 * Tonbab's deployment-owned chrome (Khao Pad theme/engine split, #174):
 * header and footer. Imported by the (www) layout (client + server) and by
 * $lib/plugins/registrations (server), so SSR and hydration see the same
 * registry. The homepage body registers separately in ./home.ts, imported
 * only by the home route, so its code (gsap, the suite data, ~300 KB) is not
 * shipped with every other page.
 */
import { setChrome } from "$lib/components/www/chrome";
import Header from "./Header.svelte";
import Footer from "./Footer.svelte";

setChrome({ header: Header, footer: Footer });
