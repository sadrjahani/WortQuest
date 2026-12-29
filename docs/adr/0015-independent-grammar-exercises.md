# ADR 0015 — Independent adjective-ending exercises
Status: accepted for 1.10.10 candidate.

Adjective endings depend on sentence case and determiner context, not on isolated vocabulary entries. Use a self-contained, original, deterministic bank (96 prompts) and reuse the existing game session and result/journal flow. Do not copy prompts into library packs or imply the grammar is derived from the selected words. Use a stable namespaced history key and leave FSRS vocabulary review untouched. The mode-specific answer checker accepts either ending or inflected adjective; plural checking accepts only the optional nominative plural article die. Journal practice uses the same rules.

Tradeoff: fixed examples provide reliable grammar context and coverage but do not yet adapt to the contents of personal workbooks. A future focused case/determiner selector can be considered with learner feedback. No new dependency or storage schema.
