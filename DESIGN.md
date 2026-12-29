# WortQuest — Quiet Play
Preserve the W logo. Calm semantic colors, visible red cross without XP penalties, RTL/LTR, short sessions, keyboard focus, reduced motion, natural German terminology, Persian/English feedback. Quality gate: language, pedagogy, UI, UX, accessibility, data, regression, privacy. WCAG AA is a goal, not a certified result. Roadmap: FSRS, personalization, public launch, multiplayer.

## Target design system
Quiet Play: semantic color tokens, consistent spacing, calm feedback, no punitive XP loss, visible red cross plus text, keyboard focus, reduced motion. Preserve logo. Target Vazirmatn for Persian, Inter for Latin, optional Manrope headings; font integration is pending. Separate interface language from translation language; full RTL/LTR and localization pending. Use human-centered design and test with learners; no claim of clinical benefit or WCAG certification.


## Botanical library UX
User chooses files and lessons. Practice examples are separate. Color families supplement text labels; no punitive feedback. WCAG and mobile validation pending.

### Visible signifiers
Globe plus localized interface-language label: recognition over recall; icons accompany text, never replace it. Game family icons use consistent line weight and semantic grouping.


## Session review
Supportive feedback, actual and expected answers, optional all-answer view. Rounded square-proportion SVG icons; preserve brand.


## 1.5.9 UX
Progressive disclosure: six category cards, one expanded group, explicit selection and optional settings. Preserve native keyboard controls and existing game engine.


## V1.5.10 — Exam preview
Dark category colors; expanded local curated verb bank. No external dataset imported. Motion verbs use intransitive motion context; modal perfect forms are standalone, not Ersatzinfinitiv. Browser QA pending.


## First-use guide
Three short steps, dismissible and reopenable; no mandatory tour.

### 1.6.1
Keep Botanical product identity, use system typography and link to creator portfolio. Theme control is visible in header. Exact portfolio CSS matching remains pending.

## 1.6.5 — Learn or practice
Expose session size immediately before the activity choice; show the actual round size (and the eight-pair limit for memory/matching). The focused study surface uses the existing face, ink and border tokens with no flipping animation, timer, error indicator or score. Show optional language and example fields only when available, and offer labeled navigation and temporary review marks.

## 1.7.0 — Focused navigation
Use a five-item labeled main navigation (Home, Library, Learn, Practice, Progress), with an activity chooser after lesson selection. Keep the existing logo, rounded line icons and semantic colors. Display a compact selection summary in setup views, and use an explicit Continue action. In focused sessions, remove the main navigation, unrelated settings, and footer; provide a visible End session action. Results are distinct views, with retry actions and a route back to learning or practice. Move focus to the new heading and keep dark/light and RTL/LTR support. The new flow is designed for low cognitive load; accessibility and actual-device validation are pending.

## 1.7.1 — Meaning language
Place the English/Persian meaning-language selector beside session length on Learn/Practice setup, separate from the header's interface-language selector. Show actual translation direction on vocabulary game buttons. English rounds omit Persian-only context; Persian study retains both available translations. Offer a specific empty-state message when the selected language has no eligible translations.

## 1.7.4 — Start simply, recall actively
Home's primary action starts at most ten flashcards without more choices. Four direct shortcuts support learners who already know what they want to do. The instructional guide is optional and collapsed. The ready-made library presents a consistent level · theme · subtopic title. The study setup exposes the meaning language and direction; the session initially displays one prompt, then reveals the answer and three clearly labeled self-assessment choices. Optional details are collapsed unless they are the only available answer context. Manual marks apply to the current session; the rating records review dates locally without affecting scores. Text labels accompany semantic colors, with the established light/dark palette and responsive layout. Keys 1/2/3 select a rating only after revealing the answer; Space reveals it outside interactive controls. Actual browser, contrast and learner testing remain required.

### Thematic library cards (1.8.0)
Use one collapsed card per level and shared topic. The title/folder button expands details; a separate, plainly labeled checkbox toggles the entire topic. Selected/total section and word counts remain visible even when collapsed. The parent checkbox is indeterminate when some sections are selected; leaf selection does not close the card. Use existing theme tokens, native checkbox semantics, visible focus, logical spacing for RTL, and text instead of color alone to convey selection. Legacy single lessons remain directly selectable.

### Vocabulary import guide (1.8.1)
Place an optional native disclosure next to the existing import action. Use a mobile-friendly definition list for exact headers and representative values, a separate optional advanced section, and a read-only prompt with copy and download controls. Render help in the selected FA/EN/DE interface language, respect RTL/LTR and light/dark tokens, and expose truthful clipboard success/fallback feedback. The learning path remains unchanged.

## 1.10.4 — Ruhig
See [Ruhig design system](docs/DESIGN_RUHIG.md) for the approved palette and responsive rules. Cards use flat surfaces; gender is conveyed by article text and shape as well as colour. The new daily panel reads existing counters; its learning path is informational, not a mastery classifier. Preserve the logo, reduced motion, focus, language and theme preferences. No learning-outcome or accessibility certification.

## 1.10.5 — Activity hub and visual roles
The approved [Ruhig design tokens](docs/DESIGN_RUHIG.md) distinguish category navigation, article/grammar cues and answer feedback. Group headings and names are explicit and cannot require colour alone. Cards are warm neutral, accents are on icons only, and the user chooses supported games directly. Native disclosure limits overflow choices. Use a single strong primary action, preserve keyboard focus, and hide nonessential progress/navigation in an active round. Reserve Dusty Rose rather than adding arbitrary colours.

## 1.10.7 — Category-first navigation restored
Keep the agreed 1.10.5 colours and neutral cards. Practice opens with category buttons only; activate one to reveal its eligible game list below. Collapse on a second click or replace the list when choosing another category. Do not expose all game rows before a category is chosen.

## 1.10.8 — Selection color correction
Use the shared blue selection and primary-action tokens, not category or correctness colors. Keep the 1.10.7 flow, category icon accents and neutral cards.

## 1.10.9 — Discoverability correction
Use Dusty Rose for scheduled review. Display all category cards and all modes in the expanded category, including explicit not-ready states. Eligibility governs launch, not discovery. Preserve the existing layout and feedback palette.
