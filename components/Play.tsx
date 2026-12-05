"use client";

import { useEffect, useRef, useState } from "react";
import { themeText } from "@/lib/content";
import { cardAnswer, cardChoices, cardText, type Card } from "@/lib/deck";
import type { AnswerLog, Mode } from "@/lib/game";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { recordAnswer } from "@/lib/progress";
import Explanation from "@/components/Explanation";

type Props = {
  lang: Lang;
  t: Strings;
  deck: Card[];
  mode: Mode;
  onQuit: () => void;
  onFinish: (log: AnswerLog[], bestStreak: number) => void;
};

export default function Play({ lang, t, deck, mode, onQuit, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [log, setLog] = useState<AnswerLog[]>([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const card = deck[index];
  const text = cardText(card, lang);
  const choices = cardChoices(card, lang);
  const answer = cardAnswer(card);
  const answered = chosen !== null;
  const score = log.filter((l) => l.ok).length;
  const isLast = index === deck.length - 1;

  function choose(i: number) {
    if (answered) return;
    const ok = i === answer;
    const nextStreak = ok ? streak + 1 : 0;
    setChosen(i);
    setLog([...log, { card, chosen: i, ok }]);
    setStreak(nextStreak);
    setBestStreak(Math.max(bestStreak, nextStreak));
    recordAnswer(card.q.id, ok);
  }

  function next() {
    if (!answered) return;
    if (isLast) {
      onFinish(log, bestStreak);
      return;
    }
    setIndex(index + 1);
    setChosen(null);
  }

  // Clavier : 1 à 4 pour répondre, Entrée ou → pour continuer.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const n = Number(event.key);
      if (!answered && Number.isInteger(n) && n >= 1 && n <= choices.length) {
        event.preventDefault();
        choose(n - 1);
      } else if (answered && (event.key === "Enter" || event.key === "ArrowRight")) {
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Après une réponse : amener le haut de l'explication à l'écran (sans sauter au bouton du bas),
  // puis donner le focus au bouton « Question suivante » sans faire défiler la page.
  useEffect(() => {
    if (!answered) return;
    const el = panel.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.6) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    nextButton.current?.focus({ preventScroll: true });
  }, [answered]);

  const ok = answered && chosen === answer;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onQuit}
          title={t.quitHint}
          className="text-sm text-slate-400 hover:text-slate-200 focus:outline-none focus-visible:underline"
        >
          {t.quit}
        </button>
        <div
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800"
          role="progressbar"
          aria-label={t.gameProgress}
          aria-valuemin={0}
          aria-valuemax={deck.length}
          aria-valuenow={index + (answered ? 1 : 0)}
        >
          <div
            className="h-full rounded-full bg-indigo-500 transition-all"
            style={{ width: `${((index + (answered ? 1 : 0)) / deck.length) * 100}%` }}
          />
        </div>
        <span className="text-sm tabular-nums text-slate-400">
          {index + 1}/{deck.length}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        {mode === "review" && <Pill className="border-rose-400/40 text-rose-200">{t.reviewBadge}</Pill>}
        {mode === "guide" && <Pill className="border-indigo-400/40 text-indigo-200">{t.guideBadge}</Pill>}
        <Pill>{themeText(card.q.theme, lang).label}</Pill>
        <Pill>{t.levels[card.q.level]}</Pill>
        <Pill>{t.types[card.q.type]}</Pill>
        <span className="ml-auto flex gap-3 tabular-nums text-slate-400">
          <span title={t.scoreHint}>✓ {score}</span>
          <span title={t.streakHint}>{t.streak(streak)}</span>
        </span>
      </div>

      <h2 className="text-lg font-medium leading-relaxed sm:text-xl">{text.question}</h2>

      <ol className="flex flex-col gap-3">
        {choices.map((choice, i) => {
          const isCorrect = i === answer;
          const isChosen = i === chosen;
          let style = "border-slate-800 bg-slate-900/60 hover:border-slate-500 hover:bg-slate-900";
          let badge = "border-slate-700 text-slate-400";
          if (answered && isCorrect) {
            style = "border-emerald-500 bg-emerald-500/10";
            badge = "border-emerald-500 bg-emerald-500 text-slate-950";
          } else if (answered && isChosen) {
            style = "border-rose-500 bg-rose-500/10";
            badge = "border-rose-500 bg-rose-500 text-slate-950";
          } else if (answered) {
            style = "border-slate-800 bg-slate-900/30 opacity-60";
          }
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-default ${style}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${badge}`}
                  aria-hidden
                >
                  {answered && isCorrect ? "✓" : answered && isChosen ? "✗" : i + 1}
                </span>
                <span className="leading-relaxed">{choice}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite">
        {answered && (
          <div
            ref={panel}
            className={`flex scroll-mt-4 flex-col gap-4 rounded-xl border p-4 sm:p-5 ${
              ok ? "border-emerald-500/40 bg-emerald-500/5" : "border-rose-500/40 bg-rose-500/5"
            }`}
          >
            <p className={`font-semibold ${ok ? "text-emerald-300" : "text-rose-300"}`}>{ok ? t.correct : t.notQuite}</p>
            <Explanation t={t} text={text} />
            {/* Sur mobile, le bouton reste visible en bas de l'écran pendant la lecture de l'explication. */}
            <div className="sticky bottom-0 -mx-4 -mb-4 flex items-center justify-between gap-3 rounded-b-xl border-t border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur sm:static sm:m-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <span className="text-xs text-slate-500">{t.term(text.term)}</span>
              <button
                ref={nextButton}
                type="button"
                onClick={next}
                className="shrink-0 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                {isLast ? t.seeResults : t.nextQuestion} <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Pill({ children, className = "border-slate-700 text-slate-300" }: { children: React.ReactNode; className?: string }) {
  return <span className={`rounded-full border px-2.5 py-0.5 ${className}`}>{children}</span>;
}
