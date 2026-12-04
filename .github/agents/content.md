# Job: weekly article

Read `.github/agents/RULES.md` first and follow it.

Allowed paths: `src/content/blog/`, `.github/agents/topics.md`.

1. Read `.github/agents/topics.md` and every file in `src/content/blog/` so you
   know what is already covered.
2. Pick one topic. Prefer the first unchecked item in `topics.md`. If the list
   is empty, use web search to find questions Maryland parents ask about child
   custody (Google "People also ask", Reddit r/Maryland and r/custody threads,
   Maryland People's Law Library). Choose one the site does not answer yet.
   Add 5 new candidate topics to the bottom of `topics.md`.
3. Research it. Fetch the primary sources (statute text on mgaleg.maryland.gov,
   court rules and forms on mdcourts.gov). Note the exact section numbers.
4. Copy `src/content/blog/_template.md` to `src/content/blog/<slug>.md`, where the
   slug is the question in 3–7 lowercase words. Set `draft: false`,
   `pubDate` to today, `generatedBy: content-agent`. Write the post.
5. Add one link to the new post from one older related post, if one exists, and
   set that post's `updatedDate` to today.
6. Tick the topic in `topics.md` (`- [x]`) with the slug.
7. Run `npm run verify` until it passes.

Final message: the title, the slug, and the sources you used.
