# Vocabulary library and content provenance

## Public library

Version 1.7.7 uses the original-demo catalogue from 1.7.5: 56 independently composed records in seven B2 university-themed sets (eight per topic). The public pack identifiers and existing JSON paths are retained for compatible selections and overwrites. The offline HTML contains exactly the same vocabulary. The separately authored five-row Excel import template is the only workbook allowed in this repository.

The 1.7.6 editorial shortlist remains available as a separate user-local import: 266 records in seven sets, with fresh examples according to the accompanying internal review. That review did not establish redistribution permission. The candidate, full course workbooks, source materials and audits are not part of this package. Do not commit the personal import or copy from a third-party shared deck without verifying its redistribution permissions.

## Import personal vocabulary

Download the public Excel template from the README and save a personal copy outside the repository. Use Library → Add vocabulary file and confirm the preview. Each worksheet becomes an imported set. A compatible private-library JSON import can preserve topical set names and exercise metadata without publishing the source. It only replaces matching personal sets and leaves other local game/review history untouched.

## Release policy

The current manifest marks only independently authored original-demo packs. Run `python scripts/check.py --require-public` and review `git status` before committing. The check confirms the explicit status, manifest/standalone parity, and exclusion of private workbooks, PDFs and private import payloads; it is not legal certification. The template is explicitly allowlisted by path and digest.

The MIT software and original-demo license does not grant rights to external teaching materials or personal imports. Provide original or appropriately licensed content for future public packs, and record its provenance. Ordinary common vocabulary is distinct from protected source wording and compilations. Replacing the current tree does not erase previously published history or downstream copies. Review old public commits separately; do not rewrite shared history without a coordinated plan.

## In-app file preparation (1.8.1)
The optional Library guide describes the seven columns and optional game fields, offers the existing starter workbook as an offline download, and provides localized prompts for preparing a personal workbook with an external tool. The prompt distinguishes independent wording and private study from publication permission. A Tag provides descriptive metadata; rename imported sets to the three-part topic pattern for grouping. There is no automatic AI conversion in WortQuest.
