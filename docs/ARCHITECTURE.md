# Architecture

## Layers and why each one is where it is

```
GITHUB  →  source of truth, CI (tests only)
   |
   v
NETLIFY  →  hosts the built frontend + thin API functions
   |
   v
VIDEO INPUT (direct camera | YouTube preview)
   |
   v
VIDEO INGESTION  →  segments footage, writes to object storage, enqueues jobs
   |
   v
PROCESSING QUEUE (Supabase-backed: processing_jobs table)
   |
   v
DETECTION → TRACKING → OCR   (remote workers, run against free GPU/CPU quota)
   |
   v
BEHAVIOUR ANALYSIS  →  turns verified observations into measured statistics
   |
   v
TACTICAL AI  →  interprets statistics into prose, never calculates them itself
   |
   v
SUPABASE (PostgreSQL)  →  durable storage of every layer's output
   |
   v
NETLIFY-HOSTED DASHBOARD  →  reads from Supabase, shows status + profiles
```

### Why Netlify Functions are not the compute layer

Netlify Functions are billed/limited per-invocation and have short
execution-time ceilings appropriate to API requests, not video
decoding or model inference (see `docs/FREE_INFRASTRUCTURE.md`).
Putting CV work here would either time out constantly or burn through
the Free plan's monthly credits in hours. Netlify's job in this
architecture is: serve the built frontend, and answer short read/write
requests against Supabase (e.g. `queue-status`, job submission
triggers) — see `apps/api/netlify/functions/`.

### Why the processing queue is database-backed, not a separate message queue

A free, managed message queue with no cost risk is harder to source
reliably than a Postgres table with row-level status and retry counts
— and Supabase is already in the stack. `processing_jobs` (see
`database/migrations/0001_init.sql`) serves as the queue: workers poll
for `status = 'queued'` rows, claim one (set `status = 'processing'`),
and update it to `completed`/`failed`/`needs_verification` when done.
This also means job state survives a worker crashing or a free-tier
Space going to sleep mid-job — nothing is lost, it just sits as
`processing` until a retry policy (Milestone 3) notices and requeues
it.

### Why detection/tracking/OCR/behaviour/tactical-analysis are separate workers

Each has a different compute profile:
- Detection and tracking need GPU and are the most expensive in terms
  of the scarce 5-minutes/day Hugging Face ZeroGPU quota.
- OCR can run on CPU and should not compete for GPU minutes.
- Behaviour analysis is pure computation over already-stored
  structured data (trajectories, detections) — no GPU, no model
  inference at all, just statistics.
- Tactical analysis is a language-model interpretation step over
  already-computed statistics — a different kind of model entirely,
  and must never be asked to also "watch" raw video or compute numbers
  itself (see `workers/tactical-analysis/README.md`).

Keeping them separate means each can be throttled, retried, or
swapped to a different free provider independently — see the
`ProcessingProvider` interface in
`packages/database/src/processing_provider.py`.

### Identity model: detection ID ≠ tracking ID ≠ verified team

This separation (detailed in `docs/TRACKING.md` and encoded directly
in the schema via `tracking_identities` vs.
`team_identity_verifications`) exists because conflating "a box the
detector found" with "a persistent object across frames" with "robot
number 1831M" is where naive implementations silently produce
confidently wrong team profiles. Every step up that chain carries its
own confidence value and evidence reference.

## Provider interfaces

`packages/database/src/processing_provider.py` defines
`ProcessingProvider`, so adding a new free compute backend means
writing one class, not touching the queue, schema, or frontend. The
same pattern should be followed for object storage and video input
adapters as those are built out in later milestones (see
`workers/video-ingestion/README.md`).

## Frontend

React + TypeScript + Vite + Tailwind, structured as:
- `apps/web/src/pages/` — one file per nav item.
- `apps/web/src/lib/sampleData.ts` — synthetic, clearly labelled
  placeholder data shown whenever Supabase isn't configured, so the
  whole app is explorable with `npm install && npm run dev` before any
  external service is connected.
- `apps/web/src/lib/supabase.ts` — the real data path, gated behind
  `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` being set.

## Monorepo layout

See the root `README.md` documentation index; the directory structure
itself follows the spec's `apps/ workers/ packages/ database/ models/
tests/ docs/ .github/` layout.
