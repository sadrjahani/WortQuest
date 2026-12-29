# ADR 0003: Separate study and scored practice

Status: Accepted for 1.6.5

## Context
Learners need to preview vocabulary before being tested, and choose a manageable session length. The previous length control was hidden. Larger lessons increase repeated rendering and storage work.

## Decision
Keep the single-file app and existing quiz modes. Provide a separate study session with a snapshot of selected words, a 100-card/question maximum (eight pairs for memory/matching), and temporary review marks. Persist the session-length preference, not the current study deck. Persist only personal/practice vocabulary; reconstruct bundled words on load or backup restore. Preserve backup compatibility and record no scored events from study.

## Consequences
Standalone HTML and static hosting still work. Study does not change statistical history or scheduled review. Very large imports still need measured performance testing and a later storage/catalog migration. No new textbook assets or dependencies are required.
