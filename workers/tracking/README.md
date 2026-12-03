# tracking worker

**Status:** Not yet implemented (Milestone 5).

**Responsibility:** Take per-frame detections from the `detection`
worker and assign persistent tracking IDs across frames within a video
segment, writing to `tracking_identities` and `movement_trajectories`.

**Planned approach:** ByteTrack or BoT-SORT (both open-source,
permissively licensed at the time of writing — verify current licence
before use and record it in `models/MODEL_DOCUMENTATION.md`). BoT-SORT
adds appearance-based re-identification on top of ByteTrack's motion
model, which should help recover identities after brief occlusion
(robots passing behind each other) — worth A/B testing once real
footage is available.

**Critical distinction enforced throughout the schema** (see
`database/migrations/0001_init.sql`):
- `tracking_identities.tracker_local_id` — the tracker's own local ID,
  reset per video segment, with no inherent meaning outside it.
- `team_identity_verifications` — the (possibly uncertain) mapping from
  a tracking identity to an actual team, with an explicit confidence
  level and a `verified_by_human` flag.

A tracking ID must never be written directly into a team-facing field
without going through this verification table.

**Identity switches:** flagged via `identity_switch_flagged` on
`tracking_identities` whenever the tracker's own confidence drops
sharply or appearance re-identification disagrees with motion-based
assignment. Flagged segments surface in the Robot Tracking UI for
manual correction rather than silently propagating an error.
