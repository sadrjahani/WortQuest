# Release checklist — v1.10.9 Ruhig
- Check that all seven category cards appear and open individually. Across them, all 24 mode IDs remain accessible. Category counts reflect readiness; select a not-ready game to see its requirement, not to start an empty round.
- Review icon uses Dusty Rose in both themes. Blue selection, logo, other category colors, feedback, data and scheduling remain unchanged.
- Verify standalone HTML, switch languages and themes, open review with no due items, and try a lesson without sufficient translations or pairs.
- Run npm ci and npm run check before publication. Expected: 78 Node tests; 11 packs, 132 independent entries. Preserve .git and local learner data; use the public release worktree, not archived develop.
