import type { PageServerLoad } from "./$types";
import { loadLegalPage } from "$lib/server/legal";

// Code-owned legal page (src/content/legal/<locale>/privacy.md); shadows the old CMS page.
export const load: PageServerLoad = (event) => loadLegalPage(event, "privacy");
