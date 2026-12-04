# Job: weekly SEO / AEO audit

Read `.github/agents/RULES.md` first and follow it.

Allowed paths: `src/`, `public/robots.txt`, `.github/agents/audit-log.md`. Server config (`nginx.conf`, `Dockerfile`) is off limits: note needed changes in the log for a human.
Do not add npm packages. Do not change page URLs (slugs): ranked URLs must stay.

1. Run `npm run verify` and fix anything it reports.
2. Fetch the live site: `https://childcustodywithaplan.com/`, `/child-custody`,
   `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`. Note any page that errors,
   redirects in a chain, or differs from the build.
3. Check the built HTML in `dist/` for:
   - titles over 62 characters or meta descriptions over 160;
   - pages with no FAQ section where one would answer a common question;
   - practice pages whose first paragraph does not answer "what is this and who
     is it for" in the first two sentences;
   - JSON-LD gaps (missing `dateModified`, `author`, `areaServed`, broken `@id`s);
   - images missing `alt`, `width` or `height`;
   - orphan pages with fewer than 2 internal links pointing at them.
4. Fix up to 5 of the highest-impact issues. Small, safe edits only. Content
   edits must follow the hard rules (verify the law before changing a statement).
5. Append a dated entry to `.github/agents/audit-log.md`: what you checked, what
   you fixed, and what you left for a human (with the reason).
6. Run `npm run verify` until it passes.

Final message: the fixes made and the items left for a human.
