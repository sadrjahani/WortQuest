# Testing and quality gate
Run `python scripts/check.py`: static HTML checks and inline JavaScript syntax via Node. This does not execute games.

Pending manual/browser regression: all 23 modes; import valid/malformed/empty XLSX; preposition, NVV and collocation eligibility; memory mismatch and keyboard controls; stop/restart; backup/restore; local persistence; language switching and mixed RTL/LTR; speech availability; light/dark contrast; mobile layout. Use synthetic data only. Future: Vitest domain tests, Playwright E2E, axe checks, visual regression, security review. Record browser/version, steps, expected/actual and result. No certification or complete functional coverage claimed.

Manual regression: load each of Pluralbildung, Wortfamilien and Fehler finden examples, press Start, submit correct/incorrect answers, switch lesson, confirm existing imported vocabulary remains. Test explicit plural format and optional columns. Browser QA pending.


## 1.5.5
Static checks only; manual browser tests required for import, selection persistence, sample isolation, rename/delete, dark mode and all games.

V1.5.6: static syntax and ID checks only; browser interaction, all-person quiz and accessibility review pending.


## V1.5.7
Static checks only; manually verify all game modes, timeout, retry, matching and language changes.

### Journal regression
Wrong answer → open journal → reload → filter → retry → backup/restore → clear. Check all three languages and memory mismatches. Browser verification pending.


## 1.5.9 manual checks
Open/close each category; select all 24 modes; switch languages; test quick import/demo, mobile, dark mode and journal regression.


## V1.5.10 — Exam preview
Dark category colors; expanded local curated verb bank. No external dataset imported. Motion verbs use intransitive motion context; modal perfect forms are standalone, not Ersatzinfinitiv. Browser QA pending.


## Exam beta
Check first-use guide, language switching, dismissal persistence, sample game and mobile layout.

### 1.6.1
Check fresh English/light defaults, toggle both ways, reload preferences, switch FA/DE, verify footer links.

## 1.6.5 — Session controls and study
Executed on 2026-12-19 with Python 3.12 and Node 24:
- `python scripts/check.py`: passed HTML ID and JavaScript syntax checks, plus seven Node session-policy tests.
- Synthetic policy tests cover accepted session lengths, pair caps, study-card eligibility and deduplication, navigation and review marks, filtered game pools, safe book labels and a synthetic 40,000-row input (20,000 distinct records). This is not a browser latency benchmark.
- `scripts/browser_smoke.py`: prepared for mobile viewport, language/theme switching, study navigation and marks, non-scoring behavior, count persistence, and game smoke coverage. Attempted locally; Chromium could not start because its executable was missing. No browser assertions executed.
- Docker build and real-device QA not run. Existing broader regression checklist still applies.

To run the optional browser smoke test:
```sh
uv run --with playwright python -m playwright install chromium
uv run --with playwright python scripts/browser_smoke.py
```

## 1.7.0 — Navigation & Learning Experience
Executed on 2026-12-20:
- `python scripts/check.py`: passed HTML ID checks, inline JavaScript syntax, seven existing session-policy tests and six navigation tests (13 total).
- Navigation tests execute the route policy and view controller with synthetic DOM/history adapters; cover exclusive view activation, empty-selection guards, transient deep-link recovery, browser Back confirmation/cancel logic, progress route refresh, and document structure. They do not execute in a real browser.
- Updated `scripts/browser_smoke.py` for the actual new route flow, independent study and result screens, preserved marks and count, game results, back navigation, language/theme and mobile viewport. Attempted Chromium launch; browser executable was missing (exit 127), so browser assertions did not run.
- Existing B2 JSON library and W logo checked byte-for-byte against the previous package. No new textbook assets. Docker build and real-device QA not run.

## 1.7.1 — English vocabulary practice
Executed on 2026-12-20:
- `python scripts/check.py`: passed HTML IDs and JavaScript syntax, plus all 19 session/navigation tests.
- Six new tests cover both directions with English-only/Persian-only words, pair deduplication in English, language-aware eligibility, flashcard content, legacy journal compatibility, and the actual question generator for translation and German-only games.
- Expanded the optional browser smoke test to cover the meaning-language selector, English-only lesson, both translation directions and independent interface/translation persistence. Chromium launch failed because its executable was missing; no real-browser assertions ran.
- Existing bundled B2 library is unchanged (888 records, 876 with nonempty English fields, including any repeated vocabulary across packs). Full linguistic verification, device tests and Docker build are pending.

## 1.7.2 — Thematic vocabulary catalog
Executed on 2026-12-20:
- `python scripts/check.py`: passed HTML IDs and JavaScript syntax, plus all 21 session/navigation tests. Catalog tests use synthetic labels and verify stable-key display, custom labels, level detection and valid/invalid manifest loading.
- Cross-checked all seven manifest packs (888 records) against the offline HTML fallback; verified titles, levels, unique keys, counts and review-status metadata.
- Compared existing B2 pack files byte-for-byte with 1.7.1; unchanged. No new vocabulary or learning modes.
- Updated the browser smoke test for the new personal labels. Launch attempted with both the default Playwright browser and system Chromium; both were missing the actual browser executable, so no browser assertions ran. Real-browser QA, Docker build, linguistic review and public content-rights review remain pending.

## 1.7.4 — Quick start and flashcard review
Executed on 2026-12-20:
- `python scripts/check.py`: passed HTML IDs and inline JavaScript syntax, plus all 29 Node tests. New coverage: reverse eligibility, separate review identity, intervals and early-repeat policy, reveal-gated rating, re-rating, due-only queue order, invalid-record filtering, retention cap, JSON roundtrip, quick-start cap/fallback, and the actual study controller using synthetic DOM adapters.
- Manifest and standalone fallback agree for all seven catalog packs, 888 records. Verified earlier pack data and logo are byte-for-byte unchanged.
- Updated the optional Chromium smoke test with first-use quick start, rating persistence, reverse recall, language/theme and reload assertions. Attempted browser launch, but no Chromium executable was available; no real-browser assertions ran. Existing browser/device, all-game, accessibility, Docker and content-rights reviews remain pending.

## 1.7.5 — Public beta / private vocabulary import
Executed on 2026-12-20:
- `python scripts/check.py`: passed HTML IDs and inline JavaScript syntax, plus all 33 Node tests (four new safe private import and merge tests). Public sample/manifest/fallback check: seven packs and 56 records, all explicitly tagged original-demo.
- Ran actual private companion validation against the shipped import and merge policies outside the public directory: 888 records accepted, seven labels, 888 personal records preserved alongside 56 public demo records. Confirmed all original personal record fields were retained except the public-only sourceType, which is deliberately set to personal on import.
- Checked all previous pack paths are reused, demo identifiers do not collide with previous lesson keys, no exact full definition or example matches between the two data collections, and the logo is unchanged. No private import file is packaged in the public archive.
- Updated the optional Chromium smoke test with a synthetic private JSON import and reload. Browser launch failed because its executable was unavailable; actual browser assertions, real-device QA and a full legal/linguistic review remain pending.

## 1.7.6 — Content-review candidate
Executed on 2026-12-20:
- All 35 Node policy tests, HTML ID and inline-JS syntax checks passed.
- Compared every Public workbook row to the supplied Reviewed workbook and internal ID map; 266 selected rows and 609 withheld. Verified all seven fields of each selected row against its source, all 7 pack counts, manifest/embedded parity, and absence of workbooks, PDFs and private import payloads from the delivered package.
- Validated actual bundled question eligibility using extracted JavaScript functions (not browser tests): both meaning languages and both flashcard directions have 266 eligible records; 27 NVV, 74 collocation (including NVV), 34 preposition gaps, 19 plurals, 106 articles and 6 entries linked to the existing verb bank in all three tenses. The separate practice examples remain available for other data-dependent games.
- The previous markup and stylesheet are unchanged except the version label; storage keys, existing session/game settings and seven catalog lesson keys are unchanged. Only the candidate manifest loader and annotated-headword verb lookup differ in runtime logic.
- The public release gate deliberately exits with a failure for the review-only manifest. Source/selection rights and earlier public history are still pending review.
- Playwright launch attempted, but Chromium executable unavailable; no browser assertions executed. Real device, accessibility, Docker and full linguistic QA remain pending.

## 1.7.7 — Public beta / workbook import handoff
Executed on 2026-12-20:
- Public release check passed: 37 Node policy tests, static HTML/JavaScript checks, seven original-demo packs (56 records) and exact embedded fallback parity, with the template hash allowlist and private-document exclusion.
- Checked the actual five-row workbook with an Excel reader; the seven headers and all values survived export. Workbook typography and formula checks passed; the rendered sheet was inspected.
- Executed the actual XLSX parser in Node with a lightweight XML DOM adapter, using the shipped sample workbook; all five records including Persian and English meanings imported correctly. This is not a real-browser test.
- Validated the separate 266-row private library against the actual import/merge policies outside the public directory: seven distinct personal sets, 266 accepted records, six verb lookup fields retained, and all 56 original public rows kept. The private payload is deliberately excluded from the archive.
- Confirmed the public library is byte-for-byte identical to 1.7.5 and UI markup/CSS identical to 1.7.6 except version. No changes to saved selection, review or game keys. Actual browser, device, accessibility and Docker QA remain pending; Chromium executable was unavailable in the preceding attempt.

## 1.8.0 — Thematic library groups
Executed:
- `python scripts/check.py --require-public`: 42 Node tests passed (including five new group-policy/renderer tests), static markup and JavaScript syntax, catalog parity (7 original-demo packs, 56 entries), publication gate and sample workbook allowlist.
- Group tests use synthetic entries and a lightweight DOM adapter, covering source/level isolation, full/mixed/empty selection, unchanged leaf keys, collapsed disclosure, counts, and localized parent labels.
- Chromium smoke test extended for whole-topic/individual selection, collapsed details, RTL and dark theme. Launch was attempted, but the Chromium executable was missing; browser assertions and real-device visual QA are pending. Full accessibility compliance and deployment are not verified.

## 1.8.1 — Import guide
Executed:
- `python scripts/check.py --require-public`: all 48 Node tests passed, including six guide tests (localized prompt/header contract, exact embedded workbook bytes, language switching, download names/chooser delegation, successful and failed clipboard paths, and collapsed default markup). Static HTML/inline JS checks and public catalogue gate passed.
- Verified the public catalogue files and starter workbook are byte-for-byte unchanged from 1.8.0. No new vocabulary or storage changes.
- Extended browser smoke assertions for mobile guide disclosure, download bytes, prompt localization and width. Attempted Chromium launch; browser executable missing (exit 127), so browser assertions were not executed. Device/visual/accessibility QA remains pending.
- Re-ran the public release gate after the contributor-guide update: all 48 tests and static/content checks passed; application code, template and public catalogue unchanged.

## 1.8.2 — B2 friendship vocabulary
Executed:
- `python scripts/check.py --require-public`: 48 Node tests passed, static markup and JavaScript syntax, catalogue parity (12 packs, 245 records), provenance status and starter-workbook/private-file exclusion passed.
- Validated the supplied App workbook directly: exact seven headers, 189 distinct headwords with both translations, 5 subtopics and 8 learning areas. Compared the seven supplied fields for every row to the new JSON packs; all matched (blank cells represented as empty strings). Confirmed 14 explicit noun–verb pairs and 26 explicit collocation pairs, and byte-for-byte preservation of every university starter pack.
- Executed the existing grouping, selection and phrase eligibility functions in Node against the delivered catalogue: two topics, five friendship sections, 189 selected records, 189 eligible for either meaning language, 14 for noun–verb practice and 40 for collocation practice (includes NVV). These are data-integrity checks, not interactive browser tests.
- Compared the HTML with 1.8.1: aside from data, the version label and topic-neutral Quick start fallback text, all code and markup were identical.
- Extended optional browser smoke assertions for both topic cards, selection counts and collapse state. Attempted system Chromium launch; its actual executable was missing (exit 127), so no browser assertions executed. Real-device, accessibility and Docker checks are pending. Source-by-source linguistic and legal review is not claimed.

## 1.8.3 — Topic display order
- Executed the public release check: all 50 Node tests passed (including two new synthetic ordering and selection-preservation tests); markup, JavaScript syntax, catalogue metadata and offline parity, and private-file exclusion passed.
- Evaluated the actual catalogue with the grouping policy: friendship is the first topic (189 entries), university second (56). All pack JSON files, the standalone vocabulary array and default-selection initialization are identical to 1.8.2.
- Updated the browser smoke assertion for the first topic. Browser launch was still blocked by the missing Chromium executable; no browser assertions executed.

## 1.8.4 — B2 professional life vocabulary
- Executed the public release check: all 50 Node tests passed; unique markup IDs, JavaScript syntax, catalogue metadata and offline parity (17 packs, 454 records), and workbook/private-file exclusion passed.
- Compared all seven input fields for all 209 source rows against their JSON records (empty cells become empty strings). All records matched. Confirmed five semantic subtopics, two meaning languages, 21 explicit collocation entries, 19 explicit noun–verb entries, and all 12 prior packs byte-for-byte unchanged. Four repeated headwords have distinct workplace examples. Aside from data and version label, HTML is unchanged.
- Executed the existing grouping/selection and phrase policies in Node against the delivered catalogue. Display order is friendship (189), professional life (209), university (56); selecting the professional topic includes all 209, each with both translations. The phrase policies expose 19 NVV and 40 collocation items (including NVV).
- Updated optional browser smoke assertions for professional-life order, five leaf sections, mixed selection and counts. System Chromium launch failed because its executable was missing (exit 127); no real-browser assertions ran. Independent source/rights and full linguistic audits remain unverified.

## 1.8.5 — B2 media and education vocabulary
- Executed the public release check: all 50 Node tests passed; markup, JavaScript syntax, catalogue metadata and offline parity (27 packs, 761 records), and workbook/private-file exclusion passed.
- Compared every seven-column value of the two supplied App workbooks to the generated packs: 212 media records and 95 education records, each with both meanings. Confirmed 10 new subtopics, 62 explicit phrase fields, and all 17 previous packs byte-for-byte unchanged. Eleven shared headwords have new contextual examples; one reflexive sense annotation is kept without an ambiguous gap. Only catalogue data and the version label changed in HTML.
- Evaluated the grouping, selection and phrase policies with the delivered records: correct topic order and counts (189, 209, 212, 95, 56); selecting either new topic includes all its rows. Media has 19 eligible NVV and 43 collocation entries (including NVV); education has 6 eligible NVV and 19 collocation entries (including NVV). Both translation languages cover all 307 new rows.
- Expanded the optional browser smoke assertions for both new topics and all 761 selected records. Chromium launch attempted; the system executable was missing (exit 127), so no browser assertions executed. Independent source/rights and full linguistic audits remain unverified.


## 1.8.6 — B2 wellbeing and city-life vocabulary
- Executed the public release check: all 50 Node tests passed; markup, JavaScript syntax, catalogue metadata and offline parity (37 packs, 999 records), and workbook/private-file exclusion passed.
- Compared all seven input fields for all 238 source rows against the generated packs: 113 wellbeing and 125 city-life entries across 10 subtopics, each with both translations. Confirmed 30 explicit phrase fields and preservation of the three expressions without a usable final infinitive. Twelve overlapping headwords have distinct examples. All prior 27 packs and 761 records were preserved byte-for-byte; HTML differs only in catalogue data and version.
- Executed actual grouping, selection and phrase eligibility policies in Node. Topic counts in order: 189, 209, 212, 95, 113, 125, 56. Each new topic supports full selection and clearing; each has five eligible NVV and 15 eligible collocation entries (including NVV), with complete English and Persian meaning coverage.
- Extended optional browser smoke assertions for the new groups and 999 selected entries. Attempted Chromium launch; the system wrapper could not find its actual executable (exit 127), so no real-browser assertions ran. Independent linguistic/rights review, real-device and Docker QA and deployment remain unverified.


## 1.8.7 — B2 family and nutrition vocabulary
- Executed the public release check: all 50 Node tests passed; markup, JavaScript syntax, catalogue metadata and offline parity (47 packs, 1,270 records), and workbook/private-file exclusion passed.
- Compared all seven input fields for all 271 source rows against the generated packs: 127 family and relationship entries and 144 nutrition and lifestyle entries across ten subtopics, each with both translations. Confirmed 32 explicit phrase fields. Twenty-three overlapping headwords have distinct examples. All prior 37 packs and 999 records were preserved byte-for-byte; HTML differs only in catalogue data and version.
- Executed actual grouping, selection and phrase eligibility policies in Node. Topic counts in order: 189, 209, 212, 95, 113, 125, 127, 144, 56. Both new topics support full selection and clearing. Family has seven eligible NVV and 17 eligible collocations (including NVV); nutrition has five eligible NVV and 15 eligible collocations (including NVV).
- Extended optional browser smoke assertions for nine topics and 1,270 selected records. Attempted Chromium launch; the system wrapper could not find its actual executable (exit 127), so no real-browser assertions ran. Independent linguistic/rights review, real-device and Docker QA and deployment remain unverified.


## 1.8.8 — B2 university and services vocabulary
- Executed the public release check: all 50 Node tests passed; markup, JavaScript syntax, catalogue metadata and offline parity (57 packs, 1,847 records), and workbook/private-file exclusion passed.
- Compared all seven input fields for all 577 source rows: 436 university and 141 service entries, each with both translations. Confirmed 134 explicit phrase fields; 14 annotated or alternative expressions remain without explicit gaps. One canonical spelling is selected for infrage stellen without changing its complete headword. There are 42 headwords shared with prior contexts; one example sentence matches a previous record but the other lexical fields differ. All 47 prior packs and 1,270 word records are unchanged.
- Executed actual grouping, selection and phrase eligibility policies in Node. Topic counts in order: 189, 209, 212, 95, 113, 125, 127, 144, 492, 141. Selecting the seven original university keys still includes exactly 56 original entries and shows a partial selection of the unified topic. Full-topic selection and clearing work on both new topics. New university records expose 42 NVV and 105 collocations (including NVV); service records expose 13 NVV and 32 collocations (including NVV). Both have complete Persian and English meanings.
- Extended optional browser smoke assertions for ten topics, merged university selection, and 1,847 selected records. Attempted Chromium launch; system executable missing (exit 127), so no real-browser assertions ran. Independent linguistic/rights review, real-device and Docker QA and deployment remain unverified.

## 1.8.9 — Learning fixes
- Public release check passed: all 53 Node tests (including three new answer-policy tests), markup, JavaScript syntax, catalogue parity (57 packs, 1,847 records) and private-file exclusion.
- Chromium spot check at 390 px: quick start, German-to-meaning multiple choice and typed answers ran without page errors.
- `scripts/browser_smoke.py` does not pass: a visibility assertion at line 156 fails, both before and after this change.
- Real-device, Docker and deployment checks were not performed.

## 1.9.0 — One review memory
- Public release check passed with 54 Node tests, catalogue parity (57 packs, 1,847 records) and private-file exclusion.
- Chromium: import of seeded 1.8.x data, a flashcard rating, a typed game answer, reload, and restore of an old-format backup over `file://` ran without page errors.
- `scripts/browser_smoke.py` still fails at line 156, as before this change.
- Real-device, storage-quota, Docker and deployment checks were not performed.
- After duplicate removal and seven entry corrections: public release check passed with 54 Node tests and catalogue parity (57 packs, 1,710 records).

## 1.9.1 — Guided daily practice
- Public release check passed with 55 Node tests and catalogue parity (57 packs, 1,710 records).
- Chromium at 390 px over `file://`: topic onboarding, a first daily session, and typed recall after editing stored dates ran without page errors.
- `scripts/browser_smoke.py` was not updated for the new navigation and does not pass.
- Real-device, screen-reader, Docker and deployment checks were not performed.

## 1.9.2 — Accessibility, source layout and offline install
- Build up-to-date check and public release check passed (55 Node tests).
- axe-core 4.10.3 (WCAG 2 A/AA rules) reported no violations on the main screens in light and dark at 390 px in Chromium.
- Offline reload through the service worker worked on a local server.
- Screen-reader, 200% zoom, real-device install, Docker and deployment checks were not performed. `scripts/browser_smoke.py` still does not pass.

## 1.9.3 — Daily practice fix and browser test
- Public release check (55 Node tests), build up-to-date check and `scripts/browser_smoke.py` passed in Chromium at 390 px.
- Real-device, screen-reader, Docker and deployment checks were not performed.
