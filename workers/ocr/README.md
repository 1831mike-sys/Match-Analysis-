# ocr worker

**Status:** Not yet implemented (Milestone 6).

**Responsibility:** Read team numbers off robot licence plates and
scoreboard/timer text, writing to `ocr_observations`.

**Planned model:** PaddleOCR or EasyOCR (open-source; verify current
licence before use). Either should run on CPU, which matters given how
scarce free GPU time is — OCR does not need to compete with
detection/tracking for the 5-minute/day ZeroGPU quota.

**Pipeline:**
1. Crop the likely plate region from a tracked robot's bounding box.
2. Run OCR, record `raw_text`, `parsed_value` and `confidence`.
3. Repeat across multiple frames of the same `tracking_identity` rather
   than trusting a single reading.
4. Compare `parsed_value` against the event's known team roster
   (`teams` table) before accepting it.
5. Only write a `team_identity_verifications` row once confidence
   crosses a threshold across repeated readings; otherwise leave the
   tracking identity unverified and flagged for manual review.

Scoreboard/timer OCR follows the same pattern but writes
`observation_type = 'scoreboard' | 'timer' | 'match_number' |
'alliance_info' | 'match_result'` instead, always with
`source_frame_path` and `frame_timestamp` so a human can check the
original frame.
