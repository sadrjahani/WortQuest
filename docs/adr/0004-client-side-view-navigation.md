# ADR 0004: Separate views with client-side navigation

Status: Accepted for 1.7.0

## Context
The previous single long screen mixed lesson selection, game settings, study, active exercises and progress. This increased scrolling and the chance of changing settings mid-session. WortQuest must continue to work as a standalone HTML file and on static hosting.

## Decision
Retain the existing game engine, data structures and single-document distribution. Add a small view controller and explicit route policy. Stable setup views use URL hashes and browser history; a focused session has a visible end action and hides unrelated navigation. On an attempted exit via browser history, ask before abandoning an active round. Record results in transient snapshots and preserve the existing local persistence of learner data. Direct links or reloads of ephemeral session/result URLs return to the corresponding setup view.

## Consequences
No framework, backend, additional dependency or server routing is required. Existing storage keys and vocabulary files are retained. The HTML still contains all views: navigation separates the experience rather than claiming code splitting. Session resumption after reload is deliberately out of scope. Browser history, mobile layout and assistive-technology behavior require real-browser verification.
