# ADR 0007: Separate public starter and private vocabulary

Status: accepted for public-package preparation (1.7.5)

## Decision

Use independently authored public starter packs at the existing paths with new identifiers. Keep the prior 888-record collection separately as a personal import, using its original identifiers and display labels. Extend the existing import chooser to accept a versioned JSON data-only format and reject keys reserved for starter/practice content. Custom labels, unrelated personal lessons, game scores, and recall state remain independent.

## Consequences

The application looks and behaves as before and remains useful without any file. The personal collection can be restored by a single browser-local import rather than published. Replacing the project files does not change older commits or copies; those need separate review. No rights determination about the earlier collection is implied. New public packs need a provenance and license decision.
