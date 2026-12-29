# Release checklist — v1.10.7 Ruhig
- Copy the corrected public release over the release worktree, preserving .git and local learner data. Do not push develop.
- Run npm ci and npm run check (76 Node tests; 11 packs, 132 independent entries).
- Open the actual HTML in a browser, choose all public topics, go to Practice. Verify only the six category cards appear before clicking. Open Vocabulary, switch to Grammar, click again to close. Only eligible games in the active category should be visible. Check light/dark, mobile, FA/EN/DE and the existing 1.10.6 startup fix.
- Confirm intended public commit ancestry before pushing. No data replacement or force push is needed.
