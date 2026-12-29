# Software architecture
## As built
Single HTML document containing CSS, JavaScript, sample vocabulary, game logic and UI. Browser localStorage persists words, history, activity, theme and language. XLSX parsing uses browser APIs; speech uses Web Speech API. No backend.
## Target (not implemented)
Feature-based modular frontend: React, TypeScript, Vite. Separate presentation, application use cases, domain rules and infrastructure adapters. Domain must not depend on UI or storage. Prefer pure functions and composition, typed contracts, dependency inversion at I/O boundaries. Use shared game lifecycle only where behavior is genuinely shared. Consider Zod, Dexie, i18next, Vitest and Playwright as needs arise; no speculative dependencies.

Suggested modules: app, features/{games,vocabulary,learning,progress,settings}, domain, infrastructure, locales, design-system. Migrate one vertical slice at a time; preserve backup compatibility and verify parity before retiring legacy code.

Principles: SOLID where useful, DRY without premature abstraction, KISS, YAGNI, cohesion, low coupling, separation of concerns, fail gracefully, testability. Record tradeoffs in ADRs.

## 1.6.5 session boundaries
Study sessions use a snapshot of eligible words, card index, revealed/viewed state and session-only review marks. They do not write game answer events. Shared session-size policy bounds the number of questions and pair tiles. The built-in library is reconstructed from bundled data on page load or backup restore; only personal and practice words are persisted in `wq_words`. Legacy backups remain readable. See ADR 0003.

## 1.7.0 — Navigation layer
The existing single-file application now has a view controller with a pure route policy, UI activation, hash history adapter and an in-memory session lifecycle. Exactly one view panel is active; the learn/practice configuration shares the existing count selector. Setup state remains independent of the view. Session completion produces an in-memory result snapshot; score and journal persistence remain owned by the game layer. Transient routes do not restore a game after reload. See ADR 0004.

## 1.7.1 — Translation policy
The meaning-language preference is separate from interface localization, stored under `wq_translation`. A pure field-selection function supplies the selected translation to the question pool and pair-card engine; the round captures its language on start and result retry. Existing mode identifiers are retained, and new journal events include translation language to distinguish historical directions without breaking older backups. Word-level progress is intentionally shared between languages.

## 1.7.4 — Flashcard review boundary
Flashcard study uses a separate versioned localStorage record (`wq_study_reviews_v1`) keyed by normalized German term, answer context, meaning language, and direction. Equivalent cards can share a record across sets; directions and distinct meanings remain independent. Domain helpers validate records, calculate the next date and rank eligible study cards. The record limit is 8,000 latest updates. Only a revealed-card rating writes a record (or explicit backup restore); skip, reveal, manual marks and speech never mutate game statistics. Session state still lives in memory; review decisions persist independently. Backup includes the new record collection and legacy backups with no review field leave it intact. See ADR 0006.

## 1.7.5 — Public/private content boundary
The public bundle contains independently authored starter records with separate demo identifiers. A versioned personal JSON vocabulary import validates fields and reserved identifiers, retains user-supplied topical labels and replaces only matching personal sets. The operation has no authority over game history, review records, or public data. It is not the progress-restore format. The existing XLSX workflow remains supported. Local-only content stays outside repository and Docker build contexts.

## 1.7.6 — Reviewed content candidate
The version 2 catalog can load a review-only manifest when all packs explicitly have reviewed-candidate status. Stable keys and existing storage contracts are unchanged. Optional verbLemma lets annotated study headwords use the existing curated verb bank without exposing the answer in a conjugation quiz. No new game state or dependency. Public CI checks reject review-only catalogues.

## 1.7.7 — Public catalogue and learner-owned inputs
The public release contains independent original-demo data only. The project-authored template is a static example in examples/. The separate personal JSON format allows the optional curated verb lookup string; it remains a local-only import. Stable keys, preferences, scoring and review stores are unchanged.

### Thematic library presentation
`lessonGroups(entries, source)` creates a transient view model of either a single lesson or a topic containing leaf entries. Only explicit three-part level/topic/subtopic labels qualify; grouping is source-scoped. `topicSelection` derives state from the existing selected-key set; `setTopicSelection` updates leaf keys only. Disclosure state lives in memory and never changes the selected vocabulary. No persisted data or game contract changes.

### Import help (1.8.1)
A presentation-only guide describes the existing XLSX schema and optional fields. Its localized prompt strings and a byte-identical base64 copy of the allowlisted example workbook support download from standalone HTML as well as hosted pages. The guide reuses the current file input; it does not parse books, contact external AI providers, migrate storage or change import contracts. Clipboard failure selects text for manual copying.

### Catalogue display order (1.8.3)
Topic order is presentation-only metadata shared by a topic’s packs. The ready-made library stably sorts a copy of its entries before grouping; unknown ranks sort last. Personal/practice views, original word arrays, default selections and storage contracts are unchanged. Manifest/embedded metadata parity and consistent group ranks are checked at packaging time.

## Review memory (1.9.0)
`wq_memory_v1` maps translation language, direction, term and meaning to an FSRS card. ts-fsrs 5.4.2 is inlined in `index.html` so the standalone file works offline. `wq_hist` holds answer statistics only.

## Source layout (1.9.2)
`src/domain/*.ts` holds review, answer and daily-plan logic; `src/app.js` the UI, still plain JavaScript; `src/styles.css`, `src/template.html` and `src/vendor/` the rest. `scripts/build.mjs` compiles and assembles the committed `index.html`; CI fails if it is stale. Vite and a UI framework were not adopted.

## 1.10.3 — Public content generation
Keep the same local-first data, game and backup contracts. The new bundled catalogue has new word IDs and a generation marker; hosted pack loads reject legacy or mixed public metadata and use the bundled fallback. Update the service-worker cache namespace. A small public-section alias map handles retired topic keys; personal selection keys are not changed. The content replacement does not migrate removed cards into new meanings or delete local review stores.

## 1.10.4 — Presentation shell
Ruhig is implemented with CSS tokens, a responsive grid, existing navigation and a small read-only daily counter view. The reveal renderer exposes explicit stored plural and example fields. Grammar markers and the learning-path diagram are presentation-only; their rendering does not schedule reviews. No framework, persistence or domain policy changes. The service-worker cache changes for the HTML upgrade.

## 1.10.5 — Activity presentation
The activity hub maps stable game IDs into six groups plus scheduled review. A pure visible-mode policy delegates to the existing gamePool selection, question, translation, due and pair-deduplication behavior. Reuse original game buttons in card rows; optional native disclosure holds additional activities. The practice rail links to the existing progress and journal views. A presentation-only feedback enum does not change record, scoring, review memory, or backup schema. Default untimed speed applies only when no preference exists. See ADR 0014.

## 1.10.7 — Category-first interaction
`openGroup` is transient presentation state (not persisted). The shared game-button list is a sibling of the category grid and only shows eligible modes of the currently opened category. Re-entering Practice resets disclosure; no changes to game/session, storage, catalogue or review policies.

## 1.10.10 — Independent grammar exercises
The adjective-ending bank is generated from original contextual templates and explicit German declension tables. The adj mode uses the existing bounded practice queue, grading, result snapshots and mistake history without modifying the learner vocabulary selection. Stable grammar history keys use a separate prefix, and adj does not schedule vocabulary FSRS cards. Plural and adjective grading are mode-specific and shared with journal practice. See ADR 0015.
