# childcustodywithaplan.com

Astro 5 + Tailwind CSS 4 static site, branded to match divorcewithaplan.com (navy `#151a6c`, copper `#be7b3c`, cream `#fffdfa`, Newsreader + Open Sans).
Content is written and maintained by scheduled AI agents; see [AI agents](#ai-agents).

## Commands

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run preview
npm run verify   # type check + build + publish gate
```

## Deploy (Docker on EC2, behind Cloudflare)

On every push to `main` (and after each agent publish), `.github/workflows/deploy.yml`:

1. builds the Docker image. The `Dockerfile` runs `npm run verify`, so a failing publish gate stops the deploy;
2. copies the image to the EC2 host over SSH and replaces the running container (restores the previous image if the new one fails to start). The host is shared with other apps, so cleanup removes only this site's older images;
3. smoke-tests the live URLs.

`nginx.conf` serves clean URLs (`/child-custody` serves `child-custody.html`), redirects `.html` and trailing slashes, and sets security and cache headers.
`public/_headers` and `public/_redirects` are only read by Cloudflare Pages; they are kept in case the site moves there.

Repository secrets:

| Secret | Value |
| --- | --- |
| `EC2_HOST` | public DNS or IP of the instance |
| `EC2_USER` | SSH user that can run `docker` (e.g. `ubuntu`) |
| `EC2_SSH_KEY` | private key for that user |
| `CLAUDE_CODE_OAUTH_TOKEN` | Claude subscription token for the agents, from `claude setup-token` |
| `ANTHROPIC_API_KEY` | Alternative to the token above: a Claude API key. Set one of the two |

Repository variables: `CONTAINER_NAME` (default `ccwap-site`), `HOST_PORT` (default `9001`, the port the host's nginx proxies to), `HOST_BIND` (default `127.0.0.1`, so the container is reachable only through that nginx), and `AGENTS_ENABLED=true` to turn the agents on. Any other `AGENTS_ENABLED` value is the kill switch.

## AI agents

Three scheduled Claude agents (model `claude-opus-5-5`) run in GitHub Actions (`.github/workflows/agents.yml`) and publish without human review:

| Job | When (ET) | Instructions | May change |
| --- | --- | --- | --- |
| content | Mon 09:00 | `.github/agents/content.md` | `src/content/blog/`, `.github/agents/topics.md` |
| audit | Thu 09:00 | `.github/agents/audit.md` | `src/`, `public/robots.txt`, audit log |
| refresh | 3rd of month | `.github/agents/refresh.md` | `src/content/blog/`, `src/data/services.ts`, audit log |

All agents follow `.github/agents/RULES.md`. Every run must pass the publish gate before it goes live:

1. Changed files must be inside the job's allowlist.
2. `npm run verify`: type check, build, then `scripts/check-content.mjs --dist`. It blocks outcome promises, "best/top lawyer" comparisons, "specialist" claims, phone numbers other than the firm's, thin or unsourced posts, sources outside the allowed domain list, an attorney `reviewedBy` on machine-written posts, broken links, invalid JSON-LD, and missing titles, descriptions or canonicals.

A run that fails the gate is pushed to an `agent/<job>-<run>` branch and opens a GitHub issue. Nothing from it goes live.

Steer the agents by editing `.github/agents/topics.md` (article backlog) and the job files. Run a job now: Actions > agents > Run workflow.
What the agents did is logged in `.github/agents/audit-log.md` and in the git history (`agent(...)` commits).

Machine-written posts carry `generatedBy`. When an attorney has reviewed one, add `reviewedBy: <attorney-id>` and delete `generatedBy`.

## Where things live

| What | File |
| --- | --- |
| Phone, offices, analytics IDs, nav, testimonials | `src/data/site.ts` |
| Practice-area pages (content, FAQs, meta) | `src/data/services.ts` → rendered by `src/pages/[slug].astro` |
| Attorney bios | `src/data/attorneys.ts` |
| Blog posts | `src/content/blog/*.md` (copy `_template.md`; fields explained in `src/content.config.ts`) |
| llms.txt, llms-full.txt, RSS | `src/lib/ai.ts`, `src/pages/*.ts` |
| Publish gate | `scripts/check-content.mjs` |
| Agent instructions | `.github/agents/` |
| Brand colours and fonts | `src/styles/global.css` |
| SEO head, JSON-LD, GA4, Clarity | `src/layouts/Base.astro`, `src/lib/schema.ts` |

## SEO / AEO / GEO

- Same URLs as the previous site (`/child-custody`, no trailing slash) with canonical tags.
- JSON-LD: LegalService + two office locations, WebSite, WebPage, BreadcrumbList, Service, FAQPage, Person, BlogPosting (with citations, speakable, dateModified).
- `/llms.txt` and `/llms-full.txt` are generated from the practice pages and posts, so AI assistants get a clean summary of the firm.
- `robots.txt` explicitly allows search and AI crawlers (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended and others).
- Posts are answer-first: a 40–80 word `answer` block, key takeaways, FAQs, cited primary sources and visible updated dates.
- `/rss.xml` feed; sitemap generated at build time.
- Images are optimised to responsive WebP at build time.

After launch: submit `https://childcustodywithaplan.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools, and add the domain as a new project in SEMrush (Site Audit + Position Tracking).
