# WortQuest

WortQuest is a local-first German vocabulary learning game with flashcards, quizzes and grammar practice, designed for short, focused study sessions.

**Version 1.10.13 — Ruhig · Public beta candidate**

[![Live Demo](https://img.shields.io/badge/Live_Demo-WortQuest-176B70?style=for-the-badge)](https://sadrjahani.github.io/WortQuest/)

The Ruhig visual system uses light blue-gray surroundings, warm-white activity cards, distinct category-icon colours, explicit grammar labels with geometric cues and responsive study and progress layouts. The practice hub groups 25 activity modes; all activities are discoverable; unavailable activities show readiness and their requirements. The category cards start closed; click one to reveal its games in a separate list. Only one category opens at a time. Adjective endings provides 96 independent grammar prompts with feedback, and plural practice accepts the optional nominative plural article die. Selected controls use the shared blue interaction palette, independently of category and answer colours. The speed game is untimed by default unless a timer preference has been set. See [the design notes](docs/DESIGN_RUHIG.md).

## Get started

1. Open [WortQuest online](https://sadrjahani.github.io/WortQuest/).
2. Choose **Quick start** for ten flashcards, or open **Library** to choose a topic or add your own vocabulary.
3. Choose **Flashcards** or **Practice**. Set your meaning language and number of words, then start.

The built-in library contains 132 independently composed B2-targeted starter records in 11 sections and nine topics. Each has a German explanation and example plus Persian and English meanings. This is a starter set, not a textbook-aligned course or a complete B2 syllabus. See [docs/LIBRARY.md](docs/LIBRARY.md).

Upgrading from an earlier version? Your existing personal imports and review stores remain local. The old bundled vocabulary has been replaced; its old card IDs and associated edits do not automatically apply to the new items. Export a backup before updating, and import your own permitted study files for class-specific vocabulary. Do not treat backup restore as a way to restore the retired bundled library.

## Add your own vocabulary

Open **Library → Create your own vocabulary file** for the seven-column example, optional exercise fields, the downloadable Excel template, and a copyable AI prompt in English, German or Persian. The guide works in the standalone HTML without an internet connection. You can also use the [English prompt](docs/EXCEL_PROMPT.md) with your own notes, vocabulary lists or permitted book extracts. WortQuest imports Excel; it does not convert books or call an AI service.

[Download the Excel template](examples/WortQuest-Vocabulary-Template.xlsx?raw=true) and replace the example rows with your own words. Keep the column headers in the first row and save the file as `.xlsx`.

| Column | Contents |
| --- | --- |
| Deutsch Wort | German word or expression; include the article for nouns |
| Definition | German explanation |
| Synonym | German synonym or equivalent |
| Beispiel | German example sentence |
| معنی فارسی | Persian meaning |
| English | English meaning |
| Tag | Optional topic or level label |

Only **Deutsch Wort** is required for importing a row. Include at least the meaning or context needed for useful flashcards; translation activities require a meaning in the selected language. Leave unavailable fields blank. You can use one worksheet per lesson. The application creates separate imported sets by worksheet; rename sets under **My lessons** to group them. Use the label pattern `Level · Topic · Subtopic` (for example, `B2 · An der Uni · Kollokationen` and `B2 · An der Uni · Studium`). Named private JSON imports with this pattern group automatically. Ordinary labels still work as individual sets.

Choose **Library → Add vocabulary file**, select the Excel file, confirm the preview and select the imported set under **My lessons**. Your file is processed in the browser. You do not need to publish it to GitHub.

Optional columns for advanced exercises:

| Header | Example value |
| --- | --- |
| Kollokation | eine Frist \| einhalten |
| Nomen-Verb-Verbindung | eine Frage \| stellen |
| Präposition | Ich warte _____ den Bus. \| auf |
| Plural | die Termine (when Deutsch Wort is der Termin) |
| Antonym | unzuverlässig |
| Wortfamilie | die Zuverlässigkeit |
| Fehler | Ich warte für dich. |
| Korrektur | Ich warte auf dich. |

Use the vertical bar to separate the two parts of a construction or a preposition question and its answer. Tag is descriptive and does not automatically group worksheets. Verb conjugation uses the existing verb bank; headword annotations do not add new verbs. The games display only records with the required data. You can also use built-in practice examples.

The same file chooser accepts WortQuest's `*.private-library.json` format for previously prepared personal sets. This is separate from progress backup/restore. Do not commit personal workbooks, private JSON, backups, textbook assets or course handouts.

## Features

- 24 learning games, plus a separate unscored flashcard mode.
- German ↔ English and German ↔ Persian vocabulary activities; German definitions and examples.
- Separate library, activities, focused session and result screens.
- Choose 5, 10, 20, 30, 50 or 100 cards or questions. Matching and memory use at most eight pairs.
- German-first or meaning-first flashcards, reveal, three recall ratings and optional due-card review. Flashcards and vocabulary games share one FSRS schedule (ts-fsrs 5.4.2, MIT, default parameters), tracked separately for recognition and recall.
- Game results, targeted mistake journal, local progress and backup/restore.
- Light/dark themes, partial English/German/Persian UI localization and responsive layouts.

## Run locally

Open `index.html` in a modern browser, or use one of the following from the project directory:

```sh
uv run python -m http.server 8501 --bind 127.0.0.1
# or
docker compose up --build
```

Open [localhost:8501](http://localhost:8501).

## Development and deployment

Run `python scripts/check.py --require-public` with Python 3.10+ and Node.js 22+ for the static, policy, content and release checks. Browser testing is separate; see [TESTING.md](TESTING.md).

GitHub Pages: Settings → Pages → Deploy from a branch → main / root. Check the deployed page and import flow after pushing. The online version may still be on an earlier revision.

- [Roadmap](ROADMAP.md)
- [Architecture](ARCHITECTURE.md) and [system design](docs/SYSTEM_DESIGN.md)
- [Design](DESIGN.md) and [pedagogy](PEDAGOGY.md)
- [Contributing](CONTRIBUTING.md) and [changelog](CHANGELOG.md)

## Privacy and license

Progress and imported vocabulary are stored locally in the browser. There is no account, backend or synchronization. Export a backup before moving browsers or devices. Speech synthesis depends on browser/OS voices; offline processing is not guaranteed.

The [MIT license](LICENSE) covers the project code and example workbook. The independently composed, AI-assisted starter vocabulary is covered by [data/LICENSE.md](data/LICENSE.md), to the extent rights are held. No rights are asserted over third-party materials or private imports. The older bundled data is excluded from this release. See [content provenance](docs/LIBRARY.md) for the authorship process, verification limits and public/private content policy.

The current tree replaces older bundled materials, but a normal Git update does not remove older commits, releases, copies or forks. Review the history separately if old content rights are unclear.

## Development
`index.html` is generated. Edit `src/` and `data/library/`, then:

```sh
npm ci
npm run build
npm run check
```
