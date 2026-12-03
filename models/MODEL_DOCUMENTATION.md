# Model documentation

No model weights are committed to this repository (see `.gitignore`).
This file is the record of record for which models are actually in use,
their licences, and where their weights live.

**Rule:** before any model is deployed (not just discussed), someone
must fill in a row below with a verified, current licence check — not
an assumption carried over from training data, since licences and
model line-ups change.

| Component | Candidate model(s) | Licence (verify before use) | Verified by | Verified on | Weights location |
|---|---|---|---|---|---|
| Robot detection | YOLO-family (e.g. Ultralytics YOLO) or RT-DETR, fine-tuned on VEX footage | *Not yet verified — Ultralytics YOLO releases have used AGPL-3.0 for some versions with a separate commercial licence; RT-DETR has used Apache 2.0. Confirm the exact version's current terms.* | — | — | — |
| Tracking | ByteTrack or BoT-SORT | *Not yet verified — both have historically been MIT-licensed; confirm current repo/licence.* | — | — | — |
| OCR | PaddleOCR or EasyOCR | *Not yet verified — both have historically been Apache 2.0; confirm.* | — | — | — |
| Tactical language model | A Qwen2.5-family instruct model (size TBD by what free compute can run) | *Not yet verified — Qwen licensing has varied by model size/version (some Apache 2.0, some with a custom licence above a parameter threshold). Confirm the specific checkpoint.* | — | — | — |

## Why this file exists

The project spec requires checking a model's licence before
integrating it, not assuming pretrained weights are free to use
however we like, and not assuming a model named casually ("YOLO",
"Qwen") refers to one fixed, licence-stable artifact. This table is
the enforcement mechanism: a model is not "in use" until this table
says so with a verification date.
