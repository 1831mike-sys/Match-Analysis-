# GitHub setup

## Repository

This project lives at `1831mike-sys/match-analysis-` (created by the
project owner directly on GitHub; Claude cannot create repositories on
someone else's account from this environment — see note below).

## Branches

- `main` — stable, deployable. Netlify auto-deploys from this branch.
- Feature branches (`feature/<short-description>`) for anything
  non-trivial; merge via pull request once CI passes.

## GitHub Actions (already in this repo)

- `.github/workflows/ci.yml` — type-checks, lints, and builds the
  frontend; validates `netlify.toml` and confirms `.env` was never
  committed.
- `.github/workflows/tests.yml` — runs frontend tests and (once they
  exist) each Python worker's test suite.
- `.github/workflows/dependency-check.yml` — weekly `npm audit`.

All three are test/validation only, by design — see
`docs/FREE_INFRASTRUCTURE.md` on why Actions must never become a
video-processing worker.

## Connecting Netlify (deployment)

See `docs/NETLIFY_DEPLOYMENT.md` for the full walkthrough. In short:
Netlify's GitHub integration watches this repo and rebuilds on every
push to `main`, with pull-request preview deploys where enabled.

## If GitHub authentication isn't available to an automated agent

An agent (Claude or otherwise) acting on this repo needs an explicit
grant of push access from the repository owner/organization — it
cannot create that access for itself. If you see a message like
"Claude doesn't have GitHub access ... for your organization," the fix
is one of:
1. An org admin installs the Claude GitHub App at
   https://github.com/apps/claude/installations/select_target, or
2. Reconnect GitHub from claude.ai settings to re-link an existing
   installation:
   https://claude.ai/customize/connectors?auth_start=github&auth_start_force=1

Never paste a personal access token into chat or into source code —
grant access through the above flows instead.

## Secrets

Never commit `.env`. Real secrets (Supabase service role key, Hugging
Face token, YouTube API key) are set as environment variables in
Netlify's dashboard (see `docs/NETLIFY_DEPLOYMENT.md`) and, for GitHub
Actions if ever needed, as repository secrets under **Settings → Secrets
and variables → Actions** — never committed to the repo itself.
