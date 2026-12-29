# Tonbab Website — Project Guide

## What is this?

The public marketing website for **Tonbab (ต้นแบบ)** — the Thai-first
all-in-one ERP by Codustry — at **tonbab.com**. Bilingual, **Thai-first**
(default locale `th`, full English mirror — bare `/` always lands on `/th`
unless the visitor picked English with the header toggle). Showcases the
modules (Operation, People, Commerce+POS, CRM, Workshop (เวิร์กช็อป, was
"Service": /modules/service 301s to /modules/workshop), Docs, and Accounting
— owner 2026-11-18: no longer invitation-only; included in every plan
and pre-ticked at signup; never call it early access — plus Compliance &
Audits, Business and up, invite-only early access), the API + MCP AI
connector at /developers, compares Tonbab honestly against Thai and global
ERPs, and hosts product docs, FAQ, and a blog.

- **App (login target)**: https://app.tonbab.com — the navbar "เข้าสู่ระบบ"
  button is a plain link there; the app routes signed-in/out users itself.
- **API reference**: https://api.tonbab.com/docs (same deployment as the app;
  Scalar over the Hono OpenAPI spec). This site links to it — never
  duplicates endpoint docs.
- **Product repo**: codustry/workflow (private).

## Khao Pad v5 seams (2026-12)

Since v5.0.0 the engine owns `(www)/+layout.svelte`, the home route and the
sitemap route; Tonbab's look lives in `src/lib/deployment/`: `Header.svelte`,
`Footer.svelte` and `Home.svelte` (registered with `setChrome` in
`chrome.ts`, imported from `$lib/plugins/registrations`) and
`sitemap-source.server.ts` (`setSitemapSource`). Edit those, not the engine
files, so the next engine merge stays mechanical. `PUBLIC_SITE_URL` in
`wrangler.toml` must be the real origin: v5 builds canonicals, sitemap and
robots from it.

## Origin

Forked from [`codustry/khaopad`](https://github.com/codustry/khaopad) — the
upstream remote is `upstream`. Pull CMS fixes with
`git fetch upstream && git merge <tag>` (docs/UPDATING.md; `git config merge.ours.driver true` first). Don't squash or rewrite
upstream-side history.

## Architecture rule

**Custom pages are plain code routes; the CMS is for content.** Marketing
pages (home, /modules/*, /compare, /pricing, /developers) are hand-built
Svelte under `(www)` and reviewed as PRs. Docs, FAQ and blog live in Khao
Pad's content layer (per-locale articles/pages) so they publish without a
deploy.

**Design (2026-11, Notion-calm):** solid blueprint-blue primary buttons
(`btn-primary`), soft-blue secondary (`btn-soft`), `btn-ghost` for plain
actions — utilities in app.css. Warm grey `tnb-mist` surfaces for cards,
`tnb-hair` dividers, big tight headlines, generous whitespace. Amber is an
accent only, never the button colour. Demo-booking runs on Khao Pad Forms.

## Honesty rules (from the build proposal)

- **Never invent traction stats.** Use real production numbers only.
- **Plans** (owner, 2026-11-16, re-priced 2026-12-19, tiered by control
  2026-12-29): Starter ฿9,900/yr, Standard ฿19,900/yr, Business ฿49,900/yr,
  Enterprise from ฿120,000/yr (quoted). **Users are unlimited on every
  plan.** **Annual billing only — no monthly plan, no Free plan.** A small
  "≈ ฿825 / month" hint (yearly ÷ 12, rounded) sits under each price, never
  as a payable price. Every new company gets a **90-day free Business
  trial**; afterwards the account is **read-only until a plan is chosen**.
  **Support is included in every plan** (trial and Enterprise too): email,
  phone, chat and LINE Mon–Fri 8:00–17:00; Sat–Sun chat and LINE 8:00–17:00;
  **closed on Thai public holidays, for everyone incl. Priority support**.
  **No response-time numbers anywhere.** **Priority support ฿60,000/yr**
  (any plan incl. Enterprise): dedicated phone + LINE every day 8–17,
  2 h/month setup help, quarterly remote check-up, 1 online training a
  year, 99.5% uptime promise. (No success manager, 99.9%, 24/7 or
  Enterprise support package — removed 2026-12-19.)
  **Onboarding / go-live is separate**: ฿30,000–100,000 one-time, quoted by
  scope — all prices **excl. 7% VAT**.
- **Starter launch promotion (owner 2026-12-29):** sign up 1 Jan–31 Dec 2027,
  Starter free for 12 months from sign-up, then ฿9,900/yr. Shown with the
  price struck through while `starterPromoActive()` (site.ts `STARTER_PROMO`)
  is true; JSON-LD keeps the real price. The docs plans page carries a static
  note: remove it when the offer ends.
- **Positioning (owner 2026-12-29): NEVER "every feature on every plan" and
  NEVER headcount.** Say: every plan has every core module, unlimited users
  and full Thai tax; higher plans add control for growing companies. Plan
  one-liners and "who it's for" live in `src/lib/seo/site.ts` `PLAN_FACTS`
  (summary, forWho) — by business and needs ("approvals by amount,
  branches, sales territories"), never "up to N employees". Employees appear
  only as ONE row of the size-limits table ("พนักงานในระบบ HR และเงินเดือน").
- **Every plan** (`EVERY_PLAN_INCLUDES` in site.ts): every core module;
  unlimited users; VAT/WHT reports, 50 ทวิ, bank reconciliation, RD e-filing
  files, ledger and statements; 2 free outside-accountant seats; POS,
  marketplaces and the chat inbox; payroll; manufacturing, repair jobs,
  lots/serials, RFQ, imports with landed cost and FTA; simple approvals
  (leave, OT, claims, single-approver PR/PO); preset roles with salary/cost
  hiding; API + MCP within quota; **2-factor sign-in incl. requiring it
  for the whole company** (not an Enterprise feature); support. Staying legal
  is never an upgrade.
- **Business and up** (`BUSINESS_ADDS`): SSO (sign in with company account);
  approval rules by amount / multi-step (PR, PO, CRM discount, quotation,
  credit); unlimited custom roles (Starter preset only, Standard up to 3);
  activity history (Starter/Standard 90 days, Business 1 year, Enterprise
  3 years); cost/profit centres and budgets; sales team tools
  (territories, hand-over, forecast, commission); Quality (inspection lots,
  NCR); Compliance & Audits (invite-only early access; Business buys
  standards as add-ons, Enterprise includes them); BOI certificate register
  and deadlines (coming soon); head office + 2 branches (branches coming
  soon). **Enterprise**: several companies in one account, IP allow-list,
  SCIM (coming soon), 3-year history, every standard + attendance connector
  + BOI stock tracking included. **No "consolidated reports" claim** (not
  built).
- **Business-feature add-ons** (`ADDON_FACTS`): for Standard only,
  ฿12,000/yr each: approval rules, sales team pack, cost centres & budgets.
  AI credit pack +1,000/month ฿6,000/yr (any plan). BOI stock tracking
  ฿24,000/yr (Business; included in Enterprise; coming soon). SSO, Quality,
  Compliance, BOI register and history >90 days are NOT sold as add-ons.
  Branches: Starter HQ only; Standard +1 ฿12,000 (add-on); Business HQ + 2
  included, more ฿12,000 each; Enterprise 5 included, then ฿10,000 (6–20)
  and ฿6,000 (21+). All "coming soon" until built.
  We sell no slip checks (shops connect their own EasySlip/Thunder/SlipOK key)
  and no response-time SLA. Volume add-ons (owner-final 2026-12-20, every plan):
  extra brand ฿5,000/yr (brands included 1/2/5/unlimited; every brand gets
  every sales channel with unlimited stores, so there is NO channels
  add-on), extra POS shop ฿2,000/yr, attendance connector ฿2,000/yr per
  connected time-clock system (included in Enterprise), +100 GB ฿1,000/yr,
  +1 TB ฿8,000/yr (backup is included in storage, marked coming soon).
  API: every plan can read and create drafts. **No extra-user
  add-on** — users are unlimited on every plan. The single
  source is the product repo's `src/lib/shared/plans.ts`; /pricing and
  `src/lib/seo/site.ts` (PLAN_FACTS → JSON-LD, llms.txt) mirror it — change the
  product first, then both. Still no self-host and no public-GitHub claims.
- **Self-serve signup is live** at https://app.tonbab.com/signup (since
  2026-11-09): email-verified, a new company starts on the 90-day Business
  trial, then read-only until a plan is chosen. "Start free trial" / plan
  buttons link there;
  Enterprise emails sales@codustry.com.
- /compare cites competitors with dated source footnotes. Never claim Thai
  rivals lack Thai tax compliance (PEAK/FlowAccount/AccRevo are strong there);
  lead with the manufacturing gap, transparent THB, and the split-stack story.

## Legal entity

The operating entity is **บริษัท โคดัสทรี (ประเทศไทย) จำกัด / Codustry
(Thailand) Co., Ltd.** Every legal surface — Privacy Policy, Terms, Cookie
Policy, footer copyright — must name this entity, never "Tonbab" alone and
never the khaopad placeholder. **Terms (/terms) and Privacy (/privacy) are
code-owned Markdown** since 2026-12-19: `src/content/legal/<th|en>/{terms,privacy}.md`,
loaded by `$lib/server/legal`, shipped with a deploy (the old CMS rows with
the same slugs are shadowed). TH and EN must keep the same numbered sections
(`legal-content.node.test.ts` checks this and the banned-names list); the
Terms say the Thai version prevails. Never name infrastructure vendors there
(say "cloud hosting and database providers").

## SEO / AI search (2026-11)

- Every hand-built page builds its `seo` with `marketingSeo()` from
  `$lib/seo/site.ts` (canonical, hreflang th/en/x-default, per-page OG card,
  breadcrumbs, JSON-LD). Entity facts (name, Codustry, contact, plans) live
  ONLY in `site.ts` — llms.txt, JSON-LD and pages read them from there.
- FAQPage JSON-LD only where the same Q&As are visible on the page.
- New page → add it to the sitemap list (`src/lib/deployment/sitemap-source.server.ts`), give it an
  OG card in `scripts/seo/og.ts`, run `pnpm seo:og`, bump `SITE_UPDATED`.
- AI crawlers are WELCOME (owner policy): robots.txt names them with Allow;
  /llms.txt, /llms-full.txt and /md/<locale>/<path> are generated from the
  same data files as the pages. Never add a bot block.
- Feature claims in `features-data.ts` carry a status (live / in development /
  coming soon); never upgrade one without the code shipping in the app repo.

## Help docs (/docs) and the sales deck (/pitch)

- **/[locale]/docs is code-owned Markdown** since 2026-11-17:
  `src/content/docs/<th|en>/<section>/<slug>.md` (frontmatter: title,
  description, section, order, updated). Sidebar order/labels live in
  `$lib/server/docs` (DOC_SECTIONS). Every instruction is verified against the
  app repo; TH and EN files share slugs and must say the same thing. The old
  CMS "docs" pages are shadowed by this route. FAQ and blog stay in the CMS.
- **/pitch** is the customer keynote (noindex, public by URL). Source =
  the Slides artifact export in `src/content/pitch/` (deck.json, deck.css,
  slides/*.html) + assets in `static/pitch/assets/<blobId>.*`. After the deck
  changes: re-export those files from the artifact (and any new /_blob assets),
  run `pnpm pitch:build`, commit `src/lib/pitch/deck.generated.ts`.
- Un-prefixed paths (`/developers`, `/docs/...`, `/pricing`) 308 to the
  visitor's locale (hooks.server.ts `unprefixedRedirectHook`).

## Customer stories

/story tells the origin + customer stories. Only REAL stories: the product
was built and dogfooded inside real operations (the production stats are
the proof). Never invent testimonials; a tenant may be named only after
their explicit consent. Owner-confirmed logo/name permission (2026-11-17) is
recorded in `src/lib/marketing/customers-data.ts` — only those companies
appear; no testimonials or metrics are attributed without separate consent.

## Tech stack (inherited from Khao Pad)

- pnpm · SvelteKit 2 + Svelte 5 · Tailwind CSS 4 + bits-ui
- Cloudflare Workers + D1 (Drizzle) + R2 + KV · Better Auth
- Paraglide JS 2.0 — `messages/{en,th}.json`; **all UI strings bilingual from
  day one** (same house rule as the product repo)
- `pnpm check` (svelte-check) is the gate; `pnpm deploy` builds + deploys

## Cloudflare resources

All on the **Codustry** account (`4becdbe083803fc00f06fdfb6d0bcc17`):

| Type | Name                           | Notes                       |
| ---- | ------------------------------ | --------------------------- |
| D1   | `tonbab-website-db`            | provisioned at first deploy |
| R2   | `tonbab-website-media`         | provisioned at first deploy |
| KV   | `tonbab-website-CONTENT_CACHE` | provisioned at first deploy |

## Languages

- `th` — Thai (**default**)
- `en` — English

Media: real app screenshots come from the live Codustry workspace on
app.tonbab.com; hero/illustration imagery is generated via Higgsfield.
