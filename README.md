# WortQuest

A calm, multilingual German vocabulary learning game. **Pre-refactoring package v1.5.4** — engineering migration planned, not yet implemented.

[![Live Demo](https://img.shields.io/badge/Live_Demo-WortQuest-176B70?style=for-the-badge)](https://sadrjahani.github.io/WortQuest/)

**[Play WortQuest Online](https://sadrjahani.github.io/WortQuest/)**

No installation or registration required.
Available on desktop and mobile.
## Run locally
Open `index.html` in a modern browser, or use one of:

```sh
uv run python -m http.server 8501 --bind 127.0.0.1
# or
docker compose up --build
```

Visit http://localhost:8501. Use the built-in examples or import your own workbook. No personal vocabulary is included.

## Features
23 learning modes, memory cards, vocabulary quizzes, collocations, noun–verb connections, preposition practice, local progress, backup/restore, light/dark themes and partial German/English/Persian UI localization. Advanced modes require eligible data. Review scheduling is heuristic, not FSRS.

## Import schema
`Deutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag / بخش کتاب`

## Development
Run `python scripts/check.py` with Python 3.10+ and Node.js 22+. See [roadmap](ROADMAP.md), [architecture](ARCHITECTURE.md), [system design](docs/SYSTEM_DESIGN.md), [design](DESIGN.md), [pedagogy](PEDAGOGY.md), [testing](TESTING.md) and [contributing](CONTRIBUTING.md).

## Deployment
GitHub Pages: Settings → Pages → Deploy from a branch → main / root. This package has not been published. Review security and browser QA before public release.

## Privacy and license
Data is stored in the browser, not synchronized. Export a backup before moving origins. Speech synthesis depends on browser/OS voices; offline processing is not guaranteed. MIT license; confirm copyright attribution before public release.

See [Persian engineering guide](docs/ENGINEERING_GUIDE_FA.md). Grammar example buttons load separate lessons; press Start after loading.


## 1.5.5
Choose personal or practice library, select lessons, then choose a game. Import preview requires confirmation. XLSX only; CSV/JSON vocabulary import remains planned.


## V1.5.7
Session review and retry mistakes. Session detail is temporary; existing progress remains local.

### Mistake journal
Stores the latest 2,000 incorrect attempts locally. Filter by lesson/game, retry an exact question, or clear the journal. JSON backups include the journal.


## V1.5.10 — Exam preview
Dark category colors; expanded local curated verb bank. No external dataset imported. Motion verbs use intransitive motion context; modal perfect forms are standalone, not Ersatzinfinitiv. Browser QA pending.


## Exam Edition beta
Open index.html in a modern browser or deploy the repository root using GitHub Pages (Settings → Pages → Deploy from a branch → main / root). No server required. Progress is local; export backups. Do not commit private lesson files.
