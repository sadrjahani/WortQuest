# Release checklist — v1.10.3

This is a clean-tree candidate, not a deployed update or legal certification. The archive intentionally has no Git history. Do not copy it over an old release and leave retired packs behind.

1. Keep a private local backup of the existing working repository, including unpushed branches, and export a private backup from WortQuest in the browser. Do not upload backups or personal vocabulary.
2. Extract into a fresh directory. Run npm ci and npm run check (the full build check could not independently be run in the preparation environment). If any check fails, stop and investigate.
3. Open index.html and check the nine public topics, card review, search/edit/undo, the personal workbook import, the three interface languages and dark/light. Test the hosted update with a separate browser profile when possible. The old public cards are not the new public cards.
4. Decide how to publish a verified clean snapshot to the existing repository. A normal commit replaces the current tree only; it retains all previous published history. Do not push archives containing the old corpus or the unpublished historical branches to a public remote simply to advance version numbers.
5. For a history-cleanup operation, retain a private Git bundle, inspect remote branches, tags, releases, Actions artifacts and forks, and agree on the exact update before rewriting history. A separately initialized clean snapshot can retain the existing repository identity when published to the same remote; changing the main branch history is destructive to existing public history and should be coordinated. Old forks, clones, cached objects and downloads may remain.
6. Verify GitHub Pages serves the new build at the existing URL and inspect actual public refs. If continued access to old content is a concern, unpublish the old site or temporarily limit repository visibility during the transition. Verify that every old public reference has been considered.
7. For future third-party content, establish and record redistribution terms before including it in any public pack. An independent starter set can function without course-specific permission; legal clearance for earlier data is still unresolved.

The candidate uses the existing code licence, preserves local-first behavior, and deliberately avoids additional features. See TESTING.md for executed and pending checks.
