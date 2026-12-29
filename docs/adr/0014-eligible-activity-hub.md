# ADR 0014 — Eligible activity hub
Status: Accepted for the 1.10.5 release candidate.

The prior category picker duplicated eligibility, counting both translation languages and raw candidate words. It could advertise exercises that could not start under actual settings. The new hub maps the existing 24 mode IDs into six activity groups and separate due review. Derive visibility from the existing game pool, including current meaning language and filter, due recall and unique pair eligibility. Keep the existing buttons, start contract, review/statistics stores and scoring. At least two distinct pairs are required for new matching rounds (retry logic is unchanged). Native disclosure holds activities beyond four per category. Unavailable modes are not rendered as actionable rows, but sample packs are still available in Library.

Trade-off: exact pool evaluation costs additional bounded-by-selected-data work when entering practice or changing settings. Avoid recalculating the entire hub in inactive views; no new dependencies or persistence. Profile large real imports before future optimizations. This design does not establish full accessibility compliance or any learning-outcome claim.
