# Software architecture
## As built
Single HTML document containing CSS, JavaScript, sample vocabulary, game logic and UI. Browser localStorage persists words, history, activity, theme and language. XLSX parsing uses browser APIs; speech uses Web Speech API. No backend.
## Target (not implemented)
Feature-based modular frontend: React, TypeScript, Vite. Separate presentation, application use cases, domain rules and infrastructure adapters. Domain must not depend on UI or storage. Prefer pure functions and composition, typed contracts, dependency inversion at I/O boundaries. Use shared game lifecycle only where behavior is genuinely shared. Consider Zod, Dexie, i18next, Vitest and Playwright as needs arise; no speculative dependencies.

Suggested modules: app, features/{games,vocabulary,learning,progress,settings}, domain, infrastructure, locales, design-system. Migrate one vertical slice at a time; preserve backup compatibility and verify parity before retiring legacy code.

Principles: SOLID where useful, DRY without premature abstraction, KISS, YAGNI, cohesion, low coupling, separation of concerns, fail gracefully, testability. Record tradeoffs in ADRs.
