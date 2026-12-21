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
