# Data flow

## From footage to a team profile

1. **Input.** A direct camera stream arrives at the ingestion endpoint,
   or a recording is uploaded after a match (see `docs/VIDEO_INPUTS.md`
   for why YouTube URLs alone can't feed this step).
2. **Segmentation.** `video-ingestion` splits the stream/recording into
   short time-based chunks, writes each to Supabase Storage, and
   inserts a `video_segments` row with its storage path and time range.
3. **Job creation.** One or more `processing_jobs` rows are created per
   segment (`job_type` = detection, tracking, ocr), each starting
   `status = 'waiting'`.
4. **Scheduling.** A scheduler (polling the `processing_jobs` table)
   checks `ProcessingProvider.check_availability()` for a free compute
   backend. If quota is available, it moves a job to `queued` and
   submits it; otherwise it leaves jobs `waiting` and tries again later
   — see `docs/FREE_INFRASTRUCTURE.md` on the ~5 min/day GPU budget
   that makes this necessary.
5. **Detection.** The worker writes `robot_detections` rows (bounding
   box + confidence) per sampled frame.
6. **Tracking.** Given detections for a segment, assigns
   `tracking_identities` (persistent **within that segment**) and
   `movement_trajectories` points.
7. **OCR.** Crops likely plate/scoreboard regions, writes
   `ocr_observations`, and — once confident across repeated readings —
   a `team_identity_verifications` row linking a tracking identity to
   an actual `teams` row, with a confidence level.
8. **Behaviour analysis.** Reads verified trajectories/detections/OCR
   for a match, computes movement stats, zone occupancy (once
   calibrated), scoring-cycle timing, and writes `match_events`. Once a
   behaviour recurs across enough matches, it's written as a
   `tactical_patterns` row (never from a single match).
9. **Tactical AI.** Reads the structured `tactical_patterns` /
   `team_strengths_weaknesses` / `match_events` for a team and writes a
   prose summary to `analysis_history`, with `evidence_references`
   pointing back to the specific matches/frames that support each
   claim.
10. **Dashboard.** Netlify-hosted frontend reads directly from Supabase
    (read-heavy, so no need to route through a Netlify Function) and
    via the `queue-status` function for job-queue summaries.

## How a processing job survives interruption

Because state lives in Supabase rather than in worker memory, a
segment's `processing_jobs` row stays exactly where it was
(`processing`, with a `retry_count`) if its worker environment sleeps,
crashes, or runs out of free quota mid-job. A reconciliation step
(Milestone 3) periodically requeues jobs stuck in `processing` past a
timeout, incrementing `retry_count`, and flips to `failed` after a
retry ceiling so it surfaces for a human rather than looping forever.

## Evidence trail

Every derived claim — a tactical pattern, a strength, a weakness — is
reachable back to specific `evidence_references` rows, each pointing
at a `match_id` and (where applicable) a `frame_timestamp`/
`source_frame_path`. This is what makes "this team's weakness is X"
something a human can actually check rather than take on faith from a
model.
