# behaviour worker

**Status:** Not yet implemented (Milestone 7).

**Responsibility:** Turn verified trajectories, detections and match
events into measured statistics — this is where actual numbers are
computed, not the language model (see `tactical-analysis/README.md`).

**Computes:**
- Movement distance/speed from `movement_trajectories` (screen-space by
  default; field-space only once a match has a camera calibration —
  see `docs/TRACKING.md` on never presenting screen-space movement as
  precise field coordinates).
- Time spent in each field zone, once calibration exists.
- Heatmap data (binned position counts) for the frontend's heatmap
  views.
- Scoring-cycle timing from `match_events`.
- Stationary-period detection (low displacement over a sustained
  window).

**Confidence-based pattern detection:** a behaviour only becomes a
`tactical_patterns` row once it recurs across a minimum number of
matches (threshold to be tuned once real data exists — start
conservative, e.g. 3+ matches for "medium" confidence, more for
"high"). A single match's events stay in `match_events` and
`movement_trajectories` as raw evidence; they do not by themselves
create or change a pattern.
