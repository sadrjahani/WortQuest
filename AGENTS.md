# Development guide

## Before making changes

- Read ROADMAP.md, ARCHITECTURE.md, docs/SYSTEM_DESIGN.md, DESIGN.md, PEDAGOGY.md, TESTING.md and docs/LIBRARY.md.
- Keep product, content and engineering work distinct. Prefer incremental changes, clear domain contracts and safe text rendering.
- Preserve working games, the WortQuest logo, existing lesson keys, user preferences, progress and backup compatibility. Avoid unnecessary dependencies and rewrites.
- Keep standalone HTML, GitHub Pages and local Docker/uv workflows usable. No backend or external data transfer without an explicit architecture decision.

## Learning experience

- Keep the interface calm, minimal, mobile-friendly and keyboard-friendly; use progressive disclosure, short sessions, accessible contrast, visible focus and supportive feedback.
- Preserve light/dark themes and FA/EN/DE interface options (English for new users). Keep meaning language separate from interface language and respect RTL/LTR.
- Use natural German terminology. Distinguish exposure, active recall, scored practice and review; do not conflate their results.
- Treat planned features, including new review algorithms and broader level coverage, as planned until implemented and verified.

## Vocabulary and imports

- Build an independent thematic catalogue. Start with B2; use broader topics rather than textbook titles or lesson numbers, and group labels as `Level · Topic · Subtopic`. Keep stable leaf keys independent of labels.
- Follow the pedagogical goals of each topic. Choose appropriate learning areas (Grundwortschatz, Erweiterter Wortschatz, Kollokationen, Nomen-Verb-Verbindungen, Redemittel, Wortbildung, Wortfamilien, Verbkonjugation, Grammatik im Kontext, Lesewortschatz). Do not create empty categories or duplicate an item solely for another classification. Additional semantic classifications are descriptive until implemented as filters.
- Preserve the seven core Excel headers: `Deutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag`. One item/sense per row; verify articles, plurals, case, reflexive forms, translations and examples. Merge true duplicates; retain distinct meanings. Leave uncertain fields blank rather than guessing.
- Use the existing optional exercise fields and exact accepted syntax (see README.md). Do not claim an exercise is available for a record without eligible data. Verb quizzes currently use the existing verb bank.
- Keep the in-app three-language import guide, downloadable template, and docs/EXCEL_PROMPT.md aligned with the real importer. Do not imply AI conversion occurs inside WortQuest or that Tag automatically creates groups.
- Keep personal imports separate from public content. Use independently authored or permission-verified public packs, document provenance and review rights. Do not treat free downloads or rewritten examples as automatic redistribution permission. Never commit private workbooks, private-library JSON, backups, secrets, source-book assets or unlicensed content.

## Quality and release

- Use synthetic fixtures in automated tests. Run `python scripts/check.py --require-public` before publishing; keep the manifest and standalone data in exact agreement and enforce the private-file exclusion. Review changes and staged files before pushing.
- When available, run the browser smoke test; check mobile layout, keyboard behavior, dark/light and FA/EN/DE, import, selection, practice and review.
- Record actual test results and pending checks in TESTING.md. Do not claim complete accessibility, localization, scheduling, legal clearance or deployment without evidence.
- Update CHANGELOG.md and relevant documentation. Record significant architecture decisions in docs/adr. Keep public content release gates intact; do not bypass a failing rights or regression check.

## Stable visual direction
- The approved Ruhig system is documented in docs/DESIGN_RUHIG.md. Use Soft Indigo for Vocabulary and use Dusty Rose for scheduled review. Keep category accents, grammatical cues and feedback independent. Extend existing tokens rather than redesigning them without user feedback. Preserve all mode IDs and use real eligibility for starting rounds; all 25 activities remain discoverable. Do not equate a colour choice with a proven learning or clinical effect.

- Preserve the category-first game picker: category cards initially closed; clicking a category reveals only its games in the shared list. Do not flatten categories or otherwise change the learning flow when asked for colour or typography changes.

- Use shared blue selection and primary-control roles in both themes; green correctness, category icon accents and the W logo remain independent. Do not change navigation or category arrangement to fix a colour issue.

- Keep independent grammar exercise IDs and histories separate from vocabulary cards. Adjective ending practice uses its own original bank; plural answers accept optional nominative plural die, not other articles. Preserve these rules in journal retry.
