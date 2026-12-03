# Testing

## What's tested today (Milestone 1)

- `npm run typecheck` / `npm run lint` / `npm run build` for the
  frontend (`apps/web`), run automatically by `.github/workflows/ci.yml`
  on every push and pull request.
- `.github/workflows/tests.yml` runs frontend tests (`vitest`, currently
  no test files yet — see below) and, per-worker, Python tests once
  each worker has a `requirements.txt`/`tests/` directory.
- `.github/workflows/dependency-check.yml` runs `npm audit` weekly.

## What's planned, by milestone

| Area | What's measured | Milestone |
|---|---|---|
| Video ingestion | segment creation correctness, timestamp integrity | 3 |
| YouTube URL validation | accepted/rejected URL formats | 3 (partially done — see `apps/web/src/pages/LiveVideo.tsx`) |
| Direct camera connection | reconnection/disconnection handling | 3 |
| Robot detection | precision/recall against a hand-labelled validation set | 4 |
| Tracking persistence | ID continuity across frames, identity-switch rate | 5 |
| OCR recognition | accuracy against known rosters | 6 |
| Match association | correct team ↔ match linkage | 6 |
| Database updates | writes under concurrent job completion | throughout |
| Behaviour recognition | pattern-confidence thresholds behave as documented | 7 |
| Tactical analysis | evidence citations trace back to real matches | 8 |
| Deployment | `docs/NETLIFY_DEPLOYMENT.md` verification steps | 1 (see above) |

## Rules for all of the above

- **No invented accuracy numbers.** A precision/recall/accuracy figure
  only appears in this repo once it has actually been measured against
  real or clearly-labelled synthetic validation data, with the
  measurement method documented alongside it.
- **No fake team profiles presented as real.** Synthetic data
  (`apps/web/src/lib/sampleData.ts`, `database/seeds/sample_data.sql`)
  is for interface testing only and is labelled as such everywhere it
  appears (`<SampleDataBanner />`). It must never be mistaken for real
  competition intelligence.

## Running tests locally

```bash
cd apps/web
npm install
npm run typecheck
npm run lint
npm run build
npm test        # vitest — add test files under apps/web/src/**/*.test.tsx
```

## Known limitations (kept current)

- No computer-vision workers exist yet (Milestones 4–8) — the frontend
  currently renders sample/placeholder data by design, clearly
  labelled.
- No real accuracy figures exist yet because no model has been run
  against real footage yet.
- YouTube live-frame analysis is not possible under YouTube's terms —
  see `docs/VIDEO_INPUTS.md`. This is a permanent limitation, not a
  "not implemented yet" one.
- Free-GPU quota (5 min/day) means even once detection/tracking exist,
  turnaround for a full tournament will be measured in days, not
  minutes — see `docs/FREE_INFRASTRUCTURE.md`.
