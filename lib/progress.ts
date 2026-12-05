// Progression du joueur, gardée uniquement dans le navigateur (localStorage).
// Exposée comme un « store » externe pour useSyncExternalStore.

const KEY = "token-quest:v1";

export type QuestionStat = { seen: number; correct: number; streak: number };

export type Progress = {
  questions: Record<string, QuestionStat>;
  best: Record<string, number>; // sélection (thème|niveau) -> meilleur pourcentage
  games: number;
  bestStreak: number;
};

const EMPTY: Progress = { questions: {}, best: {}, games: 0, bestStreak: 0 };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    if (parsed && typeof parsed === "object" && parsed.questions) {
      return { ...EMPTY, ...parsed };
    }
  } catch {
    // Donnée illisible : on repart d'une progression vide.
  }
  return EMPTY;
}

function save(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Stockage plein ou désactivé : la progression reste en mémoire pour la session.
  }
  listeners.forEach((listener) => listener());
}

export function getProgress(): Progress {
  if (cache === null) cache = load();
  return cache;
}

export function getServerProgress(): Progress {
  return EMPTY;
}

export function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function recordAnswer(id: string, ok: boolean) {
  const current = getProgress();
  const prev = current.questions[id] ?? { seen: 0, correct: 0, streak: 0 };
  save({
    ...current,
    questions: {
      ...current.questions,
      [id]: {
        seen: prev.seen + 1,
        correct: prev.correct + (ok ? 1 : 0),
        streak: ok ? prev.streak + 1 : 0,
      },
    },
  });
}

export function recordGame(selectionKey: string | null, pct: number, streak: number) {
  const current = getProgress();
  const best = { ...current.best };
  if (selectionKey !== null) best[selectionKey] = Math.max(best[selectionKey] ?? 0, pct);
  save({
    ...current,
    best,
    games: current.games + 1,
    bestStreak: Math.max(current.bestStreak, streak),
  });
}

export function resetProgress() {
  save(EMPTY);
}

// Une question est « maîtrisée » après deux bonnes réponses d'affilée.
export const MASTERY_STREAK = 2;

export function isMastered(stat?: QuestionStat): boolean {
  return (stat?.streak ?? 0) >= MASTERY_STREAK;
}

export function isMissed(stat?: QuestionStat): boolean {
  return stat !== undefined && stat.seen > 0 && stat.streak === 0;
}
