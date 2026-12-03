# 1831M Team Intelligence

A cloud-based VEX Robotics AI behaviour & tactical intelligence
platform. It watches match footage, detects and tracks robots,
recognises team numbers, and builds an evidence-based profile of how
every team actually plays — playing style, autonomous behaviour,
offence, defence, endgame, strengths and weaknesses — with confidence
levels and supporting match references for every claim.

This is a separate project from the 1831M scouting dossier.

## What it is not

It is not a static demo and not a scouting dossier. It does not invent
team profiles, and it does not promise unlimited free AI compute — see
[`docs/FREE_INFRASTRUCTURE.md`](docs/FREE_INFRASTRUCTURE.md) for the
real, current limits of every free service this project relies on, and
what happens when one is exhausted (the application queues and waits;
it never silently switches to a paid API).

## Technology stack

| Layer | Technology |
|---|---|
| Source control | GitHub (this repository) — permanent home of all code, docs, schemas |
| Hosting | Netlify, auto-deployed from GitHub on every push to `main` |
| Frontend | React + TypeScript + Vite + Tailwind CSS |
| Lightweight API | Netlify Functions (short, stateless requests only) |
| Database | Supabase (PostgreSQL) — free tier |
| Remote AI compute | Hugging Face Spaces (ZeroGPU) — free tier, ~5 min/day |
| Computer vision | Object detection (YOLO/RT-DETR family, fine-tuned), ByteTrack/BoT-SORT tracking, PaddleOCR/EasyOCR |
| Tactical language model | An open-weight instruct model (Qwen2.5-family candidate) — interprets measured stats, never calculates them |

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full system
diagram and why each piece is where it is.

## Getting started (development)

```bash
# 1. Install dependencies (npm workspaces — installs for apps/web, apps/api, packages/*)
npm install

# 2. Copy the env template and fill in what you have configured so far
cp .env.example .env

# 3. Run the frontend locally
npm run dev
```

Without a configured Supabase project, the frontend runs fine and
shows clearly labelled **sample data** on every screen (see
`apps/web/src/lib/sampleData.ts`) so the UI is fully explorable before
the database is connected.

## Project status

This is being built milestone by milestone (see
[`docs/DEVELOPMENT_MILESTONES.md`](docs/DEVELOPMENT_MILESTONES.md)).
Current status:

- [x] Milestone 1 — Foundation: repo structure, frontend, Netlify
      config, database schema drafted, first build passing
- [ ] Milestone 2 — Database connected and seeded
- [ ] Milestone 3 — Video input adapters
- [ ] Milestone 4 — Object detection
- [ ] Milestone 5 — Object tracking
- [ ] Milestone 6 — OCR
- [ ] Milestone 7 — Behaviour analysis
- [ ] Milestone 8 — Tactical AI
- [ ] Milestone 9 — Complete application

## Documentation index

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — full technical architecture
- [`docs/DATA_FLOW.md`](docs/DATA_FLOW.md) — how footage becomes a team profile
- [`docs/GITHUB_SETUP.md`](docs/GITHUB_SETUP.md) — repo, branches, Actions, deploy hookup
- [`docs/NETLIFY_DEPLOYMENT.md`](docs/NETLIFY_DEPLOYMENT.md) — connecting Netlify to this repo
- [`docs/VIDEO_INPUTS.md`](docs/VIDEO_INPUTS.md) — camera + YouTube input, and their real limits
- [`docs/TRACKING.md`](docs/TRACKING.md) — detection, tracking IDs, OCR, verification
- [`docs/FREE_INFRASTRUCTURE.md`](docs/FREE_INFRASTRUCTURE.md) — every provider, its real free limits, cost protection
- [`docs/TESTING.md`](docs/TESTING.md) — how to test, and current known limitations

## License

Not yet decided — add one before accepting outside contributions.
