"use client";

import { useState, useSyncExternalStore } from "react";
import { QUESTIONS } from "@/lib/content";
import { buildDeck, pickWeighted, type Card } from "@/lib/deck";
import {
  GAME_LENGTH,
  poolFor,
  selectionKey,
  type AnswerLog,
  type Mode,
  type Selection,
} from "@/lib/game";
import {
  getProgress,
  getServerProgress,
  isMissed,
  recordGame,
  subscribeProgress,
} from "@/lib/progress";
import Home from "@/components/Home";
import Play from "@/components/Play";
import Results from "@/components/Results";

type Screen =
  | { name: "home" }
  | { name: "play"; mode: Mode; deck: Card[]; run: number }
  | { name: "results"; mode: Mode; log: AnswerLog[]; bestStreak: number; newBest: boolean };

export default function TokenQuest() {
  const progress = useSyncExternalStore(subscribeProgress, getProgress, getServerProgress);
  const [selection, setSelection] = useState<Selection>({ theme: "all", level: "all" });
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const [run, setRun] = useState(0);

  const reviewPool = QUESTIONS.filter((q) => isMissed(progress.questions[q.id]));

  function start(mode: Mode) {
    const pool = mode === "review" ? reviewPool : poolFor(selection);
    const picked = pickWeighted(pool, Math.min(GAME_LENGTH, pool.length), getProgress());
    if (picked.length === 0) return;
    setRun(run + 1);
    setScreen({ name: "play", mode, deck: buildDeck(picked), run: run + 1 });
    window.scrollTo({ top: 0 });
  }

  function finish(mode: Mode, log: AnswerLog[], bestStreak: number) {
    const pct = Math.round((log.filter((l) => l.ok).length / log.length) * 100);
    const key = mode === "normal" ? selectionKey(selection) : null;
    const previous = key !== null ? getProgress().best[key] : undefined;
    const newBest = key !== null && previous !== undefined && pct > previous;
    recordGame(key, pct, bestStreak);
    setScreen({ name: "results", mode, log, bestStreak, newBest });
    window.scrollTo({ top: 0 });
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10">
      {screen.name === "home" && (
        <Home
          progress={progress}
          selection={selection}
          onSelect={setSelection}
          onStart={() => start("normal")}
          onReview={() => start("review")}
          reviewCount={reviewPool.length}
        />
      )}
      {screen.name === "play" && (
        <Play
          key={screen.run}
          deck={screen.deck}
          mode={screen.mode}
          onQuit={() => setScreen({ name: "home" })}
          onFinish={(log, bestStreak) => finish(screen.mode, log, bestStreak)}
        />
      )}
      {screen.name === "results" && (
        <Results
          log={screen.log}
          mode={screen.mode}
          bestStreak={screen.bestStreak}
          newBest={screen.newBest}
          reviewCount={reviewPool.length}
          onAgain={() => start(screen.mode === "review" && reviewPool.length > 0 ? "review" : "normal")}
          onReview={() => start("review")}
          onHome={() => setScreen({ name: "home" })}
        />
      )}
    </main>
  );
}
