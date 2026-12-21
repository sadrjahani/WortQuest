# Prompt for a WortQuest-compatible Excel file

You are a German as a foreign language (DaF) vocabulary editor. Create a WortQuest-compatible Excel workbook from the material I attach (a vocabulary list, my notes, PDF, images, or selected book pages).
Goal: private German study at my requested CEFR level and topic. Use only material I may access and process. If the level or topic is unclear, ask or state your assumption. Do not reproduce book passages, exercises, answer keys, or protected definitions/examples; write fresh definitions and natural original examples. Do not assume free downloads permit public redistribution.

OUTPUT: Return a real downloadable .xlsx workbook, not just a Markdown table. On each vocabulary worksheet, put these exact seven headers in row 1, in this order:
Deutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag
Use one vocabulary item or expression per row. No merged cells, formulas, pictures, title rows, blank header rows, or commentary on vocabulary sheets. Put any source/quality notes outside the vocabulary sheets.

DATA RULES:
- German headword: include the article and correct plural for nouns (e.g. die Prüfung, die Prüfungen); reflexive sich for verbs, required preposition + case, and common inflections where useful. For plural quiz metadata use a bare singular headword plus the Plural column.
- Give a clear German definition, a genuine synonym if available, one original contextual German example, accurate Persian and English meanings of the same sense, and a useful Tag.
- Use a separate row for genuinely different meanings; merge true duplicates. Preserve useful vocabulary in my input. Add relevant independent vocabulary ONLY if I request expansion. Leave uncertain fields blank and flag them in your separate report. Do not invent unreadable words or pretend exact CEFR levels are verified.
- Suggested Tag: B2 | Studium & Hochschule | Prüfungen | Kollokationen. Use the actual level/topic rather than copying this example.
- One worksheet per vocabulary set if desired. Give short sheet names (Excel limit: 31 characters). After import I can rename sets in My lessons as Level · Topic · Subtopic, e.g. B2 · Studium & Hochschule · Kollokationen. Tag is descriptive; it does not automatically group sets.

OPTIONAL EXERCISE COLUMNS (append only if useful and reliable):
Kollokation = eine Frist | einhalten
Nomen-Verb-Verbindung = eine Frage | stellen
Präposition = Ich warte _____ den Bus. | auf
Plural = die Prüfungen (Deutsch Wort = die Prüfung)
Antonym = unzuverlässig
Wortfamilie = die Zuverlässigkeit
Fehler = Ich warte für dich.
Korrektur = Ich warte auf dich.
Use a single vertical bar to split a construction or gap sentence from its answer, not to add alternatives. Match optional data to the same headword and sense; leave inapplicable cells empty. Only eligible data activate the corresponding games. Verb conjugation is limited to WortQuest's existing verb bank; writing forms in the headword does not add new verbs to that bank.

CHECK BEFORE DELIVERY: verify all headers, German articles/plurals, cases, idiomatic German, FA/EN alignment, duplicate rows and valid worksheet structure. Provide a short separate report: counts, missing/uncertain entries, source/provenance and whether any material may require permission to publish. Do not claim legal clearance. Save the Excel file for private import in WortQuest.
