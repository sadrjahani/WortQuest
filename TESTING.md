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
