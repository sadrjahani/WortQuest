# Content provenance and attribution

Current release: v1.10.3, independent-v1. New starter entries and refreshed sample exercises were composed independently with AI assistance using generic learning topics. No external dictionary records, textbook extracts or earlier class-derived rows were imported into the new catalogue. Common lexical items, grammatical forms and generic expressions can naturally recur. The app code, fonts and other vendored components retain their existing separate licences and notices.

The source metadata below is retained for transparency about earlier releases. Those vocabulary packs and dictionary-derived fields are excluded from the new public catalogue; this is not permission to redistribute historical materials.

# External data sources

One row for every source whose data is used. Adapted data is shared under CC BY-SA 4.0.

| Source | URL | Licence | Retrieved | Used for | Changes made |
|---|---|---|---|---|---|
| german-nouns (compiled from German Wiktionary) | https://github.com/gambolputty/german-nouns | CC BY-SA 4.0 | 2026-12 (v1.2.5) | checking articles and plurals; `plural` field | plural filled only where it matches the headword ending |
| german-pos-dict (LanguageTool), via german-verbs-dict | https://github.com/languagetool-org/german-pos-dict | CC BY-SA 4.0 | 2026-12 (v3.4.0) | verb `forms`, "trennbares Verb" label | third person singular forms joined or split; older spellings modernised |

## Independent grammar examples (1.10.10)
The 96 adjective-ending exercises are composed within src/app.js from original example frames and standard declension rules. They are separate from the 132-item vocabulary catalogue, do not reproduce a textbook exercise set, and require no imported deck.
