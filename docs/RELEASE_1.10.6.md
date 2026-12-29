# Release checklist — v1.10.6 Ruhig hotfix
- Base: published 1.10.5 public release, not older private develop history. No vocabulary or design changes.
- Copy the complete corrected package over the existing public release worktree, preserving .git.
- Run npm ci and npm run check (76 Node tests; 11 packs, 132 independent entries).
- Run python -m http.server 8000, then open http://localhost:8000/. Choose Library, Select all, Practice. Confirm six coloured group icons, functional navigation and no startup errors. Test both themes. Do not publish without this basic real-browser check.
- The full optional browser suite now tests initial boot and actual Soft Indigo computed colour before other interactions. Execute with installed Playwright/Chromium as described in scripts/browser_smoke.py.
- Verify only intended release commits before non-force push. Do not reset progress or clear storage as part of this fix.
