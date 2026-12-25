interface Choice { value: string; kind: string; lesson: string }

// Grammar notation in headwords is not something the learner has to type.
function answerForm(value: unknown): string {
  const text = norm(String(value))
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\+\s*(?:akk|dat|gen|nebensatz|infinitiv|partizip)\.?/g, ' ')
    .replace(/(^|\s)(?:etw|jdm|jdn)\.(?:\s*\/\s*(?:etw|jdm|jdn)\.)?(?=\s|$)/g, '$1')
    .replace(/…|\.{3}/g, ' ')
    .replace(/^((?:der|die|das)(?:\s*\/\s*(?:der|die|das))?\s+[^,\/]+),[^\/]*/, '$1')
    .replace(/\s+([,?!.])/g, '$1').replace(/[,?!.]+$/, '')
    .replace(/\s+/g, ' ').trim();
  return text || norm(String(value));
}
function acceptedAnswers(answer: unknown): Set<string> {
  const raw = norm(String(answer)), forms = [raw];
  const pair = raw.match(/^der\s*\/\s*die\s+(.*)$/);
  if (pair) forms.push('der ' + pair[1], 'die ' + pair[1]);
  const parts = raw.split(/\s+\/\s+/);
  if (parts.length === 2) {
    // "der Kollege / die Kollegin": either noun is correct.
    if (parts.every(x => /^(der|die|das)\s+\S/.test(x))) forms.push(...parts);
    // "ein Praktikum machen / absolvieren": either final verb is correct.
    else if (/^\S+(en|ern|eln)$/.test(parts[1]) && /\s\S+(en|ern|eln)$/.test(parts[0]))
      forms.push(parts[0], parts[0].replace(/\S+$/, parts[1]));
  }
  return new Set(forms.map(answerForm));
}
function isCorrectTyped(given: string, answers: string[]): boolean {
  const typed = answerForm(given);
  return answers.some(a => acceptedAnswers(a).has(typed));
}
function wordClass(w: Partial<Word>): string {
  const term = String(w.w || '').trim();
  if (w.pos) return w.pos === 'verb phrase' ? 'verb' : w.pos === 'expression' ? 'phrase' : w.pos;
  if (/^(der|die|das)\b/i.test(term)) return 'noun';
  if (/…|\.{3}/.test(term)) return 'phrase';
  const clean = term.replace(/\([^)]*\)/g, '').replace(/\+\s*\S+/g, '').trim();
  return /(^|\s)([a-zäöüß]+(en|ern|eln)|sein|tun)$/.test(clean) ? 'verb' : 'other';
}
// Wrong options: same class and lesson first, then same class, then anything.
function pickDistractors(word: Word, answer: string, choices: Choice[], mix: <T>(x: T[]) => T[], count = 3): string[] {
  const kind = wordClass(word), seen = new Set([norm(answer)]), result: string[] = [];
  const tiers: ((c: Choice) => boolean)[] = [c => c.kind === kind && c.lesson === word.l, c => c.kind === kind, () => true];
  for (const fits of tiers) {
    for (const c of mix(choices.filter(fits))) {
      if (result.length === count) return result;
      if (seen.has(norm(c.value))) continue;
      seen.add(norm(c.value)); result.push(c.value);
    }
  }
  return result;
}
