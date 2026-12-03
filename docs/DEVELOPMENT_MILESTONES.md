# Development milestones

Building in stages, each one tested and fixed before moving to the
next — not one single untested attempt at everything.

## Milestone 1 — Foundation ✅ (this commit)
- Inspected environment and connected accounts (GitHub CLI present;
  Netlify/Supabase not yet connected to this project — see root README
  status checklist).
- Created project structure (`apps/`, `workers/`, `packages/`,
  `database/`, `models/`, `tests/`, `docs/`, `.github/workflows/`).
- Configured frontend (React + TS + Vite + Tailwind), verified it
  installs and builds cleanly.
- Configured Netlify (`netlify.toml`) — connection itself is a manual
  one-time step for the repo owner (see `docs/NETLIFY_DEPLOYMENT.md`).
- Drafted database schema and migrations (`database/migrations/0001_init.sql`).
- First working website: a navigable dashboard with all planned
  screens, rendering clearly-labelled sample data.

## Milestone 2 — Database
- Run migrations against a real Supabase project.
- Build team/event management (create, import CSV, edit).
- Test persistence end-to-end (write → reload → still there).

## Milestone 3 — Video input
- Build camera source management (direct RTMP/RTSP/SRT ingestion
  endpoint).
- Build YouTube URL management (validation + embed + metadata; see
  permanent limitation in `docs/VIDEO_INPUTS.md`).
- Implement the segment → processing-job pipeline.
- Test both inputs independently against real hardware/URLs.

## Milestone 4 — Object detection
- Select and verify the licence of a specific detection model.
- Build the VEX-specific annotation/training workflow.
- Implement detection, display bounding boxes in the Robot Tracking UI.
- Test against real VEX match footage; record actual precision/recall.

## Milestone 5 — Object tracking
- Integrate ByteTrack or BoT-SORT.
- Implement persistent (per-segment) IDs, store trajectories.
- Detect and flag identity switches.
- Build the tracking visualisation UI.
- Test with all four robots visible simultaneously.

## Milestone 6 — OCR
- Integrate PaddleOCR or EasyOCR.
- Build the licence-plate → team-number pipeline with repeated-reading
  confidence and roster comparison.
- Build the manual verification UI.
- Test under difficult conditions (motion blur, occlusion, glare).

## Milestone 7 — Behaviour analysis
- Build field-coordinate calibration.
- Compute movement heatmaps/statistics.
- Build scoring-pattern and repeated-behaviour detection with
  confidence thresholds.

## Milestone 8 — Tactical AI
- Select and verify the licence/feasibility of a specific open-weight
  language model on actually-available free compute.
- Build evidence-linked team-profile generation.
- Generate strengths/weaknesses with supporting evidence.
- Build match-by-match comparison.

## Milestone 9 — Complete application
- Finish all UI screens with real data.
- Finish alliance compatibility.
- Complete testing per `docs/TESTING.md`.
- Verify $0 operation end-to-end.
- Document all current limitations honestly.

After every milestone: test what was built and fix errors before
starting the next one.
