# Netlify deployment

## One-time connection (manual — do this yourself in Netlify's dashboard)

1. Sign in to Netlify, **Add new site → Import an existing project**.
2. Choose **GitHub**, authorize Netlify's GitHub App if prompted, and
   select `1831mike-sys/match-analysis-`.
3. Netlify should auto-detect the settings from `netlify.toml` at the
   repo root:
   - Base directory: `apps/web`
   - Build command: `npm install && npm run build`
   - Publish directory: `apps/web/dist`
   - Functions directory: `apps/api/netlify/functions`
4. Click **Deploy site**. The first build will fail or render with
   "sample data" banners until environment variables are set (next
   step) — that's expected.

## Environment variables

In **Site settings → Environment variables**, add (see `.env.example`
for the full list and `docs/FREE_INFRASTRUCTURE.md` for what each
service costs):

| Key | Where it's used | Notes |
|---|---|---|
| `VITE_SUPABASE_URL` | frontend build | public, safe to expose |
| `VITE_SUPABASE_ANON_KEY` | frontend build | public anon key only — never the service role key |
| `SUPABASE_URL` | Netlify Functions | server-side |
| `SUPABASE_SERVICE_ROLE_KEY` | Netlify Functions | **secret** — server-side only, never exposed to the browser |
| `HUGGINGFACE_API_TOKEN` | workers (not Netlify, but documented here for completeness) | used by remote workers, not by Netlify itself |
| `YOUTUBE_API_KEY` | future metadata lookups | optional until Milestone 3 |
| `PROCESSING_KILL_SWITCH` | workers | cost-protection switch, default `false` |

After adding variables, trigger **Deploys → Trigger deploy → Clear
cache and deploy site** so the new values are picked up.

## Build configuration reference

See `netlify.toml` at the repo root. Key points:
- SPA fallback redirect (`/* → /index.html`) so React Router's
  client-side routes work on refresh/deep link.
- `/api/*` redirects to `/.netlify/functions/:splat` so the frontend
  can call `fetch('/api/queue-status')` without knowing the Netlify
  Functions path.

## Deployment verification

After connecting and setting environment variables:
1. Open the deployed URL — the Dashboard should load without errors.
2. Visit `/database` — it should show "Connected" once Supabase vars
   are set (and the migrations in `database/migrations/` have been run
   against that project).
3. Hit `<site>/.netlify/functions/health` directly — should return
   `{"status":"ok", ...}`.
4. Push a trivial commit to `main` and confirm Netlify picks it up
   automatically without a manual upload — that automatic rebuild is
   the whole point of this integration (see project spec §2.3/§3).

## Preview deployments

Netlify's GitHub integration creates a preview deploy for each pull
request automatically once the site is connected — no extra
configuration needed beyond the initial connection above.
