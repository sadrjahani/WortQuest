# Release checklist — v1.10.8 Ruhig
- Only selection/primary-action colours changed; retain category-first disclosure, original category accents, W logo and correct/incorrect feedback.
- Verify via standalone HTML: select topics, open Practice, click a category and choose one game; selected navigation/options and category outline should be blue, in light and dark modes. No games should be visible before a category opens.
- Run npm ci and npm run check in the release worktree before publishing. Expected: 77 Node tests, 11 packs, 132 independent entries.
- Preserve .git and local learner data; do not publish the archived develop branch. No data replacement or force push is needed.
