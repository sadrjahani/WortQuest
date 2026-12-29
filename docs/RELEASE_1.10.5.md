# Release checklist — v1.10.5 Ruhig
- Use the independent release worktree, not the older private develop branch. Copy the full package over 1.10.4; no data deletion or force push is needed.
- Run npm ci and npm run check (73 Node tests, 11 packs, 132 independent entries).
- Open index.html in Chrome/Firefox and confirm all six groups, more activities, empty-mode visibility, one-pair handling, FA/EN/DE, light/dark, keyboard and mobile (320/390 px) and desktop; open a quiz and flashcard session, check correct/near/incorrect feedback, retry, mistake journal and progress. Run optional scripts/browser_smoke.py with a working Chromium.
- Verify old personal imports and progress remain local; export a private backup before upgrading. No private materials are bundled.
- Confirm only intended release commits are ahead of origin/main before non-force push. Old public history remains a separate issue. The public gate is structural/provenance validation, not legal clearance.
