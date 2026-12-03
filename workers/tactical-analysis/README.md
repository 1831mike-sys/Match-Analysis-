# tactical-analysis worker

**Status:** Not yet implemented (Milestone 8).

**Responsibility:** Interpret and explain — in prose — the structured
statistics the `behaviour` worker already computed. This worker never
independently inspects raw video or calculates numbers; it receives
already-measured data (tactical_patterns, team_strengths_weaknesses,
match_events, trajectory summaries) and writes human-readable summaries
to `analysis_history`.

**Planned model:** An open-weight instruction-tuned model such as a
Qwen2.5 variant, sized to actually fit the available free compute.
**Verify the exact model's current licence and current Hugging Face
Spaces/Inference free-tier feasibility before deployment** — model
line-ups and licences change, and "Qwen" by itself is not a single
fixed artifact. Record the verified choice in
`models/MODEL_DOCUMENTATION.md`.

**Honesty constraint:** if no free-tier compute can run a model capable
of this task reliably, this worker must say so plainly in its output
and in `FREE_INFRASTRUCTURE.md` rather than silently degrading to
fabricated or templated prose presented as analysis.

**Prompt shape (planned):** structured JSON in (patterns, strengths,
weaknesses, per-match stats, confidence levels) → prose summaries out,
with the worker explicitly instructed to cite which matches/evidence
support each claim it makes, mirroring `evidence_references`.
