# Release checklist — v1.10.10 Ruhig
- Grammar now has five activities (25 total). Open Adjective endings / Adjektivendungen, enter a suffix or full adjective, check the rule and completed sentence, and retry a mistake.
- In Pluralbildung, verify both Auslastungen and die Auslastungen are accepted where the expected plural is Auslastungen; an incorrect article/form must fail.
- Run npm ci and npm run check before publication. Expected: 83 Node tests; 11 packs, 132 independent vocabulary entries; 96 separate adjective-ending prompts.
- Preserve the existing release worktree, layout, palette, catalogue and learner progress. Do not push archived develop.
