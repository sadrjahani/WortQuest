# Changelog
## 1.5.3 — prototype baseline / repository preparation
- Quiet Play refresh, German labels, stop control, preposition examples.
- Repository packaging: architecture, system design, roadmap, ADRs, contribution and security guidance, static CI checks. No runtime rewrite.
## 1.5.2
- Memory card palette, focus and reduced motion.
## 1.5.1
- Collocation examples and recognition improvements.
## 1.5
- UI polish, partial localization, Docker and license.

## 1.5.4 — pre-refactoring bugfix package
- Explicit sample controls for plural, word families and sentence correction; empty pools can load a separate sample lesson.
- Conservative explicit plural parsing; no guessed inflections.
- Persian engineering guide with decision rationale. Architecture migration remains pending.


## 1.5.5 — Botanical library UX
Multi-select lessons, explicit import preview, separate practice library, rename/delete, category colors and eligibility guidance.

## V1.5.6
- Added verb tables and third-person singular quiz for a curated 11-verb bank, plus visible game-family icons and labeled language control.


## V1.5.7
Session answer review, retry mistakes, rounded icon refinements.

## 1.5.8
- Local mistake journal with lesson/game filters, snapshot practice, backup and restore, and explicit deletion.


## 1.5.9
- Collapsible category picker, explicit selected game, quick sample/import actions, optional settings and collapsed progress.


## V1.5.10 — Exam preview
Dark category colors; expanded local curated verb bank. No external dataset imported. Motion verbs use intransitive motion context; modal perfect forms are standalone, not Ersatzinfinitiv. Browser QA pending.


## 1.6.0-beta — Exam Edition
- Added reopenable three-language first-use guide.
- Preserved existing local data and games.

## 1.6.1-beta
- English default for new users; saved preferences preserved. Header theme toggle and localized project links.

## 1.6.2 — Learning Library
- 30 original B2-oriented entries in three thematic sets; no textbook reproduction.
- Ready-to-use library available without uploads; personal and practice collections remain separate.

## 1.6.3
- Add B2 lesson 9 vocabulary packs and manifest loading with offline fallback.

## 1.6.4
- Display concise personal lesson labels without exposing imported filenames in lesson lists.
- Keep original lesson keys and progress; store custom labels separately.

## 1.6.5 — Study sessions
- Restore the visible, remembered session length (5–100); matching and memory rounds are capped at eight pairs. The start button reflects eligible questions after filters.
- Add an independent, unscored flashcard study session with German pronunciation, available Persian and English meanings, definition, synonyms, example, navigation, and session-only marked-card review.
- Keep the existing flashcard quiz and all other games; study does not modify quiz scores, scheduling, or mistake history.
- Avoid repeatedly saving bundled vocabulary to local storage and rebuilding entire lesson lists after each answer. Deduplicate Excel imports in one pass.
- Recognize Starten wir! and Sicher! (including B1+) in personal lesson labels when identifiable. No new publisher content bundled.
- Update Docker assets and development guidance. Browser verification remains pending; see TESTING.md for executed checks.

## 1.7.0 — Navigation & Learning Experience
- Add Home, Library, Activities, Learn, Practice, focused sessions, separate result views and Progress.
- Preserve the existing 24 games, flashcard study, local library, imports, progress and settings. Explicitly cleared lesson selections now survive reloads.
- Hide unrelated controls and the main navigation during active sessions. Return to results on explicit session end; protect active sessions against accidental browser Back.
- Use client-side hash navigation without server routing or new framework dependencies. Direct links to transient sessions restore setup, not an expired round.
- Keep marked-card study and retry-mistakes actions inside their respective result views. Separate progress and journal from session setup.
- Retain the existing brand and semantic design tokens; localize new navigation labels in English, German and Persian.
- Add navigation-policy/controller tests, and update the optional browser smoke test. Real browser execution and deployment verification are pending.

## 1.7.1 — English vocabulary practice
- Add an independent, persistent Meaning language selector (English or Persian) to Learn and Practice setup. New users default to English unless the interface is Persian; existing learners retain Persian as the initial preference.
- Support German → English and English → German, with the same translation preference in typing, matching, memory, speed, flashcards and scheduled review. German-only activities are unchanged.
- English rounds use English meaning fields; missing translations are excluded from translation quizzes, not replaced with Persian or guessed. Study can still display German definitions and examples.
- Keep the session language fixed for retries; tag new mistake-journal records with their translation language, and interpret older untagged records as Persian. Historical progress remains shared at word level.
- Add English translations to the small original practice demo and keep existing B2 library files unchanged. Add six translation tests and extend the optional browser smoke test.

## 1.7.2 — Thematic vocabulary catalog
- Present the seven existing B2 sets by level and topic instead of book/lesson numbers, including in the mistake journal.
- Add version 2 catalog metadata with separate stable lesson keys, level, title, and content-rights review status. Keep all existing pack records and internal keys unchanged to preserve saved selections and history.
- Personal imports show the detected level and a generic editable label rather than a textbook name or lesson number; existing custom labels are preserved.
- Use matching embedded metadata for standalone HTML and validate it against the JSON catalog. No additional content is bundled or declared cleared for publication.

## 1.7.4 — Quick start and flashcard review (combined 1.7.3/1.7.4)
- Rename the seven B2 catalog labels using the shared theme An der Uni and a short subtopic. Keep the pack bytes, stable keys, source metadata, count and rights-review status unchanged.
- Make Quick start the primary home action: a bounded ten-card study round; existing selection takes priority, with ready-made fallback if needed. Provide direct flashcard, library, practice and progress shortcuts. Collapse the optional getting-started guide and remove the duplicate library shortcut.
- Add a persistent card-direction selector, reveal-first self-assessment (did not know / not sure / knew it), optional detail disclosure, skip and previous controls, rating keyboard shortcuts, and a difficult-card retry.
- Track flashcard recall decisions separately from game scores, mistake journal and XP. Save review dates by meaning language and direction; schedule simple interval-based review, prioritize due cards and offer due-only rounds. Show rated/due counts on Progress. Early successful repeats do not postpone an already scheduled review.
- Extend local backup/restore with validated flashcard review records; older backups without that field remain readable. Preserve existing games, settings, logo and the standalone HTML workflow. No FSRS claim or new dependencies.

## 1.7.5 — Public beta / private vocabulary import
- Separate the public starter catalogue (56 freshly authored records in seven B2 topic sets) from the former personal 888-record course collection. Replace every previous bundled pack at its existing path and update the standalone fallback. Assign new demo keys so the original keys can be used by a private import.
- Accept a versioned private vocabulary JSON via the existing library file chooser, alongside Excel. Validate fields and reserved keys; merge only identified personal sets, retaining unrelated sets and existing progress. Keep game behavior, flashcards, settings and the logo unchanged.
- Strengthen the public-catalog check, ignore conventional private-library files, document provenance and the limitation of updating existing repository history.

## 1.7.6 — Local content-review candidate
- Replace the seven bundled 1.7.5 demo packs and offline vocabulary with the 266-row editorial Public subset; retain all seven input fields, stable catalogue keys, thematic labels and exercise modes.
- Add explicit phrase splits, contextual preposition gaps and curated-bank verb lookup metadata where applicable; keep the existing three-tenses engine.
- Record review-only provenance and require public-release clearance in CI. The reviewed full workbook and audit files are not distributed. No visual or navigation changes, new dependencies, or storage migration.

## 1.7.7 — Public beta and import template
- Ship the independent 1.7.5 starter catalogue with the latest 1.7.6 interface, study settings and game engine. Keep the reviewed candidate separate as a local-use import.
- Add an original five-row example workbook, document all seven core columns and optional exercise fields, and clarify local import and repository update instructions.
- Permit the existing verbLemma lookup in private JSON imports; guard curated verb lookup against inherited object keys.
- Retain the public content gate and allowlist only the specific example workbook.

## 1.8.0 — Thematic library groups
- Organize existing vocabulary sets into collapsible level/topic cards in the ready-made and personal libraries, with a separate whole-topic checkbox and mixed selection state.
- Show selected and total sections/words; allow individual selection without closing the topic or rebuilding the page. Keep ordinary single-set labels and the practice library unchanged.
- Derive groups from explicit `Level · Topic · Subtopic` labels, preserving stable leaf keys, selected lessons, local progress and public/private separation. No new vocabulary or dependencies.
- Add grouping, selection and rendering regression checks; extend the optional mobile Chromium smoke test.

## 1.8.1 — Vocabulary import guide
- Add a collapsed, three-language guide beside the library import controls, with the seven-column Excel contract, a sample row, optional game fields, and import/grouping instructions.
- Provide a copyable and downloadable localized AI prompt for learner-supplied material, including original examples, quality checks and personal-use boundaries.
- Embed the existing allowlisted Excel template for offline downloads; no AI API, network upload, parser changes or new vocabulary. Preserve the prior import format and storage keys.
- Expanded the contributor guide to capture current UI, pedagogical, import, thematic catalogue and release invariants.


## 1.8.2 — B2 friendship vocabulary
- Add 189 supplied app-ready vocabulary records in five selectable friendship/social-contact packs, preserving both meaning languages and the pedagogical tags.
- Enable 14 noun–verb and 26 collocation gap entries from the explicitly classified phrases; retain the existing game eligibility and verb bank.
- Keep seven university starter packs and stable earlier keys, existing layout, local preferences, review and game progress; make Quick start's fallback label topic-neutral for the expanded catalogue.
- Synchronize the hosted manifest and offline HTML, record the workbook provenance without distributing the source, and update documentation and smoke assertions.

## 1.8.3 — Topic display order
- Display B2 friendship/social contacts first, then the existing university topic. Store the order in catalogue metadata to maintain a coherent topic sequence as new themes arrive.
- Preserve all vocabulary records, stable keys, prior/default selection, sessions and progress. Add display-order regression tests.

## 1.8.4 — B2 professional life vocabulary
- Add 209 supplied App-workbook records in five professional-life subtopics (21 explicit collocation entries and 19 noun–verb entries).
- Display Beruf & Arbeitswelt after the friendship topic and before university, using the existing topicOrder metadata.
- Synchronize manifest and offline vocabulary, preserve all prior packs and game behavior, record provenance, and expand catalogue smoke assertions.

## 1.8.5 — B2 media and education vocabulary
- Add 307 supplied App-workbook records: media and communication (212) plus education and career orientation (95), each in five selectable subtopics.
- Add 62 explicit phrase gap fields from the supplied collocations and noun–verb constructions; retain one sense-annotated reflexive verb without a gap field.
- Position the two topics after professional life and before university. Preserve all prior packs, keys, progress, settings and game behavior. Update release documentation and browser smoke assertions.

## 1.8.6 — B2 wellbeing and city-life vocabulary
- Add 238 supplied App-workbook records: Körperbewusstsein & Wohlbefinden (113) and Stadtleben & Mobilität (125), each with five selectable subtopics.
- Derive explicit phrase gaps for 30 suitable entries; retain three non-infinitive or annotation-heavy expressions in the vocabulary without forced gap fields.
- Position the new topics fifth and sixth. Preserve all previous packs, lesson keys, progress, settings, and game behavior. Update catalogue, README and release checks.

## 1.8.7 — B2 family and nutrition vocabulary
- Add 271 supplied App-workbook records: Partnerschaft & Familie (127) and Ernährung & Lebensstil (144), each with five selectable subtopics.
- Derive 32 explicit phrase gap fields from the supplied collocation and noun–verb entries.
- Position the new topics seventh and eighth. Preserve all previous packs, lesson keys, progress, settings and game behavior. Update the catalogue, README and release checks.

## 1.8.8 — B2 university and services vocabulary
- Add 577 supplied App-workbook records: Studium & Hochschule (436) and Service & Dienstleistungen (141), each with five thematic subtopics.
- Add 134 explicit phrase gaps; retain 14 tagged expressions with alternatives or trailing annotations without forced gap fields.
- Group the existing 56 university starter records under Studium & Hochschule as supplementary sections; keep all old identifiers, pack contents, saved selection and user progress unchanged.
- Display the new topics ninth and tenth. Synchronize catalogue and standalone data, and update release checks and documentation.

## 1.8.9 — Learning fixes
- Game answers advance the review schedule only when the word is due.
- Wrong options prefer the same word class and lesson (class is inferred from the headword).
- Typed answers no longer require grammar notation, placeholders, plural endings or parenthetical notes.
- Quick start shuffles cards before queueing. No storage format change.

## 1.9.0 — One review memory
- FSRS replaces the fixed intervals. Flashcards and vocabulary games update the same records, separately for recognition and recall. Grammar games keep statistics only.
- New storage key `wq_memory_v1`. Records and game history from 1.8.x are imported once; due dates are kept and old keys are not modified.
- Older backups restore into the new format. Backups made by 1.9.0 do not restore review records into 1.8.x.
- The review game now lists only seen words that need recall.
- Removed 34 duplicate records (same base word and same English and Persian meaning); 1,813 remain. The library guide describes the state before this removal.
- Removed 24 more duplicates that differed only in word order or grammar notation, and corrected seven entries. Added separate data licence and attribution files.

## 1.9.1 — Guided daily practice
- Today's practice: due cards first, up to 10 new words a day, moving from introduction to choice to typed recall. A missed item returns after three others, at most twice.
- Navigation shows Today, Library, Flashcards, Games and Progress. Language and theme moved to Settings. New learners choose a topic.
- Bundled records gain `id`, `pos`, `level` and, where derivable, `article`, `plural`, `pattern` and `grammar`. These are rule-derived and not editorially reviewed. Progress keys are unchanged.

## 1.9.2 — Accessibility, source layout and offline install
- Stronger control borders, system colour scheme by default, Vazirmatn (OFL 1.1) for Persian, optional gender colours and an untimed speed game.
- Sources moved to `src/`; review, answer and daily-plan logic are TypeScript; `index.html` is built from them and from `data/library`.
- Web app manifest, icons and a service worker for install and offline use on the hosted site.

## 1.9.3 — Daily practice fix and browser test
- Fixed: pressing Enter to check an answer in Today's practice also pressed Next, so the feedback was skipped.
- The browser smoke test matches the current navigation, reads catalogue counts from the manifest and covers daily practice including cloze.
- The library guide shows current counts. Vocabulary is unchanged.
