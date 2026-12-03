# Video inputs

Two input methods, with genuinely different capabilities. Read this
before assuming either one "just works" for AI analysis.

## Method A — Direct camera / encoder transmission

**Candidate protocols:** RTMP, RTSP, SRT, WebRTC.

**Status:** not yet implemented (Milestone 3). Investigation notes:

- **RTMP** is the most broadly supported by cheap/free encoding
  software and many field cameras' companion apps, but is increasingly
  deprecated for ingest-only use by larger platforms (not a blocker
  here since we run our own ingestion endpoint, not a third party's).
- **RTSP** is common for IP cameras but less universally supported by
  consumer streaming apps.
- **SRT** adds better resilience over unreliable networks (relevant for
  a gym/convention-center Wi-Fi situation) but needs explicit support
  on both ends.
- **WebRTC** is lower-latency but more complex to self-host reliably
  for free.

**DJI compatibility — do not assume.** Not every DJI camera/gimbal
supports RTMP/RTSP/SRT output directly; support varies by model and
firmware, and some only stream to DJI's own apps/cloud rather than an
arbitrary RTMP/RTSP/SRT endpoint. **Verify the specific camera model's
current streaming capabilities before relying on it** — check the
model's current spec sheet and firmware release notes, since this
changes between models and firmware versions.

**If a camera can't stream directly:** an external encoder (e.g. a
small hardware RTMP encoder, or free encoding software on a laptop
connected to the camera) can transmit video — but per the project's
"cloud-only AI processing" rule, that encoder must only **transmit**,
never run detection/tracking locally.

**Current status:** no ingestion endpoint is deployed yet. The Live
Video screen shows this input as "not configured" until Milestone 3.

## Method B — YouTube livestream URL

**What works today:** URL validation and the official embedded player
for human viewing (see `apps/web/src/pages/LiveVideo.tsx`).

**What does not work, and why:** per YouTube's API Services Developer
Policies, downloading, caching or storing YouTube audiovisual content
needs YouTube's prior written approval, and accessing content through
anything other than the official API is prohibited (see
`docs/FREE_INFRASTRUCTURE.md` for the exact clauses). There is no
permitted way to extract frames from an arbitrary livestream URL for
our detection/tracking/OCR pipeline.

**What this means in practice:**
- A pasted YouTube URL gives you a live preview to watch alongside the
  dashboard, and (via the YouTube Data API, separately) metadata like
  title and live status.
- It is **not** a source of analysable frames.
- For real analysis of that match, use a direct camera feed recording
  the same action, or **upload the recording after the match** (an
  upload adapter is planned alongside Method A in Milestone 3) so it
  can be segmented and processed like any other footage.

This limitation is stated directly in the product UI, not just in
documentation — see the notice on the Live Video screen.

## Troubleshooting (to be expanded as real hardware is tested)

- **Stream won't connect:** confirm the encoder is pointed at the
  correct ingestion URL/key once Milestone 3's endpoint exists; check
  firewall/NAT on the venue network.
- **Stream drops intermittently:** prefer SRT over RTMP if the venue
  network is known to be lossy (gym Wi-Fi, large event with many
  phones on the network).
- **YouTube URL rejected:** the validator (`isValidYouTubeUrl` in
  `LiveVideo.tsx`) expects a `youtube.com/watch?v=`, `youtu.be/`, or
  `youtube.com/live/` URL — share links in other formats may need
  reformatting.
