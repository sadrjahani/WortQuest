interface PlanItem { word: Word; kind: 'intro' | 'choose' | 'type'; at?: number }

const TODAY_NEW_LIMIT = 10, TODAY_DUE_LIMIT = 30;
// Due cards first, then a limited number of new words.
function buildTodayPlan(list: Word[], reviews: Reviews, target: string, now: number, newQuota: number, mix: (x: Word[]) => Word[]): PlanItem[] {
  const due: PlanItem[] = [], fresh: Word[] = [];
  for (const word of list) {
    const seen = reviews[studyReviewKey(word, target, 'forward')], recall = reviews[studyReviewKey(word, target, 'reverse')];
    if (!seen && !recall) { fresh.push(word); continue; }
    if (recall && recall.due <= now) due.push({ word, kind: 'type', at: recall.due });
    else if (seen && seen.due <= now) due.push({ word, kind: 'choose', at: seen.due });
    // A word recognised on an earlier day is promoted to recall.
    else if (seen && !recall && seen.state === 2 && now - seen.last > 43200000) due.push({ word, kind: 'type', at: seen.due });
  }
  due.sort((a, b) => a.at! - b.at!);
  return [...due.slice(0, TODAY_DUE_LIMIT), ...mix(fresh).slice(0, Math.max(0, newQuota)).map((word): PlanItem => ({ word, kind: 'intro' }))];
}
function requeue<T>(queue: T[], index: number, item: T, gap: number): void { queue.splice(Math.min(queue.length, index + 1 + gap), 0, item); }
// A literal headword in the example can be blanked out.
function clozeText(word: Word): string | null {
  const term = word.w.replace(/^(der|die|das)\s+/i, '').split(/[,(]/)[0].trim(), ex = word.ex || '', at = ex.indexOf(term);
  return term && at >= 0 ? ex.slice(0, at) + '_____' + ex.slice(at + term.length) : null;
}
