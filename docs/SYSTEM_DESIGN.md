# System design
## Context and current data flow
```mermaid
flowchart LR
 U[ Learner ] --> B[Browser UI and game logic]
 F[Local XLSX or examples] --> B
 B <--> L[(localStorage)]
 B --> S[Browser speech service]
 B --> J[JSON backup export]
 H[Static host] --> B
```
Static hosting serves application assets; vocabulary and progress remain browser-side in normal app flows. No server API, accounts, telemetry or cross-device sync implemented.
## Target data flow
Import -> parse -> validate -> normalize -> deduplicate -> vocabulary repository -> eligibility -> game session -> answer event -> progress/review scheduler. Preserve original text and provenance; distinguish curated linguistic facts from inferred candidates. Stable IDs and schema-versioned backups; migration must be reversible or backed up.
## Quality attributes and tradeoffs
- Privacy: local-first, no private workbooks in repository; speech provider behavior may vary.
- Reliability: validate imports, bound file sizes, handle quota/errors, test backup round trips and migration.
- Security: untrusted spreadsheet and backup input, safe text rendering, no secrets, review dependencies and hosting headers. Audit ZIP parsing and malformed inputs before public release.
- Performance: measure import and session latency on representative datasets; avoid unbounded work on UI thread. No measured scale claims yet.
- Accessibility: keyboard, focus, reduced motion, WCAG 2.2 AA target; verify manually and automatically.
- Scalability: static delivery is sufficient for independent local users. Multiplayer would require separate threat model, identity, authorization, synchronization, rate limits and operating costs; defer until needed.
- Observability: local diagnostics without vocabulary leakage; no telemetry by default.
