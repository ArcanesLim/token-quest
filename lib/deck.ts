import type { Question } from "@/lib/content";
import { isMastered, isMissed, type Progress, type QuestionStat } from "@/lib/progress";

export type Card = { q: Question; choices: string[]; answer: number };

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Répétition espacée simplifiée : une question ratée revient plus souvent,
// une question maîtrisée plus rarement.
function weight(stat?: QuestionStat): number {
  if (!stat || stat.seen === 0) return 3;
  if (isMissed(stat)) return 6;
  if (isMastered(stat)) return 0.5;
  return 1.5;
}

export function pickWeighted(pool: Question[], n: number, progress: Progress): Question[] {
  const items = pool.map((q) => ({ q, w: weight(progress.questions[q.id]) }));
  const picked: Question[] = [];
  while (picked.length < n && items.length > 0) {
    const total = items.reduce((sum, item) => sum + item.w, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (; idx < items.length - 1; idx++) {
      r -= items[idx].w;
      if (r <= 0) break;
    }
    picked.push(items[idx].q);
    items.splice(idx, 1);
  }
  return picked;
}

export function buildDeck(questions: Question[]): Card[] {
  return questions.map((q) => {
    const choices = shuffle([q.correct, ...q.distractors]);
    return { q, choices, answer: choices.indexOf(q.correct) };
  });
}
