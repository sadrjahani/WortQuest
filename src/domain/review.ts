type Rating = 'again' | 'hard' | 'good';
interface ReviewRecord {
  rating: Rating; due: number; last: number; updated: number; stability: number; difficulty: number;
  scheduled_days: number; reps: number; lapses: number; learning_steps: number; state: number;
}
type Reviews = Record<string, ReviewRecord>;
interface LegacyRecord { rating: Rating; due: number; updated: number; streak: number }
interface GameHistory { streak?: number; due?: number }

const DAY = 86400000, GRADES: Record<Rating, number> = { again: 1, hard: 2, good: 3 };
let memoryScheduler: ReturnType<typeof FSRS.fsrs> | undefined;
function scheduler() {
  return memoryScheduler ||= FSRS.fsrs({ request_retention: 0.9, maximum_interval: 180, learning_steps: ['10m'], relearning_steps: ['10m'], enable_fuzz: false });
}
function studyReviewRecord(r: any): r is ReviewRecord {
  return !!r && Object.hasOwn(GRADES, r.rating) && [r.due, r.last, r.updated, r.stability, r.difficulty, r.scheduled_days].every(Number.isFinite)
    && r.stability > 0 && r.difficulty >= 1 && r.difficulty <= 10 && [0, 1, 2, 3].includes(r.state)
    && [r.reps, r.lapses, r.learning_steps].every(n => Number.isInteger(n) && n >= 0);
}
// Converts a record saved by 1.8.x, keeping its due date.
function fromLegacyReview(r: any): ReviewRecord | null {
  if (!r || !Object.hasOwn(GRADES, r.rating) || ![r.due, r.updated, r.streak].every(Number.isFinite)) return null;
  const old = r as LegacyRecord, days = Math.max(0.2, (old.due - old.updated) / DAY), again = old.rating === 'again';
  return { rating: old.rating, due: old.due, last: old.updated, updated: old.updated, stability: days, difficulty: { again: 7, hard: 6, good: 5 }[old.rating],
    scheduled_days: Math.round(days), reps: Math.max(1, Math.floor(old.streak)), lapses: +again, learning_steps: 0, state: again ? 3 : 2 };
}
function nextStudyReview(previous: any, rating: Rating, now: number): ReviewRecord | null {
  if (!Object.hasOwn(GRADES, rating)) return null;
  const old = studyReviewRecord(previous) ? previous : null;
  // Success before the due time is not evidence of long-term memory.
  if (old && rating !== 'again' && old.due > now) return { ...old, updated: now };
  const card = old ? { due: new Date(old.due), stability: old.stability, difficulty: old.difficulty, elapsed_days: 0, scheduled_days: old.scheduled_days,
    reps: old.reps, lapses: old.lapses, learning_steps: old.learning_steps, state: old.state, last_review: new Date(old.last) }
    : FSRS.createEmptyCard(new Date(now));
  const next = scheduler().next(card, new Date(now), GRADES[rating]).card;
  return { rating, due: next.due.getTime(), last: now, updated: now, stability: next.stability, difficulty: next.difficulty,
    scheduled_days: next.scheduled_days, reps: next.reps, lapses: next.lapses, learning_steps: next.learning_steps, state: next.state };
}
// Games feed the same memory as flashcards. Grammar games test other knowledge and are left out.
function gameSkill(game: string): Direction | null {
  if (['fa', 'def', 'syn', 'match', 'memory', 'speed', 'flash'].includes(game)) return 'forward';
  if (['de', 'type', 'review', 'blank', 'guess'].includes(game)) return 'reverse';
  return null;
}
function applyGameReview(word: Word, game: string, ok: boolean, target: string, reviews: Reviews, now: number): boolean {
  const skill = gameSkill(game);
  if (!skill || (skill === 'reverse' && !meaning(word, target))) return false;
  const id = studyReviewKey(word, target, skill);
  reviews[id] = nextStudyReview(reviews[id], ok ? 'good' : 'again', now)!;
  return true;
}
// The review game asks for recall: due production cards, or seen words not yet practised that way.
function dueForRecall(word: Word, target: string, reviews: Reviews, now: number): boolean {
  const recall = reviews[studyReviewKey(word, target, 'reverse')];
  return recall ? recall.due <= now : !!reviews[studyReviewKey(word, target, 'forward')];
}
// One-time import of game history saved by 1.8.x. Existing cards are never overwritten.
function migrateHistory(list: Word[], history: Record<string, GameHistory>, reviews: Reviews, target: string): Reviews {
  for (const word of list) {
    const h = history[word.w.toLowerCase()];
    if (!h || !Number.isFinite(h.due)) continue;
    const id = studyReviewKey(word, target, 'forward');
    if (reviews[id]) continue;
    const due = h.due!, streak = h.streak! > 0 ? h.streak! : 0, interval = streak ? Math.min(30, 2 ** (streak - 1)) * DAY : 600000;
    reviews[id] = fromLegacyReview({ rating: streak ? 'good' : 'again', streak, due, updated: due - interval })!;
  }
  return reviews;
}
