# Release checklist — v1.10.4
- Confirm the fresh compiler run: npm ci, npm run check. Expect 68 tests and 11 packs / 132 entries.
- Open the app at phone and desktop widths. Test Home, Library, Learn / flashcard reveal and rating, Practice and Progress; switch all three interface languages, both translation languages and both themes. Verify bottom controls and keyboard access, article shapes and explicit plural row.
- Personal import and progress should remain local. Export a private backup before switching builds. No additional public vocabulary is shipped.
- Publish from a branch based on the current public main or the clean local 1.10.3 release commit. Do not merge or push the older develop archive. Verify staged files and limited commit ancestry before push. Normal pushes retain older public history.
