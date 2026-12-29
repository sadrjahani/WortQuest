# ADR 0006: Independent flashcard review and a direct quick-start path

Status: accepted for local evaluation (1.7.4)

## Context

The earlier navigation separated pages but still required several choices before a learner saw the first card. Marking a card had no persistent learning record, and meaning-first recall required a scored game.

## Decision

Add a bounded ten-card quick start that respects the established selection, or uses existing ready-made vocabulary if that selection has no eligible cards. Keep the selection unchanged in the fallback case. A separate, direction-aware recall store records self-assessments after the answer is revealed. Record identity combines normalized term, answer context, language and direction. Schedule simple intervals and prioritize due cards; cap retained reviews at 8,000. Re-rating a card in one session does not increase its streak twice; successful repetitions before the review date do not extend it. Include review records in backups, preserving existing records when older backups omit the field.

## Consequences

The application remains an offline-capable single HTML file and existing game statistics are unaffected. Session-only marks are distinct from persisted decisions. This is not FSRS or a validated optimal learning schedule. The local store has a finite quota and no synchronization. The design still requires user testing and browser QA before public release; content permission remains a separate release gate.

Superseded in part by 0011: games and flashcards now share one schedule.
