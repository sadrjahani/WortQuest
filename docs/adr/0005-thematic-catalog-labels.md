# ADR 0005: Separate thematic labels from pack identity

Status: accepted for local evaluation (1.7.2)

## Context

Book- and lesson-specific labels make an independent learning library harder to extend and can expose filenames. Existing selections and journal entries reference the original lesson keys.

## Decision

Use a versioned manifest with explicit level, topic title, stable lesson key and review status. Preserve existing record keys and pack files, but render titles as level plus topic. Keep the offline catalog in sync with served metadata and test parity. Personal imports retain editable labels and use a generic initial label without book/lesson numbers.

## Consequences

New sources and levels can share the same catalog model without renaming existing keys. The current content is unchanged, and the rights-review metadata documents an outstanding release gate rather than granting permission. New packs need matching fallback data, checks, and documented provenance before public redistribution.
