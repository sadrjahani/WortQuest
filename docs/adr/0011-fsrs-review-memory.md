# 0011: One FSRS review memory

Status: accepted.

Games and flashcards kept separate schedules with fixed intervals. Both now write FSRS cards to `wq_memory_v1`. ts-fsrs 5.4.2 (MIT) is inlined to keep the single-file offline build. Legacy records are converted with estimated stability and difficulty; their due dates are preserved. Grammar games are excluded because they do not test recall of the word's meaning.
