# Ruhig design system

## Light theme
| Token | Value |
|---|---|
| der / die / das / plural | #4683f2 / #e8548c / #22a063 / #c8620f |
| background / surface (1.10.5) | #f0f5fb / #fffefa |
| navigation / active (1.10.8) | #edf3fa / #c3d7f5 |
| primary action / selected outline | #35465c / #344e73 |
| text / muted | #2c333a / #59646a |
| divider / track / border | #dce4ec / #cbd8ec / #94a6c2 |
| progress | #4683f2 |
| again / hard / good | #f6dada / #f0ead2 / #d3eadb |

Dark mode uses equivalent semantic roles with lighter grammar markers and muted, dark rating surfaces. The existing W mark is unchanged.

## Components and interaction
- Square (der), circle (die), triangle (das), diamond (explicit Plural field). Keep the article/field label visible; do not infer plural from die. No small white text on saturated grammar colours.
- Cards: 22px radii, flat white/dark surface, no heavy shadow. Controls: 14px, at least 52px for primary interaction buttons. Preserve keyboard focus, reduced motion, RTL/LTR and user preferences.
- Labeled fields after reveal: actual stored plural, available translations, example. Missing fields are omitted, and the Persian translation is optional in English mode; definitions/synonyms are collapsible.
- Desktop: 230px menu, flexible central content and 240px progress rail. Focus routes hide main navigation and the progress rail to avoid distractions and accidental abandonment; settings remain accessible. Mobile: single column, bottom navigation outside sessions, sticky flashcard ratings/actions; session exit stays accessible.
- The learning path is Neu → Erkannt → Schreiben → Fest, translated in the two other UI languages. It is an informational guide, not a new scheduling algorithm or evidence of mastery. Daily progress derives from the existing new-word counter and recorded answers.
- Figtree is first in the Latin font stack, with system fallback when not installed. Previously licensed embedded Vazirmatn remains for Persian. No new font download, binary or remote font request was added. A verified locally bundled Figtree font is a separate licensing/packaging task.

## Boundaries
No public data, IDs, game contracts, review algorithms or persisted schemas change in this presentation release. Verify at narrow/wide widths in all three languages and both themes; check the sticky controls do not block content or keyboard focus. Full accessibility and real-device verification remain pending.

## Approved activity hub (1.10.5)
| Category | Accent surface | Accent ink | Modes |
|---|---|---|---|
| Vocabulary | #cad3ef | #414e83 | Flash quiz, both translation directions, definition, synonym, antonym, typing, guessing, listening, optional speed |
| Memory & matching | #ddcef2 | #5f3d87 | Memory, matching |
| Grammar | #c5dfc7 | #305c3c | Article, plural, verb conjugation, preposition |
| Collocations | #f9dda4 | #775021 | Collocations, Nomen-Verb-Verbindungen |
| Sentence practice | #f3bdb5 | #853e37 | Sentence builder, correction, blank |
| Word formation & spelling | #a9deda | #185b59 | Word family, scrambled letters |
| Scheduled review (Dusty Rose, 1.10.9) | #e8c8d6 | #704057 | Review due words |

- Use warm-white cards with coloured icon backgrounds, not coloured surfaces for whole cards. The dark theme uses separately tuned backgrounds and icon ink for each category. Category, grammar and answer-feedback colour roles are independent.
- Seven cards (six game families and scheduled review), responsive three/two/one columns depending on available width. Categories start closed. Click a category to reveal its games in the shared list below; clicking again closes it, and choosing a different category replaces the list. Re-entering Practice starts closed. Show all modes in the expanded category, with a not-ready label for unavailable ones and available/total counts on the category. Only permit starting a meaningful session with the selected source, meaning language, lessons and filter. Matching/memory need two unambiguous pairs. Scheduled review stays visible even if nothing is due; the mistake journal and progress remain independently accessible. Sample lessons remain in the library.
- One active primary Start/Check/Next action. In focused sessions the progress rail and navigation are hidden. Keep deliberate exit, speech, optional study actions and settings available.
- Correct (green/check), near miss (amber/approximate), needs practice (rose/cross); always keep text. A near miss is still graded as incorrect. Review state and scheduling rules stay unchanged. Speed is untimed by default when no explicit preference exists; timer remains opt-in. The progress dashboard now emphasises saved counts of answers and correct responses instead of XP and an artificial level.
- The colour contrast unit test covers explicit category/feedback text colour pairs and primary controls in both themes. This is not a full rendered accessibility audit. Validate keyboard, zoom, touch, RTL and actual device behavior before publishing.
- Freeze this visual direction unless observed learner feedback identifies a usability issue. Do not equate style choices with clinically validated ADHD outcomes.

## Shared selection palette (1.10.8)
Use the blue active surface, selected outline and primary action tokens across navigation, source tabs, checkboxes, selected lesson rows, pairing and game choices. Dark active surface: #354d6d; dark primary/outline: #c3d7f5. Category icons, feedback, grammatical cues and the W logo are unchanged. Expanded categories retain neutral cards with a blue outline.

## 1.10.9 — Review accent and activity discovery
Use the former Dusty Rose reserve for the scheduled-review icon in both themes. All 24 existing modes remain discoverable within their category. Selecting a not-ready mode explains the requirement without starting a session. Blue interaction and answer-feedback roles are unchanged.

## 1.10.10 — Adjective endings
Grammar contains five activities, including Adjektivendungen (25 activities overall). Reuse the same category card, input, check feedback, results and retry UI. Show the German sentence and stem with an ending blank, then case, gender, declension rule and completed sentence after grading.
