"use client";

import { useEffect } from "react";
import type { AnswerLog, Mode } from "@/lib/game";

type Props = {
  log: AnswerLog[];
  mode: Mode;
  bestStreak: number;
  newBest: boolean;
  reviewCount: number;
  onAgain: () => void;
  onReview: () => void;
  onHome: () => void;
};

function verdict(pct: number): string {
  if (pct === 100) return "Flawless run.";
  if (pct >= 80) return "Sharp — expert territory.";
  if (pct >= 60) return "Solid. A few gaps to close.";
  if (pct >= 40) return "Getting there. Read the explanations below.";
  return "Good start. The review below is where the learning happens.";
}

export default function Results({ log, mode, bestStreak, newBest, reviewCount, onAgain, onReview, onHome }: Props) {
  const score = log.filter((l) => l.ok).length;
  const pct = Math.round((score / log.length) * 100);
  const missed = log.filter((l) => !l.ok);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Enter" && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        onAgain();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {mode === "review" ? "Review complete" : "Game complete"}
        </span>
        <span className="text-5xl font-semibold tabular-nums">
          {score}
          <span className="text-2xl text-slate-500">/{log.length}</span>
        </span>
        <span className="text-slate-300">{verdict(pct)}</span>
        <span className="flex flex-wrap justify-center gap-3 text-sm text-slate-400">
          <span>{pct}% correct</span>
          <span>·</span>
          <span>Best streak {bestStreak}</span>
          {newBest && (
            <>
              <span>·</span>
              <span className="text-amber-300">New personal best for this selection</span>
            </>
          )}
        </span>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAgain}
          autoFocus
          className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          Play again
        </button>
        {reviewCount > 0 && (
          <button
            type="button"
            onClick={onReview}
            title="Replays the questions you got wrong last time, across all themes and levels."
            className="rounded-xl border border-rose-400/40 px-5 py-3 font-medium text-rose-200 transition hover:bg-rose-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            Review mistakes · {reviewCount}
          </button>
        )}
        <button
          type="button"
          onClick={onHome}
          className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:border-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          Change theme or level
        </button>
      </div>

      {missed.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            What to remember · {missed.length}
          </h2>
          {missed.map(({ card, chosen }) => (
            <article key={card.q.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <p className="font-medium leading-relaxed">{card.q.question}</p>
              <p className="flex gap-2 text-sm leading-relaxed text-rose-300">
                <span aria-hidden>✗</span>
                <span>
                  <span className="sr-only">Your answer: </span>
                  {card.choices[chosen]}
                </span>
              </p>
              <p className="flex gap-2 text-sm leading-relaxed text-emerald-300">
                <span aria-hidden>✓</span>
                <span>
                  <span className="sr-only">Correct answer: </span>
                  {card.choices[card.answer]}
                </span>
              </p>
              <p className="text-sm leading-relaxed text-slate-400">{card.q.explanation}</p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
