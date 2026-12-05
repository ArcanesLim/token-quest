import type { Question, QuestionText } from "@/lib/content";
import type { Lang } from "@/lib/lang";
import { isMastered, isMissed, type Progress, type QuestionStat } from "@/lib/progress";

// Une carte garde l'ordre d'affichage des réponses, pas leurs textes :
// la langue peut ainsi changer en pleine partie sans perdre la question en cours.
// Dans `order`, l'indice 0 désigne la bonne réponse, 1 à 3 les mauvaises.
export type Card = { q: Question; order: number[] };

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function cardText(card: Card, lang: Lang): QuestionText {
  return card.q[lang];
}

export function cardChoices(card: Card, lang: Lang): string[] {
  const t = card.q[lang];
  const all = [t.correct, ...t.distractors];
  return card.order.map((i) => all[i]);
}

export function cardAnswer(card: Card): number {
  return card.order.indexOf(0);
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
  return questions.map((q) => ({ q, order: shuffle([0, ...q.en.distractors.map((_, i) => i + 1)]) }));
}
