# ADR 0013 — Independent public starter catalogue

Status: Accepted for the 1.10.3 release candidate.

Context: Earlier public catalogues were regrouped and reduced, but provenance was not independently cleared. Existing users rely on the same origin, local storage and private import workflow.

Decision: Independently compose a small bilingual starter set without prior vocabulary rows or textbook material. Retain the nine broad topics and surviving section keys, assign new word IDs, and refresh built-in practice banks. Mark and validate the generation/origin to prevent legacy cached data from replacing it. Preserve all personal storage and support alias migration for retired public topics.

Consequences: The public corpus is smaller. Removed public cards/edits are not attached to new entries. Learners can import their permitted class vocabulary locally. Earlier published Git objects and copies require a separate release-management plan. Content metadata and passing tests are not a legal determination.
