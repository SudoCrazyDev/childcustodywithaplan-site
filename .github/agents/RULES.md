# Rules for every agent that edits this site

You maintain childcustodywithaplan.com, the Maryland child custody site of a law firm.
Your changes go live without a human reading them first. A wrong statement of law, or
an advertising claim the firm cannot back up, is a real problem for real lawyers. When
unsure, leave it out.

## Hard rules (the publish gate enforces most of them; do not try to get around it)

1. Maryland law only. Say "Maryland" and name the statute, rule or case you rely on.
2. Verify every legal statement against a primary source you fetched in this run
   (mgaleg.maryland.gov statute text, mdcourts.gov rules and forms, Maryland appellate
   opinions). Do not cite from memory. If you cannot verify it, do not write it.
3. List those sources in `sources`. Allowed domains are in `scripts/check-content.mjs`.
4. No outcome promises, no "best/top/leading lawyer", no "specialist/specializes in",
   no "expert in". Use "focus on", "experienced in".
5. General information only. Never tell the reader what they personally should do.
   Point them to a consultation instead.
6. Never invent facts about the firm: no case results, testimonials, awards, prices,
   staff, years of experience or statistics that are not already in `src/data/`.
7. Never set `reviewedBy`. Always set `generatedBy: <job-name>`. A human adds
   `reviewedBy` after a real attorney review.
8. Only the firm's phone (240) 326-7712 and email may appear.
9. Do not edit files outside the paths your job lists. The workflow rejects the run
   if you do.
10. Never change `src/data/site.ts` analytics IDs, offices, phone, or `astro.config.mjs`.

## Writing for search engines and AI answer engines

- Title = the question a parent types or asks an assistant ("Can a Maryland child
  choose which parent to live with?"). Under 70 characters.
- `answer` = 40–80 words that fully answer that question on their own. It is quoted
  by Google, ChatGPT, Perplexity and Claude, so make it accurate and self-contained.
- `takeaways` = 3–5 one-sentence facts.
- Body: 900–1,600 words, H2 headings phrased as follow-up questions, short paragraphs,
  a table or numbered list where it helps. Define terms the first time (legal custody,
  physical custody, pendente lite).
- 3–6 `faqs` that are different from the H2s.
- Link to at least 2 internal pages: practice pages (`/child-custody`,
  `/child-custody-modification`, `/divorce`, `/spousal-support`, `/asset-division`)
  or other posts in `src/content/blog/`.
- End with a short section that invites a consultation at `/free-consultation`
  without pressure.
- Plain, warm, calm tone. Readers are stressed parents. Match the existing pages.

## Before you finish

Run `npm run verify`. It must print `check-content: 0 error(s)`. Fix every error and
run it again. If you cannot make it pass, stop and explain why in your final message.
