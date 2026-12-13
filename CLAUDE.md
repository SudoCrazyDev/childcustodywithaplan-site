# childcustodywithaplan.com

Astro 5 + Tailwind 4 static site for a Maryland child custody law firm. Scheduled
Claude agents write and maintain the content. `README.md` has the full detail; this
file is what you need before changing anything.

This repository is **public**. Never commit hostnames, IPs, keys, tokens or `.env` files.

## Commands

```bash
npm ci
npm run dev       # http://localhost:4321
npm run verify    # type check + build + publish gate; must pass before any push
```

`npm run verify` is the same gate the Docker build runs. If it fails locally, the
deploy fails.

## Pushing to `main` deploys

There is no `master` branch. Every push to `main` runs `.github/workflows/deploy.yml`,
which rebuilds the image and replaces the live container. That includes docs-only
commits. The swap takes the site down for a few seconds.

## Where the site runs

- A shared EC2 host that also runs the firm's portal, accounting and other apps.
- Container `ccwap-site`, published on `127.0.0.1:9001`. The host's nginx owns ports
  80/443 and proxies `childcustodywithaplan.com` to that port. Cloudflare sits in front.
- The host address is in the `EC2_HOST` repository secret. SSH uses the same host, user
  and key as the `josephialaw-lead-tracker` project; get them from there, not from here.

Rules for the shared host:

- Never run anything host-wide from this repo: no `docker system prune`,
  `docker image prune -a`, or commands that touch containers other than `ccwap-site`.
  The deploy removes only old `ccwap-site` images.
- Keep the container bound to `127.0.0.1`. Port 80 on the host is taken.
- `site-3ae1be6d-047` (stopped) is the previous site, created by Cortex Hub. It is the
  rollback: stop `ccwap-site`, start that container. It also holds port 9001 if it is
  ever started or recreated, which makes the deploy fail with "address already in use".

## Repository settings (GitHub)

| Name | Kind | Purpose |
| --- | --- | --- |
| `EC2_HOST`, `EC2_USER`, `EC2_SSH_KEY` | secret | Deploy over SSH |
| `CLAUDE_CODE_OAUTH_TOKEN` | secret | Agents' Claude access, from `claude setup-token`. `ANTHROPIC_API_KEY` works instead |
| `AGENTS_ENABLED` | variable | `true` turns the agents on. Any other value is the kill switch |
| `HOST_PORT`, `HOST_BIND`, `CONTAINER_NAME` | variable | Optional; defaults `9001`, `127.0.0.1`, `ccwap-site` |

Manage them with `gh secret set NAME -R <owner/repo>` and `gh variable set`. Secrets are
typed or piped in by a person; do not paste them into chat or files.

## Agents

- Jobs: content (Mon), audit (Thu), refresh (3rd of month). Schedules in
  `.github/workflows/agents.yml` are UTC, so Eastern times shift an hour with daylight saving.
- Each job's instructions are in `.github/agents/<job>.md`; all follow
  `.github/agents/RULES.md`.
- Agents publish to `main` **without human review**. The only checks are the per-job
  path allowlist and `npm run verify`. A failed run is pushed to an `agent/<job>-<run>`
  branch and opens an issue.
- Legal content rules are enforced by `scripts/check-content.mjs`. Do not loosen a rule
  there to make a post pass.

## Agent dashboard

`docs/agent-dashboard.html` shows what each agent is doing now, its last and next run,
previous work, blocked runs and the topic backlog. It is one static file that reads this
repo's public GitHub data from the browser: no server, no keys, read-only. Open the file
directly, or serve `docs/` (`python3 -m http.server 4322 --directory docs`). `docs/` is
not part of the built site. GitHub allows 60 anonymous API requests an hour per network,
which the page budgets for; do not add a token field to it.

It is styled with Tailwind 4's browser build (loaded from jsDelivr) using shadcn/ui's
tokens and class recipes, written as plain HTML: shadcn's own components need React and a
build step, which this file deliberately avoids. Every button is a link to GitHub.

It reads agent names and schedules from `agents.yml` and step names from `agent-run.yml`.
If you rename a step there (`Run agent`, `Check changed paths`, `Publish to main`,
`Quarantine failed run`), update `readRun()` in the dashboard too.

## Planned, not built

`docs/marketing-agency-plan.html` proposes ten more agents and an attorney review queue
(`draft: true` on new posts). None of that exists yet. Treat the plan as a proposal, not
as a description of the repo. The plan's dashboard section describes a server-built,
sign-in-protected page; what exists is the simpler browser-only page above.

## Known gaps

- Forms fall back to opening the visitor's email app: `PUBLIC_FORM_ENDPOINT` is not set
  at build time, and the deploy workflow does not pass it in.
