/**
 * Registers the Tonbab homepage body with the chrome seam. Imported by the
 * home route (src/routes/(www)/[locale]/+page.svelte) so the home code is
 * split into that route's chunk instead of the shared layout.
 */
import { setChrome } from "$lib/components/www/chrome";
import Home from "./Home.svelte";

setChrome({ home: Home });
