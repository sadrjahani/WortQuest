# ADR 0010: Group vocabulary by level and topic

Status: accepted (1.8.0 beta)

## Context
Long flat lists make selecting a complete topic unnecessarily repetitive. The catalog and named private imports already describe level, theme and subtopic, while existing progress and selection refer to leaf lesson keys.

## Decision
Derive topic groups in the presentation layer from explicit `Level · Topic · Subtopic` labels, scoped to the current source. Normalize the level and theme only for grouping. Use a disclosure button and separate native whole-topic checkbox with mixed state. Keep disclosure transient and preserve leaf selections. Leave nonmatching labels and practice sets flat.

## Consequences
New named sets join their topic without a storage migration. Public and personal vocabulary are not merged, even if they have the same title. Renaming a personal set can move it to another topic; its identity and recorded progress remain unchanged. No new runtime dependency or bundled vocabulary.
