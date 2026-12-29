// Helpers that still live in app.js, and the vendored scheduler.
interface Word { w: string; en?: string; fa?: string; ex?: string; l: string; pos?: string }
declare function norm(value: string): string;
declare function meaning(word: Word, target: string): string;
declare function studyReviewKey(word: Word, target: string, direction: Direction): string;
type Direction = 'forward' | 'reverse';
declare const FSRS: {
  fsrs(options: object): { next(card: object, now: Date, grade: number): { card: FsrsCard } };
  createEmptyCard(now: Date): object;
};
interface FsrsCard { due: Date; stability: number; difficulty: number; scheduled_days: number; reps: number; lapses: number; learning_steps: number; state: number }
