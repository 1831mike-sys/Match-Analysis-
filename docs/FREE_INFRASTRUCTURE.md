# Free infrastructure

This is the single source of truth for what this project actually
costs ($0) and what that buys. Every number below was checked against
the provider's own current documentation on **3 December 2026** (see
source links). Free-tier terms change — re-verify before relying on a
number that looks stale, and update this file when you do.

**Core rule enforced throughout the codebase:** when a free allowance
is exhausted, the affected feature pauses or queues. Nothing here
silently falls back to a paid plan or paid API. See
`packages/database/src/processing_provider.py`'s `NoProviderAvailable`
class for where this is enforced in code for the processing pipeline.

---

## GitHub

**Purpose:** source code, version history, documentation, CI (lint,
type-check, tests, config validation).

**Free allowance:**
- Actions minutes on **public** repositories: free, with no published
  monthly cap for standard GitHub-hosted runners.
- Actions minutes on **private** repositories (Free plan): no minute
  count is published directly; GitHub states **$12 USD of included
  compute usage per month**. At the standard Linux 2-core rate
  ($0.006/minute) that is roughly **2,000 minutes/month** — this is our
  own calculation from their published rate, not a number GitHub states
  directly.
- Artifact + Package storage: 500MB combined.
- Actions cache: 10GB per repository.

**Restrictions:** GitHub Actions must only run short jobs (tests,
builds, linting). It is explicitly **not** used as a video-processing
worker in this project — a workflow cannot run long enough or host a
persistent service without violating the spirit (and likely the
minute budget) of the Free plan.

**What happens when exhausted:** private-repo Actions minutes stop
running until the next billing cycle; the repo stays fully usable via
git, just without CI until minutes reset. Keeping the repo **public**
avoids this limit entirely for Actions (but see the separate
"private data" note below — never commit secrets regardless).

**Source:** [GitHub Actions billing docs](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

---

## Netlify

**Purpose:** hosting the built frontend, auto-deployed from GitHub;
lightweight serverless functions for short API requests.

**Free allowance:** Netlify's Free plan uses a **300 monthly credits**
model (replacing the old separate "build minutes / bandwidth /
function invocations" meters). Credits cover production deploys,
compute, form submissions, bandwidth and web requests together.
Netlify's pricing page does not publish a direct minutes/GB/invocation
conversion for the Free plan.
- Concurrent builds: 1.
- Function and Edge Function log retention: 24 hours.

**Restrictions:** Netlify Functions must stay short-lived and
stateless — no continuous video decoding, no GPU inference, no
livestream relaying. Netlify is the hosting + thin-API layer only.

**What happens when exhausted:** per Netlify, sites **pause until the
next billing cycle** once the credit limit is hit — there is no
automatic overage charge on the Free plan.

**Source:** [Netlify pricing](https://www.netlify.com/pricing/)

---

## Supabase

**Purpose:** PostgreSQL database (teams, matches, detections, tracking
identities, OCR observations, tactical patterns, evidence) plus limited
file storage for representative evidence frames/clips — **not** full
match recordings.

**Free allowance:**
- Database size: **500MB** per project.
- File storage: **1GB**, 50MB max file size.
- Bandwidth/egress: **5GB** egress + 5GB cached egress per month.
- Edge Function invocations: 500,000/month included.
- Realtime: 200 concurrent peak connections, 2M messages/month.
- Up to 2 active free projects per account.

**Restrictions:** **free projects pause after 7 days of inactivity**
and must be manually resumed from the dashboard. Design around this —
e.g. a scheduled lightweight ping, or simply accept that a long gap
between events means a manual "resume project" click before the next
competition.

**Why this shapes the schema:** this is exactly why
`database/migrations/0001_init.sql` stores `storage_path` references
and derived observations (bounding boxes, OCR text, trajectory points)
rather than raw video, and why `video_segments.storage_path` points at
object storage instead of a database blob column. At 500MB of database
and 1GB of file storage, the project must be deliberate about keeping
only *selected evidence* (key frames, short clips backing a specific
claim) rather than full-resolution recordings of every match.

**What happens when exhausted:** writes fail once the 500MB database
cap is hit; the app must surface this clearly rather than silently
dropping data (tracked as a Milestone 2 testing item). A paused
project (inactivity) simply stops responding until resumed manually —
no data loss, no charge.

**Source:** [Supabase pricing](https://supabase.com/pricing)

---

## Hugging Face Spaces (ZeroGPU) — the binding constraint

**Purpose:** remote GPU compute for the detection, tracking and OCR
workers, and for running the tactical-analysis language model.

**Free allowance (the number that shapes this entire project):**
- Free personal accounts get **5 minutes of GPU time per day**, reset
  24 hours after first use.
- Free accounts can host a maximum of **2 ZeroGPU Spaces**.
- ZeroGPU currently provisions NVIDIA RTX Pro 6000 Blackwell GPUs
  (shared, dynamically allocated) — not a dedicated always-on GPU.
- ZeroGPU Spaces are **only compatible with the Gradio SDK** today,
  which constrains how a worker must be built if it hosts on ZeroGPU.
- No auto-billing on the free tier: unlike PRO accounts (which can
  spend pre-paid credits beyond quota), a free account simply **cannot
  exceed its 5-minute daily quota** — there is nothing to accidentally
  overspend.

**What this actually means for the product:** 5 minutes/day of GPU
time is nowhere near enough for continuous, real-time robot tracking
across a live multi-hour tournament. This project is honest about that
constraint rather than pretending otherwise:
- Processing is **segment-based and queued** (see `docs/DATA_FLOW.md`),
  not live frame-by-frame during the match.
- A full tournament's footage is processed **incrementally, after the
  fact**, across however many days it takes to fit inside 5
  minutes/day — potentially several days for a large event.
- Where possible, OCR and simpler steps run on **CPU-based** free
  Spaces instead, reserving the scarce GPU minutes for
  detection/tracking, which need it most.
- "Live Video" in the app shows a real-time preview and connection
  status; it does **not** promise real-time AI analysis overlay. That
  only becomes possible well after free-GPU constraints are revisited
  (e.g. if the team later has access to paid compute, which is
  explicitly out of scope for this $0 build).

**What happens when exhausted:** jobs stay queued (`waiting` status)
until the next day's quota resets. The app must show this plainly in
the processing queue UI rather than appearing to hang.

**Source:** [Hugging Face ZeroGPU docs](https://huggingface.co/docs/hub/spaces-zerogpu)

---

## YouTube Data API / YouTube livestream input

**Purpose:** letting a user paste a YouTube livestream URL for preview,
and (within what's actually permitted) as a secondary data source.

**What YouTube's Developer Policies actually allow:**
- Downloading, caching, or storing YouTube audiovisual content requires
  YouTube's **prior written approval** (Developer Policies §III.E.1.a).
- Accessing content through anything other than the official API is
  prohibited (§III.I.14), and scraping YouTube is separately prohibited
  (§III.E.6).
- API **data** (not video) retrieved as "Non-Authorized Data" may only
  be cached temporarily and must be refreshed/deleted within 30 days.

**What this means concretely:** there is no permitted way to pull
frame-level video data out of an arbitrary YouTube livestream URL for
our computer-vision pipeline. The YouTube integration in this app is,
honestly:
1. URL validation and the **official embedded player**, for a human to
   watch alongside the dashboard.
2. Metadata via the YouTube Data API (title, start time, live status)
   within its own quota and the 30-day non-authorized-data cache limit.
3. **Not** a source of frames for detection/tracking/OCR. Real
   analysis requires either a direct camera feed (see
   `docs/VIDEO_INPUTS.md`) or a recording uploaded after the match.

This is reflected directly in the Live Video screen's on-page notice —
see `apps/web/src/pages/LiveVideo.tsx`.

**Source:** [YouTube API Services Developer Policies](https://developers.google.com/youtube/terms/developer-policies)

---

## Google Colab — deliberately not used as infrastructure

Colab is not part of this architecture. Google's own terms prohibit
using its managed runtimes for things like running a persistent web
server or media-serving backend, and GPU/runtime availability on the
free tier is not guaranteed session-to-session. Using Colab as an
always-on processing backend would both violate its acceptable-use
terms and be unreliable even if it didn't. Hugging Face Spaces is used
instead because Spaces are explicitly designed to be hosted,
addressable services.

---

## Cost-protection mechanisms in this codebase

- `PROCESSING_KILL_SWITCH` env var (see `.env.example`) — when `true`,
  no new jobs are queued to any provider, full stop.
- `ProcessingProvider.check_availability()` (see
  `packages/database/src/processing_provider.py`) must check **actual
  remaining free quota**, not just reachability, before a job is
  submitted.
- `NoProviderAvailable` is the explicit null-object fallback — jobs
  stay in `waiting` status rather than being silently routed anywhere
  else.
- The Dashboard surfaces free-allowance/usage status for every
  provider (`InfrastructureStatus` in `apps/web/src/lib/types.ts`) so
  a human always sees the real state, not just "processing…" forever.

## What to do when you hit a real limit

Re-read this file, re-verify the provider's current terms (they
change), and decide deliberately whether to: wait for reset, reduce
scope (e.g. process fewer segments per match), or accept slower
turnaround. Do not add a paid fallback without treating that as a
deliberate, separate decision outside this project's stated $0 budget.
