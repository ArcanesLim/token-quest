"use client";

import { useEffect, useRef, useState } from "react";
import { themeText } from "@/lib/content";
import { cardAnswer, cardChoices, cardText, type Card } from "@/lib/deck";
import type { AnswerLog, Mode } from "@/lib/game";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { recordAnswer } from "@/lib/progress";
import BullshitButton from "@/components/BullshitButton";
import Explanation from "@/components/Explanation";
import { themeStyle } from "@/lib/themeStyle";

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
      el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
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
          className="min-h-11 text-sm font-medium underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {t.quit}
        </button>
        <div
          className="h-2 flex-1 bg-ink/15"
          role="progressbar"
          aria-label={t.gameProgress}
          aria-valuemin={0}
          aria-valuemax={deck.length}
          aria-valuenow={index + (answered ? 1 : 0)}
        >
          <div className="h-full bg-ink transition-all" style={{ width: `${((index + (answered ? 1 : 0)) / deck.length) * 100}%` }} />
        </div>
        <span className="font-display text-2xl leading-none tabular-nums">
          {index + 1}/{deck.length}
        </span>
      </div>

      <div className={`-mx-4 flex flex-col gap-4 px-4 py-6 sm:mx-0 sm:px-6 ${themeStyle(card.q.theme)}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          {mode === "review" && <Pill>{t.reviewBadge}</Pill>}
          {mode === "guide" && <Pill>{t.guideBadge}</Pill>}
          <Pill>{themeText(card.q.theme, lang).label}</Pill>
          <Pill>{t.levels[card.q.level]}</Pill>
          <Pill>{t.types[card.q.type]}</Pill>
          <span className="ml-auto flex gap-3 tabular-nums">
            <span title={t.scoreHint}>✓ {score}</span>
            <span title={t.streakHint}>{t.streak(streak)}</span>
          </span>
        </div>
        <h2 className="text-xl font-medium leading-snug sm:text-2xl">{text.question}</h2>
      </div>

      <ol className="flex flex-col gap-3">
        {choices.map((choice, i) => {
          const isCorrect = i === answer;
          const isChosen = i === chosen;
          let style = "border-ink bg-paper hover:bg-ink/5";
          let badge = "bg-ink text-paper";
          if (answered && isCorrect) {
            style = "border-ink bg-right";
            badge = "bg-ink text-paper";
          } else if (answered && isChosen) {
            style = "border-ink bg-wrong";
            badge = "bg-ink text-paper";
          } else if (answered) {
            style = "border-ink/30 bg-paper text-ink-soft";
            badge = "bg-ink/30 text-paper";
          }
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex min-h-14 w-full items-start gap-3 border-2 p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:cursor-default ${style}`}
              >
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center font-display text-base ${badge}`} aria-hidden>
                  {answered && isCorrect ? "✓" : answered && isChosen ? "✗" : i + 1}
                </span>
                <span className="text-lg leading-snug">{choice}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite">
        {answered && (
          <div ref={panel} className="flex scroll-mt-4 flex-col border-2 border-ink">
            <p className={`flex items-center gap-3 px-4 py-3 font-display text-3xl uppercase leading-none sm:px-5 ${ok ? "bg-right" : "bg-wrong"}`}>
              <span aria-hidden>{ok ? "✓" : "✗"}</span>
              {ok ? t.correct : t.notQuite}
            </p>
            <div className="flex flex-col gap-4 p-4 sm:p-5">
              <Explanation t={t} text={text} />
              {/* Sur mobile, le bouton reste visible en bas de l'écran pendant la lecture de l'explication. */}
              <div className="sticky bottom-0 -mx-4 -mb-4 flex items-center justify-between gap-3 border-t-2 border-ink bg-paper px-4 py-3 sm:static sm:m-0 sm:border-0 sm:p-0">
                <span className="text-xs text-ink-soft">{t.term(text.term)}</span>
                <button
                  ref={nextButton}
                  type="button"
                  onClick={next}
                  className="min-h-12 shrink-0 bg-ink px-6 py-2 font-display text-xl uppercase tracking-wide text-paper transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                >
                  {isLast ? t.seeResults : t.nextQuestion} <span aria-hidden>⟶</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <BullshitButton lang={lang} context={`Question ${card.q.id}`} />
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="border border-current px-2.5 py-0.5">{children}</span>;
}
