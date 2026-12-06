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
      <section className="-mx-4 flex flex-col gap-3 bg-ink px-4 py-10 text-paper sm:mx-0 sm:px-8">
        <span className="text-sm font-medium uppercase tracking-widest">
          {mode === "review" ? t.reviewComplete : t.gameComplete}
        </span>
        <span className="font-display text-8xl leading-none tabular-nums sm:text-9xl">
          {score}
          <span className="text-5xl opacity-60 sm:text-6xl">/{log.length}</span>
        </span>
        <span className="text-xl leading-snug">{t.verdict(pct)}</span>
        <span className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
          <span>{t.pctCorrect(pct)}</span>
          <span aria-hidden>·</span>
          <span>{t.bestStreakIn(bestStreak)}</span>
          {newBest && (
            <>
              <span aria-hidden>·</span>
              <span className="bg-t-coding px-1.5 font-semibold text-ink">{t.newBest}</span>
            </>
          )}
        </span>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAgain}
          autoFocus
          className="min-h-14 bg-ink px-8 py-3 font-display text-2xl uppercase tracking-wide text-paper transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {t.playAgain}
        </button>
        {reviewCount > 0 && (
          <button
            type="button"
            onClick={onReview}
            title={t.reviewHint}
            className="min-h-14 border-2 border-ink px-6 py-3 font-medium transition hover:bg-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
          >
            {t.reviewMistakes(reviewCount)}
          </button>
        )}
        <button
          type="button"
          onClick={onHome}
          className="min-h-14 border-2 border-ink px-6 py-3 font-medium transition hover:bg-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {mode === "guide" ? t.backToSection : t.changeSelection}
        </button>
      </div>

      {missed.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-display text-4xl uppercase leading-none">{t.toRemember(missed.length)}</h2>
          {missed.map(({ card, chosen }) => {
            const text = cardText(card, lang);
            const choices = cardChoices(card, lang);
            return (
              <article key={card.q.id} className="flex flex-col gap-3 border-t-2 border-ink pt-4">
                <p className="text-lg font-medium leading-snug">{text.question}</p>
                <p className="flex gap-2 bg-wrong px-3 py-2 leading-relaxed">
                  <span aria-hidden className="font-semibold">✗</span>
                  <span>
                    <span className="sr-only">{t.yourAnswer}</span>
                    {choices[chosen]}
                  </span>
                </p>
                <p className="flex gap-2 bg-right px-3 py-2 leading-relaxed">
                  <span aria-hidden className="font-semibold">✓</span>
                  <span>
                    <span className="sr-only">{t.correctAnswer}</span>
                    {choices[cardAnswer(card)]}
                  </span>
                </p>
                <div className="text-sm">
                  <PracticeBox t={t} text={text} />
                </div>
                <details className="group text-sm">
                  <summary className="min-h-11 cursor-pointer select-none py-2 font-medium underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink">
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
