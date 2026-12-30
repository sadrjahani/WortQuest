# Changelog

## 1.10.13 — More everyday vocabulary
- Added 84 independently composed entries (216 records): opinions, linking words, housing, offices, work, health and study.

## 1.10.12 — Clearer error task and calmer accent
- Error detective asks for the whole corrected sentence, can copy it into the box and ignores the final punctuation mark.
- Charcoal replaces blue for buttons, logo and progress.
- Game category colours are arranged so neighbours differ; the daily practice word has the same header as flashcards.

## 1.10.11 — Card header and palette fixes
- Flashcard header with a soft gender cue, a smaller shape beside the word and pronunciation inside the header. No gender cue while the German side is hidden.
- On phones only the rating buttons stay pinned, so the card is no longer covered.
- Primary button and logo now use the blue palette.

## 1.10.10 — Adjective endings and plural answer grading
- Add Adjektivendungen under Grammar: 96 original sentence prompts across four cases, four genders/number categories and three declension patterns. Accept an ending or complete adjective and explain the applicable rule with the completed sentence. Use existing session results, retry and mistake history.
- Accept nominative plurals with or without die in games and journal practice while rejecting wrong articles and forms.
- Keep the 24 previous activity IDs, layout, palette, 132 vocabulary records and vocabulary scheduler unchanged.

## 1.10.9 — Discover every activity
- Assign Dusty Rose to scheduled review. Retain the category-first picker and blue selection states.
- Show all 24 existing activity modes, including not-ready modes, with available/total counts and helpful requirements. Do not start a game without enough valid words or due review items.
- No changes to vocabulary, question generation, scoring, scheduling or persistence.

## 1.10.8 — Consistent blue selection states
- Replace obsolete jade interaction colors with the approved blue palette in both themes, including active navigation, selected options, selected lessons, category outlines and primary actions.
- Preserve the category-first picker, icon palette, answer feedback, logo, games and vocabulary.

## 1.10.7 — Restore category-first game selection
- Restore the previous category-card interaction requested by the learner: start closed, open one category and show its games in a separate list, click again to close.
- Keep the approved light/dark palette, all 24 mode IDs, eligibility rules, the 1.10.6 grammar hotfix and all existing data. No changes to learning or persistence policies.
- Regressions cover initial closure, group switching, collapse, ineligible games and language changes.

## 1.10.6 — Activity startup hotfix
- Restore the missing plural and word-family question helpers. The activity hub checks every mode on startup, exposing a pre-existing missing-function error that stopped initialization.
- Add regression coverage of the actual question generator for all 24 modes and the full bundled catalogue; add early browser boot and palette assertions.
- Preserve the 1.10.5 design, public data, mode IDs and local storage. Bump offline cache version.

## 1.10.5 — Ruhig activity hub
- Introduce the approved soft-blue surround, warm neutral cards, Soft Indigo vocabulary accent and six distinct activity categories, with Dusty Rose reserved for future use.
- Keep all 24 mode IDs. Show direct rows and optional extra activities; hide unsupported modes/groups using actual language, source, filter, unique-pair and due eligibility. Add independent mistake/progress shortcuts.
- Minimise distractions in sessions; use labelled correct/near-miss/needs-practice feedback. Near misses remain incorrect. Speed defaults to untimed when there is no explicit preference; replace overview XP/level with actual answer counts. Preserve local learning and game contracts.
- Public starter library, domain TypeScript and storage formats unchanged.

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

## 1.9.4 — Catalogue by skill and situation
- The B2 library is regrouped into nine categories and 24 sections: speaking/writing and grammar first, then seven situation-based groups.
- Records, meanings, IDs and review progress are unchanged. A saved section selection is moved to the closest new sections once.

## 1.9.5 — Search, card editing and hardest words
- Search all words in the Library by German, English or Persian.
- Edit a word's English and Persian meaning, example and a personal note; restore the original at any time. Review cards follow a changed meaning. Edits are kept locally and included in backups.
- Progress lists up to 20 forgotten or difficult words, with a button to practise them.

## 1.9.6 — Dictionary-checked grammar data
- Noun articles and plurals compared with german-nouns; 134 structured plurals added.
- Verb forms added to 474 entries and "trennbares Verb" to 113, using german-pos-dict data. Sources and licence are in `data/ATTRIBUTION.md`.
- Headwords, meanings and review progress are unchanged.

## 1.9.7 — Smaller public library
- The public library now holds 454 records; other topic vocabulary was removed. Review progress is kept and reconnects if the same words are imported.
- Added 24 new everyday entries.

## 1.9.8 — Typing help
- Buttons for ä, ö, ü and ß under typed answers.
- A wrong answer that differs only by the article or one letter is explained; it is still graded wrong.
- Added 23 everyday entries (477 records).

## 1.9.9 — Small usability fixes
- Sentence building also accepts a time adverb swapping places with a pronoun subject, and says when other orders may be right.
- Games without content for the selected lessons are hidden.
- Deleting offers Undo; import, restore and rename use an in-app dialog. Leaving a running session still uses the browser dialog.

## 1.10.0 — Listen, write, track, import
- Listen to example sentences; save your own sentence for a word.
- Progress shows words recognised and produced, and reviews due.
- Import CSV, TSV or Anki plain-text notes. Anki .apkg packages are not supported.

## 1.10.1 — Synonyms and gender colours
- Added synonyms to 98 entries.
- The flashcard details label names only what the entry has.
- Brighter der/die/das colours.

## 1.10.2 — Content for empty games
- Added 24 everyday entries (501 records).
- Preposition, antonym, word-family and error-finding games now have content.

## 1.10.3 — Independent public starter catalogue
- Replaced the previous public catalogue with 132 independently composed, bilingual starter records in 11 sections and nine existing topics. Refreshed bundled practice examples, preserving supported games and import workflows. No older record IDs are reused.
- Marked public catalogue generation and record origin; reject stale or mixed public responses, falling back to the new standalone data.
- Map all 13 retired 1.9.4–1.9.6 public sections to remaining topics. Existing personal imports, review history, preferences and local edits are retained, but removed public items/edits are not automatically attached to new cards.
- Updated provenance, licensing scope and release documentation. No independent legal clearance, browser smoke pass or hosted deployment is claimed.

## 1.10.4 — Ruhig design
- Apply the shared light palette, a coordinated dark theme, calm surfaces, 22px cards, 14px controls and 52px touch targets.
- Add article shapes (square, circle, triangle) and a diamond for explicit plurals; retain the article or Plural label and the existing preference.
- Provide labeled revealed-card translations, plural and example rows, and keep additional explanations optional.
- Desktop: 230px navigation, centered content and a 240px daily progress/learning-path panel; focused sessions still hide navigation. Phone: one-column setup, bottom navigation and sticky flashcard controls.
- Read daily counts from existing activity and introduction counters. The path describes learning stages, not a measured mastery state.
- Public catalogue, exercise logic, TypeScript domain policies, review scheduling and storage contracts unchanged. Figtree is preferred locally; no new font binary or font network request.
