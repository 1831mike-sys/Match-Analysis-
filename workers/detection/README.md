# detection worker

**Status:** Not yet implemented (Milestone 4).

**Responsibility:** Given a video segment, detect VEX robots in each
sampled frame and write rows to `robot_detections`.

**Planned model:** A YOLO-family or RT-DETR object detector, fine-tuned
on annotated VEX match footage (generic COCO-pretrained weights do not
recognise VEX robots out of the box — they must be fine-tuned via the
annotation workflow described below).

**Before adopting any specific pretrained weights, verify current
licence terms** — they vary by version and training-code license versus
weights license, and can change between releases. Record the verified
licence in `models/MODEL_DOCUMENTATION.md` before deployment.

**Training workflow (planned):**
1. Pull sample frames from real VEX match footage.
2. Annotate bounding boxes via a lightweight in-app annotation tool
   (to be built in Milestone 4).
3. Fine-tune on free compute (Hugging Face Spaces ZeroGPU, within its
   5-minute/day free quota — see FREE_INFRASTRUCTURE.md). This means
   fine-tuning happens incrementally across many short sessions, not in
   one long run.
4. Store only the resulting small weights file (not training data) —
   see `models/MODEL_DOCUMENTATION.md` for where that lives, since
   weights are excluded from git via `.gitignore`.

**Compute reality check:** 5 minutes of free daily GPU time is not
enough for continuous real-time detection across a full tournament.
Detection runs as a queued, segment-by-segment batch job — see
`docs/DATA_FLOW.md`.
