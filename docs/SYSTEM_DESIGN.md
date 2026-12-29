# System design
## Context and current data flow
```mermaid
flowchart LR
 U[ Learner ] --> B[Browser UI and game logic]
 F[Local XLSX or examples] --> B
 B <--> L[(localStorage)]
 B --> S[Browser speech service]
 B --> J[JSON backup export]
 H[Static host] --> B
```
Static hosting serves application assets; vocabulary and progress remain browser-side in normal app flows. No server API, accounts, telemetry or cross-device sync implemented.
## Target data flow
Import -> parse -> validate -> normalize -> deduplicate -> vocabulary repository -> eligibility -> game session -> answer event -> progress/review scheduler. Preserve original text and provenance; distinguish curated linguistic facts from inferred candidates. Stable IDs and schema-versioned backups; migration must be reversible or backed up.
## Quality attributes and tradeoffs
- Privacy: local-first, no private workbooks in repository; speech provider behavior may vary.
- Reliability: validate imports, bound file sizes, handle quota/errors, test backup round trips and migration.
- Security: untrusted spreadsheet and backup input, safe text rendering, no secrets, review dependencies and hosting headers. Audit ZIP parsing and malformed inputs before public release.
- Performance: measure import and session latency on representative datasets; avoid unbounded work on UI thread. No measured scale claims yet.
- Accessibility: keyboard, focus, reduced motion, WCAG 2.2 AA target; verify manually and automatically.
- Scalability: static delivery is sufficient for independent local users. Multiplayer would require separate threat model, identity, authorization, synchronization, rate limits and operating costs; defer until needed.
- Observability: local diagnostics without vocabulary leakage; no telemetry by default.

## 1.6.5 — Study sessions
The selected lessons feed either a bounded game queue or an unscored study deck. Only the game path records answers and updates progress. Study state is ephemeral; marking a card never means giving an incorrect answer. Built-in words are not written repeatedly to localStorage, and question choices are derived once per game for multiple-choice modes. Excel duplicate detection and lesson counts use sets/maps. Dataset scale and real-browser latency are not yet established.

## 1.7.0 — Views and state flow
Home → Library → Activities → Learn or Practice setup → focused session → result. Results can start a retry or return to setup. Progress is independently available from the main navigation. Selected lessons, count, language and theme remain locally persisted as before. Route changes do not copy the vocabulary or start a second game engine. Browser history uses hash fragments; the static host still serves one index.html. An active-session exit cancels timers and invalidates pending pair-game callbacks. Reloading a transient route restores setup because the session is not persisted.

## 1.7.1 — Meaning-language context
Lesson selection → target-language eligibility → question/pair generation → session answer events. Interface language and meaning language are separate settings. Each active round captures its meaning language; retry uses the captured language, while existing word-level progress remains shared. Journal snapshots retain their language; older snapshots are interpreted as Persian. No new service or translation API.

## 1.7.4 — Quick start and review
Quick start → current eligible selection (or ready-made fallback without changing selection) → bounded study queue of ten → reveal → self-rating → separate local review store → study result. Normal study prioritizes due records, then new cards, then others. The explicit due review uses only due records in the current selection, language and direction; the Progress review total covers all saved card records. Game answer events and flashcard recall records do not share counters. Reverse cards require a recorded meaning. No account, server scheduler, analytics or new dependencies are introduced. Storage failure is surfaced to the learner; real browser, mobile, accessibility and performance verification remain pending.

## 1.7.5 — Content isolation
Public static assets contain only the new starter catalogue. Personal workbook or private JSON import → validation → local personal collection → existing game/study pipeline. No automatic upload or data redistribution. The public manifest loader rejects pre-release review-required catalogues; the embedded public fallback remains usable. Local data exclusion and provenance checks apply at package/CI time, not as an independent legal authentication mechanism.

## 1.7.6 — Candidate catalogue
The 266-row shortlist flows through existing JSON and offline fallback paths. Publication review status is explicit in the manifest and checked at release time; a CI failure is not a deployment lock. No storage migration or change to the learner's settings.

## 1.7.7 — Import handoff
An allowlisted project-authored example workbook illustrates the existing data contract, while private candidate data stays outside the public tree. The standalone fallback and manifest stay in sync; the release gate rejects candidate status.

### Topic selection (1.8.0)
Catalog or personal label → group by source + level + normalized topic → topic card with member lesson keys. The parent selection writes the same original lesson keys as individual selection. The existing session pool still filters by source and selected keys. Group names are presentation metadata, not record IDs; new data does not require changes to the game engine. The file-based public catalog and local personal-data storage remain separate.

### Import assistance (1.8.1)
Optional help → template download or prompt copy/download → learner prepares XLSX outside WortQuest → existing file chooser and local import pipeline. The app has no AI conversion service or external upload integration. No new persistence or runtime dependency.
