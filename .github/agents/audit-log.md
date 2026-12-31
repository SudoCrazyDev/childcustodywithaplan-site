# Agent audit log

Agents append dated entries here. Newest at the bottom.

## 2026-12-21 — weekly SEO / AEO audit

**Checked**
- `npm run verify`: passed before and after changes (`check-content: 0 error(s)`).
- Live site: `/`, `/child-custody`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, a blog post, `http://` and `https://www.`.
- Built HTML in `dist/` (20 pages): title/description length, FAQ sections, practice-page ledes,
  JSON-LD (`dateModified`, `author`, `areaServed`, `@id` references), image `alt`/`width`/`height`,
  inbound internal links.
- Titles all ≤ 62 characters and descriptions ≤ 160. All JSON-LD parses and every `@id` reference resolves.

**Fixed**
1. Footer bar-association badges (on every page) had no `width`; added `width="84"` (280×160 source at 48px tall) to stop layout shift.
2. WebPage JSON-LD on every page had no `author`/`publisher`; both now point at `/#organization`.
3. The blog post had 1 inbound link (from `/blog` only). Practice pages now show a "Related articles" sidebar
   listing up to 4 posts whose `category` matches the page, so `/child-custody` links to it and new posts get linked automatically.
4. Wording that reads as a specialist claim (MRPC 19-307.4) on practice pages: "specialized expertise" (High Net Worth Divorce
   blurb and lede) and "specialized knowledge" (Business Divorce lede) became "focus" wording. `scripts/check-content.mjs` does not
   scan `src/data/`, which is why the gate missed them.
5. `/child-custody` lede did not say what the page is and who it is for in its first two sentences; rewritten to say the firm
   represents mothers and fathers in Maryland custody cases from Rockville and Baltimore, including separating, divorcing and
   never-married parents. No statement of law added.

**Left for a human**
- **URGENT: the live site is down in a redirect loop.** Every HTTPS URL returns `301` to itself
  (`https://childcustodywithaplan.com/` → `Location: https://childcustodywithaplan.com/`), via Cloudflare. The container's
  `nginx.conf` never redirects to HTTPS on the bare domain, so the loop is almost certainly the host nginx redirecting HTTP→HTTPS
  while Cloudflare's SSL mode is "Flexible" (Cloudflare → origin over HTTP). Fix: set Cloudflare SSL/TLS to "Full" or
  "Full (strict)", or remove the HTTP→HTTPS redirect from the host's nginx server block for this domain. Off limits for agents.
  Could not compare the live robots.txt, llms.txt or sitemap with the build until this is fixed.
- `https://www.childcustodywithaplan.com/` returns `404` from Cloudflare. The container would 301 www to the bare domain, but the
  request does not reach it: check the DNS record for `www` and the host nginx `server_name`.
- Practice and static pages have no `dateModified` in JSON-LD. There is no truthful source for the date in `src/data/services.ts`;
  a human could add an `updated` field per service (and pass it to the WebPage node) when the content is next reviewed.
- Home page has no FAQ section. Adding one needs legal answers verified against primary sources; better done by the content job.
- Other ledes still lead with marketing rather than "what and who" (Divorce, Professionals). Left as-is to keep edits small.
- `check-content.mjs` could also scan `src/data/*.ts` for banned wording. Not changed here: the gate is not this job's to edit.
- Custody Modification page says "the strategy to succeed"; worth an attorney's look as a possible implied outcome.

## 2026-12-24 — weekly SEO / AEO audit

**Checked**
- `npm run verify`: passed before and after changes (`check-content: 0 error(s)`).
- Live site: `/`, `/child-custody`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, a blog post, `http://` and `https://www.`.
  The redirect loop logged on 2026-12-21 is fixed: every URL returns `200`, and `http://` makes one `301` to `https://`.
  Live `robots.txt` and `llms.txt` match the build; the live sitemap lists the same 19 URLs (only `lastmod` differs).
- Built HTML in `dist/` (21 pages): title/description length, FAQ sections, practice-page ledes, JSON-LD
  (`dateModified`, `author`, `areaServed`, `@id` references), image `alt`/`width`/`height`, inbound internal links.
  All images have `alt`, `width` and `height`; all JSON-LD parses and every `@id` reference resolves; both blog posts
  have 3 inbound links.

**Fixed**
1. `/blog/legal-vs-physical-custody-maryland` title was 65 characters; now "How Do Legal and Physical Custody Differ in
   Maryland?" (53). URL unchanged.
2. `/divorce` lede led with marketing; it now says the firm represents spouses in contested and uncontested Maryland
   divorces from Rockville and Baltimore. No statement of law added.
3. `/divorce-lawyer-for-professionals` lede now says who the page is for (physicians, attorneys, executives, business
   owners divorcing in Maryland) in the first sentence.
4. Same page: "can overwhelm attorneys without specialized experience" (reads as a specialist claim, MRPC 19-307.4)
   became "call for careful financial analysis".
5. `/child-custody-modification`: "strategy to succeed" (implied outcome, flagged last week) became "strategy the
   request calls for".

**Left for a human**
- **`https://www.childcustodywithaplan.com/` serves a different app** (page title "Divorce with a Plan — Finance
  Platform"), not this site and not a redirect. The host nginx is routing `www` to another app's server block. Fix: add
  `www.childcustodywithaplan.com` to this site's `server_name` (or a 301 to the bare domain). Off limits for agents.
- Practice and static pages still have no `dateModified` in JSON-LD (no truthful date source in `src/data/services.ts`;
  see 2026-12-21 entry).
- Home page has no FAQ section; needs verified legal answers, better done by the content job.
- `/asset-division` still has outcome-leaning wording: "fight to make sure that fairness works in your favor" (lede),
  "fight to make sure the division ... is truly fair to you" (description), "make sure you receive your fair share".
  Worth an attorney's look; not changed to keep this run to 5 edits.
- `/child-custody-modification` lede ("Life changes. ...") does not say who the page is for until later; low priority.

## 2026-12-31 — weekly SEO / AEO audit

**Checked**
- `npm run verify`: passed before and after changes (`check-content: 0 error(s)`).
- Live site: `/`, `/child-custody`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`, `http://` and
  `https://www.`. All return `200` with no redirects; `http://` makes one `301` to `https://`. Live `robots.txt` and
  `llms.txt` are identical to the build, and the live sitemap lists the same URLs as `dist/`.
- Built HTML in `dist/` (22 pages): title/description length, FAQ sections, practice-page ledes, JSON-LD
  (`dateModified`, `author`, `areaServed`, `@id` references), image `alt`/`width`/`height`, inbound internal links.
  All titles ≤ 62 characters and descriptions ≤ 160. All images have `alt`, `width` and `height`. All JSON-LD parses
  and every `@id` reference resolves. All three blog posts have 3 or more inbound links (the newest,
  `/blog/can-child-choose-which-parent-maryland`, has 3).

**Fixed** (all in `src/data/services.ts`; no statement of law added or changed; no URLs changed)
1. `/asset-division` blurb: "fight to make sure the division ... is truly fair to you" (implied outcome) now says the
   attorneys work to identify, value and present every asset.
2. `/asset-division` lede: now opens with who the page is for (Maryland spouses dividing a home, retirement accounts,
   investments or a business). "fight to make sure that fairness works in your favor" became "help you build a clear,
   well-documented case for how that property should be divided".
3. `/asset-division` hidden-assets callout: heading "We Find What Others Miss" (comparative claim the firm cannot back
   up) became "Tracing the Full Picture"; "make sure you receive your fair share" became "so the court can divide it on
   accurate numbers".
4. `/child-custody-modification` lede now opens with who it is for (parents seeking or responding to a change to a
   Maryland custody order) instead of "Life changes."
5. `/divorces-involving-businesses`: "requires specific expertise" (reads as an expertise claim, MRPC 19-307.4) became
   "calls for careful financial and legal analysis".

**Left for a human**
- **`https://www.childcustodywithaplan.com/` still serves another app** ("Divorce with a Plan — Finance Platform").
  Needs a host nginx change (add `www` to this site's `server_name` or 301 it to the bare domain). Off limits for agents.
- Practice and static pages still have no `dateModified` in JSON-LD; there is no truthful date source in
  `src/data/services.ts` (see 2026-12-21 entry).
- Home page still has no FAQ section; it needs verified legal answers, better done by the content job.
- Remaining "fight" wording on `/child-custody` ("ready to fight for your family", sidebar "We fight for
  arrangements..."), home page and About ("We fight hard"). These describe effort rather than outcomes, so they were left;
  worth an attorney's look for tone.
- `/divorces-involving-businesses` sidebar says "Business valuation disputes are won or lost at the strategy stage";
  `/divorce-lawyer-for-professionals` says "We protect your reputation with employers, boards, and licensing
  authorities", which could read as a promise. Worth an attorney's look.
