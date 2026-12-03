# Tracking, identity and verification

## The core rule

A detection is not a track. A track is not a team. Conflating these is
the single most common way a VEX analysis tool ends up confidently
wrong, so the schema keeps them as separate tables with their own
confidence levels:

| Concept | Table | Meaning | Confidence? |
|---|---|---|---|
| Detection | `robot_detections` | "Something robot-shaped is at this box, this frame" | per-detection confidence score |
| Tracking ID | `tracking_identities` | "This sequence of detections is probably the same physical robot, within this video segment" | `identity_switch_flagged` boolean |
| Team identity | `team_identity_verifications` | "This tracking ID is probably team 1831M" | `low` / `medium` / `high` + `verified_by_human` |
| Team number | `teams.number` | The actual, roster-confirmed team number | n/a — ground truth from event roster |

A tracking ID is **local to one video segment** — it is not assumed to
persist across segments or across the whole match without going
through re-identification/verification logic (Milestone 5).

## Detection → tracking

Planned: a YOLO/RT-DETR-family detector (fine-tuned on annotated VEX
footage — generic pretrained weights do not recognise VEX robots) feeds
ByteTrack or BoT-SORT for cross-frame association. BoT-SORT's
appearance-based re-identification is the planned approach for
recovering identity after brief occlusion (two robots passing close
together); this needs validation against real footage once Milestone 5
starts.

## OCR → team identity verification

A single OCR reading of a licence plate is not trusted. The planned
rule (`workers/ocr/README.md`):
1. Read the plate across multiple frames of the same tracking
   identity.
2. Compare each reading against the event's known roster
   (`teams.number`).
3. Only once repeated readings agree with sufficient confidence is a
   `team_identity_verifications` row written, and even then it starts
   `verified_by_human = false`.
4. Low-confidence or disagreeing readings are **flagged for manual
   verification** in the Robot Tracking UI rather than guessed.

## Manual verification

The Robot Tracking screen (`apps/web/src/pages/RobotTracking.tsx`,
expanded in Milestone 5/6) is where a human:
- Views the original video with drawn bounding boxes and tracking IDs.
- Selects an individual robot to inspect its trajectory and OCR
  readings.
- Corrects a wrong or uncertain team-identity mapping, which sets
  `verified_by_human = true` and the confidence to `high`.
- Inspects flagged identity switches.

No automated pipeline output is treated as final team-identified data
in a team's profile until it has either crossed the automated
confidence threshold or been human-verified.

## Field calibration and movement measurement

Movement is recorded in **screen-space** (`movement_trajectories.
screen_x/screen_y`) by default. `field_x`/`field_y` stay `null` until a
match has an actual camera calibration (user-marked reference points
mapping the visible field to real-world coordinates). The app must
never present screen-space movement as precise field measurements —
see the distinction called out in `apps/web/src/pages/RobotTracking.tsx`
and enforced by the schema allowing `field_x`/`field_y` to be null.
