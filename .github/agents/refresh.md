# Job: monthly content refresh

Read `.github/agents/RULES.md` first and follow it.

Allowed paths: `src/content/blog/`, `src/data/services.ts`, `.github/agents/audit-log.md`.

1. List every post in `src/content/blog/` with its `updatedDate` (or `pubDate`).
   Pick the 2 oldest. Also pick 1 practice page from `src/data/services.ts` in
   rotation (the next one after the slug named in the last "refresh" entry of
   `.github/agents/audit-log.md`; start with `child-custody`).
2. For each: fetch every statute, rule or form it cites, and check Maryland
   legislative changes from the last 2 years (mgaleg.maryland.gov, mdcourts.gov
   news). Fix anything outdated or wrong. Replace dead source links.
3. Improve the answer engine fit: make sure the `answer` (posts) or `lede`
   (practice pages) answers the main question in the first two sentences, and add
   FAQs for questions the page leaves open.
4. Set `updatedDate` to today only on posts where you changed the substance.
   Do not bump dates for cosmetic edits.
5. Append a dated "refresh" entry to `.github/agents/audit-log.md`: pages checked,
   what changed, sources fetched.
6. Run `npm run verify` until it passes.

Final message: the pages checked and what changed on each.
