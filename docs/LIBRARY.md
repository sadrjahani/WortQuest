# Vocabulary library and content provenance

## Current catalogue (1.10.3)

132 independently composed, AI-assisted starter entries in 11 sections across nine topics. Each entry has a new identifier, a German explanation and example, and both Persian and English meanings. The established topic labels and 11 surviving section keys are retained for navigation. No prior workbook, course list, definition, sentence, dictionary record or existing vocabulary pack was used as source material for the new entries. Generic German words and constructions may naturally overlap with earlier catalogues. The in-app starter, phrase, preposition and grammar example sets were also refreshed.

Comparison of the replacement catalogue against the supplied 1.9.3 snapshot (1,710 records) and 1.10.2 candidate (501 records): zero shared record IDs, zero exact normalized definitions and zero exact normalized example sentences. There are 15 shared headwords with 1.9.3 and 12 with 1.10.2, as expected for common vocabulary; the comparison does not establish legal clearance. The new data was generated independently and is not an exhaustive external-source or linguistic audit. No textbook alignment or full B2 coverage is claimed.

| Topic | Sections | Entries |
|---|---:|---:|
| Sprechen & Schreiben | 2 | 24 |
| Grammatik im Wortschatz | 2 | 24 |
| Einkaufen & Dienstleistungen | 1 | 12 |
| Stadt, Reisen & Umwelt | 1 | 12 |
| Arbeit & Karriere | 1 | 12 |
| Menschen & Zusammenleben | 1 | 12 |
| Medien & Digitales | 1 | 12 |
| Gesundheit & Selbstbild | 1 | 12 |
| Lernen & Wissenschaft | 1 | 12 |
| Total | 11 | 132 |

### Upgrade and content boundary

The public generation marker and per-record origin metadata guard against stale or mixed packs during upgrades. The standalone fallback contains only this catalogue. Older topic selections are mapped to surviving topics where possible. Any old personal imports, notes, review history and preference records already on the device remain local. New public IDs intentionally do not inherit edits from removed public cards, so the new examples are not overwritten by previous edits. Removed cards remain unavailable unless the learner imports corresponding permitted personal vocabulary. Backup restore filters out the old bundled catalogue rather than republishing it. Export a private backup before upgrading; never upload it to the repository.

The archive and its checks cannot change existing public Git history, releases, forks, cached copies or prior downloads. Coordinate historical cleanup separately from deployment. This release's checks validate structural metadata, not copyright status.

## History by version

Counts and statements below describe the release named in each section, not the current data.

## Public library

Version 1.7.7 uses the original-demo catalogue from 1.7.5: 56 independently composed records in seven B2 university-themed sets (eight per topic). The public pack identifiers and existing JSON paths are retained for compatible selections and overwrites. The offline HTML contains exactly the same vocabulary. The separately authored five-row Excel import template is the only workbook allowed in this repository.

The 1.7.6 editorial shortlist remains available as a separate user-local import: 266 records in seven sets, with fresh examples according to the accompanying internal review. That review did not establish redistribution permission. The candidate, full course workbooks, source materials and audits are not part of this package. Do not commit the personal import or copy from a third-party shared deck without verifying its redistribution permissions.

## B2 · Freundschaft & soziale Kontakte (1.8.2)

The user supplied a dedicated App workbook for this topic, following the independent-content master prompt (fresh definitions and examples, independent thematic ordering, no source passages or answer keys). Its SHA-256 digest is recorded in the five manifest entries; the original workbook is not distributed. The seven supplied fields are preserved, with blank synonyms retained. The fourth Tag segment retains the learning area, while the third segment determines the five selectable thematic packs. Explicit gap fields for the 14 noun–verb constructions and 26 collocations are derived by separating the final infinitive from the supplied phrase. No new verb forms or invented optional fields are added.

| Subtopic | Records |
|---|---:|
| Freundschaft & Bekanntschaften | 36 |
| Vertrauen & Persönlichkeit | 44 |
| Beziehungen & Lebensphasen | 37 |
| Konflikte & Kommunikation | 44 |
| Soziale Netzwerke | 28 |
| Total | 189 |

The App workbook is designated for the independent catalogue by the preparation workflow and user request. This is a provenance record rather than an independent source-by-source or legal audit. Keep the separate personal workbook and reference materials out of the repository. If any item is later identified as copied protected content, remove or independently replace it. The seven existing university starter packs remain byte-for-byte unchanged.

## Import personal vocabulary

Download the public Excel template from the README and save a personal copy outside the repository. Use Library → Add vocabulary file and confirm the preview. Each worksheet becomes an imported set. A compatible private-library JSON import can preserve topical set names and exercise metadata without publishing the source. It only replaces matching personal sets and leaves other local game/review history untouched.

## Release policy

The manifest uses the existing original-demo status for independent WortQuest content; new packs require documented provenance. Run `python scripts/check.py --require-public` and review `git status` before committing. The check confirms the explicit status, manifest/standalone parity, and exclusion of private workbooks, PDFs and private import payloads; it is not legal certification. The template is explicitly allowlisted by path and digest.

The MIT software and original-demo license does not grant rights to external teaching materials or personal imports. Provide original or appropriately licensed content for future public packs, and record its provenance. Ordinary common vocabulary is distinct from protected source wording and compilations. Replacing the current tree does not erase previously published history or downstream copies. Review old public commits separately; do not rewrite shared history without a coordinated plan.

## In-app file preparation (1.8.1)
The optional Library guide describes the seven columns and optional game fields, offers the existing starter workbook as an offline download, and provides localized prompts for preparing a personal workbook with an external tool. The prompt distinguishes independent wording and private study from publication permission. A Tag provides descriptive metadata; rename imported sets to the three-part topic pattern for grouping. There is no automatic AI conversion in WortQuest.

### Topic display order (1.8.3)
The manifest and bundled catalogue use a nonnegative integer topicOrder shared by all subtopic packs of a topic. It determines display order for the ready-made library only, independent of vocabulary array order, saved selection and initial selection. Friendship is first (1), university is ninth (9); assign the planned sequence to later topics. This number is internal metadata, not a lesson number in the learner-facing label.

### B2 · Beruf & Arbeitswelt (1.8.4)

This pack uses the user-supplied App workbook for the independent lesson-02 preparation workflow. The workbook digest is recorded in each new manifest entry; the input workbook itself is not shipped. The seven input fields are retained (empty synonyms stay empty). The semantic subtopic determines the selectable leaf; the learning area is retained in Tag. The 21 supplied collocations and 19 noun–verb constructions include explicit gap fields derived by separating the final infinitive. Four headwords also occur in the friendship pack but have distinct workplace examples; both thematic contexts are retained. No new verb forms are invented.

| Subtopic | Records |
|---|---:|
| Berufe & Aufgabenbereiche | 50 |
| Arbeitsalltag & Büroorganisation | 40 |
| Zusammenarbeit & berufliche Kommunikation | 48 |
| Arbeitsbedingungen & Wohlbefinden am Arbeitsplatz | 39 |
| Arbeitsverhältnis & Kündigung | 32 |
| Total | 209 |

The App-workbook designation and supplied independent-content preparation prompt are the recorded basis for the catalogue classification, not a source-by-source or legal audit. The original source documents and private study workbook stay outside the package. Topic rank 2 puts this topic after friendship and before the existing university starter set.

### B2 · Medien & Kommunikation and Bildung & Berufsorientierung (1.8.5)

The two user-supplied App workbooks are designated for the independent lesson-03 and lesson-04 preparation workflows. Each new manifest entry includes its workbook SHA-256 digest. The source workbooks are not shipped. Exact seven-column values and the learning-area tags are preserved; empty synonyms remain empty. The explicit gap fields are based on the supplied classification and final-infinitive split: 24 collocations and 19 noun–verb connections for media, 13 collocations and 6 noun–verb connections for education. One sense-annotated reflexive verb (sich erfüllen (Wunsch)) is retained without an explicit phrase gap. Eleven headwords shared with preceding topics have different examples; the thematic contexts are retained.

| Topic / subtopic | Records |
|---|---:|
| Medien & Kommunikation | 212 |
| Digitale Medien & Mediennutzung | 33 |
| Nachrichten & Informationsquellen | 44 |
| Bücher & Lesegewohnheiten | 41 |
| Film, Fernsehen & Unterhaltung | 47 |
| Digitale Kommunikation & Medienkompetenz | 47 |
| Bildung & Berufsorientierung | 95 |
| Schulabschluss & Zukunftspläne | 19 |
| Ausbildung & berufliche Qualifizierung | 15 |
| Berufswahl & Einstieg ins Berufsleben | 23 |
| Auslandserfahrungen & Reisen | 21 |
| Freiwilligenarbeit & persönliche Entwicklung | 17 |

The App designations and independent-content preparation prompts are the basis of the provenance classification, not independent source-by-source or legal clearance. No private workbook or source documents are distributed. Topic ranks 3 and 4 preserve the planned study order.

### B2 · Körperbewusstsein & Wohlbefinden and Stadtleben & Mobilität (1.8.6)

The supplied lesson-05 and lesson-06 App workbooks supply independent thematic vocabulary packs. Only the transformed seven-column records are distributed; the workbook digests and provenance are recorded in the manifest. The subtopic determines the selectable leaf; learning-area tags remain descriptive. All 238 entries have both meaning languages. Twelve shared headwords have distinct contextual examples and both contexts are retained. Explicit phrase fields are provided for 30 suitable entries; three expressions without a usable final infinitive are retained without forced gaps. No verb-bank forms are invented.

| Topic / subtopic | Records |
|---|---:|
| Körperbewusstsein & Wohlbefinden | 113 |
| Aussehen & Körperwahrnehmung | 17 |
| Schönheitsideale & gesellschaftliche Erwartungen | 24 |
| Mode & persönliche Stilentscheidungen | 19 |
| Bewegung & körperliches Wohlbefinden | 35 |
| Selbstbild & Selbstvertrauen | 18 |
| Stadtleben & Mobilität | 125 |
| Stadtteile & Wohnumfeld | 27 |
| Städtereisen & Sehenswürdigkeiten | 27 |
| Verkehr & nachhaltige Mobilität | 25 |
| Kultur & Freizeit in der Stadt | 20 |
| Stadtentwicklung & Lebensqualität | 26 |

Topic ranks 5 and 6 follow the planned sequence. The supplied App designation is the recorded basis for the content classification, not independent source-by-source or legal clearance. Source and private study workbooks are not bundled.

### B2 · Partnerschaft & Familie and Ernährung & Lebensstil (1.8.7)

The supplied lesson-07 and lesson-08 App workbooks supply independent thematic vocabulary packs. Only the transformed seven-column records are distributed; workbook digests and provenance are recorded in the manifest. The subtopic determines the selectable leaf; learning-area tags remain descriptive. All 271 entries have both meaning languages. The 23 shared headwords have distinct contextual examples and remain in their corresponding topics. The 32 explicit phrase fields are derived by splitting the final infinitive; no verb-bank forms are invented.

| Topic / subtopic | Records |
|---|---:|
| Partnerschaft & Familie | 127 |
| Partnerschaft & Beziehungsformen | 27 |
| Familie & Familienmodelle | 26 |
| Zusammenleben & Alltagsorganisation | 17 |
| Gefühle, Bedürfnisse & Konfliktlösung | 32 |
| Fernbeziehungen & interkulturelle Familien | 25 |
| Ernährung & Lebensstil | 144 |
| Lebensmittel & Essgewohnheiten | 23 |
| Ernährungsformen & ausgewogene Ernährung | 29 |
| Lebensmittelproduktion & Herkunft | 22 |
| Konsumverhalten & Lebensmittelwerbung | 35 |
| Nachhaltigkeit & Lebensmittelverschwendung | 35 |

Topic ranks 7 and 8 follow the planned sequence. The supplied App designation is the recorded basis for the content classification, not independent source-by-source or legal clearance. Source and private study workbooks are not bundled.

### B2 · Studium & Hochschule and Service & Dienstleistungen (1.8.8)

The supplied lesson-09 and lesson-10 App workbooks supply independent thematic vocabulary packs. Only the transformed seven-column records are distributed; workbook digests and provenance are recorded in the manifest. The subtopic determines the selectable leaf; learning-area tags remain descriptive. All 577 new entries have both meaning languages. The 42 shared headwords are retained in their thematic contexts, with different vocabulary fields (one shared example sentence is retained with distinct definition and translations). The 134 explicit phrase fields are derived from a single final infinitive, including one canonical spelling for the alternative spellings of infrage stellen. The 14 expressions with alternatives or trailing grammatical annotations remain intact without forced gap fields. Existing runtime fallback eligibility may still recognize some of these expressions. No verb-bank forms are invented.

| Topic / subtopic | Records |
|---|---:|
| Studium & Hochschule | 436 |
| Hochschulsystem & Studiengänge | 48 |
| Studienwahl, Bewerbung & Zulassung | 93 |
| Lehrveranstaltungen & Studienalltag | 138 |
| Wissenschaftliches Arbeiten & Prüfungen | 88 |
| Studienfinanzierung & studentisches Leben | 69 |
| Service & Dienstleistungen | 141 |
| Dienstleistungen & Serviceangebote | 36 |
| Kundenberatung & Kundenzufriedenheit | 19 |
| Bestellungen, Verträge & Bezahlung | 35 |
| Beschwerden, Reklamationen & Rückgabe | 24 |
| Informationsdienste & digitale Services | 27 |

The 56 existing university starters are kept in seven supplementary sections (display prefix "Zusatz:") under Studium & Hochschule, together with the five new semantic sections. Their original keys, data, paths, order and provenance remain unchanged; only the displayed catalogue titles are updated. The unified university topic has 492 records. Topic ranks 9 and 10 follow the planned sequence. The supplied App designation is the recorded basis for the content classification, not independent source-by-source or legal clearance. Source and private study workbooks are not bundled.
