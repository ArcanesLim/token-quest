"use client";

import { useEffect } from "react";
import { cardAnswer, cardChoices, cardText } from "@/lib/deck";
import type { AnswerLog, Mode } from "@/lib/game";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import Explanation, { PracticeBox } from "@/components/Explanation";

type Props = {
  lang: Lang;
  t: Strings;
  log: AnswerLog[];
  mode: Mode;
  bestStreak: number;
  newBest: boolean;
  reviewCount: number;
  onAgain: () => void;
  onReview: () => void;
  onHome: () => void;
};

export default function Results({
  lang,
  t,
  log,
  mode,
  bestStreak,
  newBest,
  reviewCount,
  onAgain,
  onReview,
  onHome,
}: Props) {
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
          {mode === "review" ? t.reviewComplete : t.gameComplete}
        </span>
        <span className="text-5xl font-semibold tabular-nums">
          {score}
          <span className="text-2xl text-slate-500">/{log.length}</span>
        </span>
        <span className="text-slate-300">{t.verdict(pct)}</span>
        <span className="flex flex-wrap justify-center gap-3 text-sm text-slate-400">
          <span>{t.pctCorrect(pct)}</span>
          <span>·</span>
          <span>{t.bestStreakIn(bestStreak)}</span>
          {newBest && (
            <>
              <span>·</span>
              <span className="text-amber-300">{t.newBest}</span>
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
          {t.playAgain}
        </button>
        {reviewCount > 0 && (
          <button
            type="button"
            onClick={onReview}
            title={t.reviewHint}
            className="rounded-xl border border-rose-400/40 px-5 py-3 font-medium text-rose-200 transition hover:bg-rose-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            {t.reviewMistakes(reviewCount)}
          </button>
        )}
        <button
          type="button"
          onClick={onHome}
          className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:border-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          {mode === "guide" ? t.backToSection : t.changeSelection}
        </button>
      </div>

      {missed.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t.toRemember(missed.length)}
          </h2>
          {missed.map(({ card, chosen }) => {
            const text = cardText(card, lang);
            const choices = cardChoices(card, lang);
            return (
              <article key={card.q.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="font-medium leading-relaxed">{text.question}</p>
                <p className="flex gap-2 text-sm leading-relaxed text-rose-300">
                  <span aria-hidden>✗</span>
                  <span>
                    <span className="sr-only">{t.yourAnswer}</span>
                    {choices[chosen]}
                  </span>
                </p>
                <p className="flex gap-2 text-sm leading-relaxed text-emerald-300">
                  <span aria-hidden>✓</span>
                  <span>
                    <span className="sr-only">{t.correctAnswer}</span>
                    {choices[cardAnswer(card)]}
                  </span>
                </p>
                <div className="text-sm">
                  <PracticeBox t={t} text={text} />
                </div>
                <details className="group text-sm">
                  <summary className="cursor-pointer select-none text-slate-400 hover:text-slate-200 focus:outline-none focus-visible:underline">
                    {t.fullExplanation}
                  </summary>
                  <div className="mt-3">
                    <Explanation t={t} text={text} withPractice={false} />
                  </div>
                </details>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
