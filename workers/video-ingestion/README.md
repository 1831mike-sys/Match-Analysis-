# video-ingestion worker

**Status:** Not yet implemented (Milestone 3).

**Responsibility:** Receive footage from either input method, segment it
into short time-based chunks, write segments to object storage, and
create `processing_jobs` rows so the queue can pick them up.

**Two input adapters:**
- `direct_camera`: receives an RTMP/RTSP/SRT stream from a connected
  encoder. See `docs/VIDEO_INPUTS.md` for protocol investigation notes
  and DJI compatibility caveats.
- `youtube_live`: validates a YouTube URL and shows the official embed
  for human viewing. **This adapter does not and cannot feed frames
  into the CV pipeline** — see `docs/VIDEO_INPUTS.md` for why, per
  YouTube's API Services Developer Policies. For real analysis, use a
  direct camera feed or upload a recording after the match.

**Where segments are stored:** Supabase Storage (1GB free), under a
path scheme of `events/{event_id}/matches/{match_id}/segments/`. Old
segments should be pruned once their derived observations are safely
stored in the database (see FREE_INFRASTRUCTURE.md on the 1GB limit).
