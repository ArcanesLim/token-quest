"use client";

import { useState } from "react";
import { LEVELS, QUESTIONS, THEMES, type Level } from "@/lib/content";
import { GAME_LENGTH, poolFor, type Selection } from "@/lib/game";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { isMastered, resetProgress, type Progress } from "@/lib/progress";
import Hint from "@/components/Hint";
import { themeStyle } from "@/lib/themeStyle";

type Props = {
  lang: Lang;
  t: Strings;
  progress: Progress;
  selection: Selection;
  onSelect: (selection: Selection) => void;
  onStart: () => void;
  onReview: () => void;
  reviewCount: number;
};

export default function Home({ lang, t, progress, selection, onSelect, onStart, onReview, reviewCount }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = Object.values(progress.questions);
  const answered = stats.reduce((sum, s) => sum + s.seen, 0);
  const correct = stats.reduce((sum, s) => sum + s.correct, 0);
  const mastered = QUESTIONS.filter((q) => isMastered(progress.questions[q.id])).length;
  const available = poolFor(selection).length;
  const gameSize = Math.min(GAME_LENGTH, available);

  const themeCards = [
    { id: "all", label: t.mixedLabel, description: t.mixedDescription },
    ...THEMES.map((theme) => ({ id: theme.id, ...theme[lang] })),
  ];

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <Logo />
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-8xl">Token Quest</h1>
        <p className="max-w-xl text-lg leading-snug text-ink-soft">{t.tagline}</p>
      </header>

      {answered > 0 && (
        <section aria-label={t.progressLabel} className="grid grid-cols-2 gap-x-6 gap-y-5 border-t-2 border-ink pt-4 sm:grid-cols-4">
          <Stat label={t.answered} value={answered} />
          <Stat label={t.accuracy} value={t.pct(Math.round((correct / answered) * 100))} />
          <Stat label={t.bestStreak} value={progress.bestStreak} />
          <Stat
            label={t.mastered}
            value={`${mastered}/${QUESTIONS.length}`}
            hint={t.masteredHint}
            hintLabel={t.moreInfo}
          />
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{t.theme}</h2>
        <div className="grid sm:grid-cols-2">
          {themeCards.map((theme) => {
            const pool = QUESTIONS.filter((q) => theme.id === "all" || q.theme === theme.id);
            const done = pool.filter((q) => isMastered(progress.questions[q.id])).length;
            const active = selection.theme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect({ ...selection, theme: theme.id })}
                className={`relative flex min-h-44 flex-col justify-between gap-6 p-5 text-left transition focus:outline-none focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-paper focus-visible:outline-4 focus-visible:outline-ink ${themeStyle(theme.id)} ${
                  active ? "ring-8 ring-inset ring-paper outline-4 outline-ink z-10" : "hover:brightness-95"
                }`}
              >
                <span className="flex flex-col gap-2">
                  <span className="flex items-baseline justify-between gap-2 text-sm">
                    <span>{t.questionCount(pool.length)}</span>
                    {active && <span aria-hidden className="text-xl leading-none">✓</span>}
                  </span>
                  <span className="font-display text-3xl uppercase leading-none">{theme.label}</span>
                  <span className="text-sm leading-snug opacity-90">{theme.description}</span>
                </span>
                <span className="flex flex-col gap-3">
                  <span className="h-1 w-full bg-current/25" aria-hidden>
                    <span className="block h-full bg-current" style={{ width: `${pool.length ? (done / pool.length) * 100 : 0}%` }} />
                  </span>
                  <span aria-hidden className="text-3xl leading-none">⟶</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="flex items-center text-xs font-semibold uppercase tracking-widest text-ink-soft">
          {t.level}
          <Hint
            align="left"
            label={t.levelHintLabel}
            text={LEVELS.map((l) => `${t.levels[l]}${lang === "fr" ? " :" : ":"} ${t.levelHints[l]}`).join(" ")}
          />
        </h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.level}>
          {(["all", ...LEVELS] as (Level | "all")[]).map((level) => {
            const active = selection.level === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                title={level === "all" ? t.allLevelsHint : t.levelHints[level]}
                onClick={() => onSelect({ ...selection, level })}
                className={`min-h-11 border-2 border-ink px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${
                  active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/10"
                }`}
              >
                {level === "all" ? t.allLevels : t.levels[level]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sur mobile, les boutons restent collés en bas de l'écran pour éviter de faire défiler les thèmes. */}
      <section className="sticky bottom-0 -mx-4 flex flex-col gap-3 border-t-2 border-ink bg-paper px-4 py-3 sm:static sm:mx-0 sm:flex-row sm:items-center sm:border-0 sm:p-0">
        <button
          type="button"
          onClick={onStart}
          disabled={gameSize === 0}
          className="min-h-14 bg-ink px-6 py-3 font-display text-xl uppercase tracking-wide text-paper sm:px-8 sm:text-2xl transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-ink-soft"
        >
          {gameSize === 0 ? t.noQuestions : t.start(gameSize)}
        </button>
        {reviewCount > 0 && (
          <span className="flex items-center">
            <button
              type="button"
              onClick={onReview}
              className="min-h-14 flex-1 border-2 border-ink px-6 py-3 font-medium text-ink transition hover:bg-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              {t.reviewMistakes(reviewCount)}
            </button>
            <Hint align="right" label={t.reviewHintLabel} text={t.reviewHint} />
          </span>
        )}
      </section>

      <footer className="mt-auto flex flex-col gap-2 border-t-2 border-ink pt-4 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <span>{t.footer(QUESTIONS.length)}</span>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => {
              if (confirmReset) {
                resetProgress();
                setConfirmReset(false);
              } else {
                setConfirmReset(true);
              }
            }}
            onBlur={() => setConfirmReset(false)}
            className="min-h-11 self-start px-1 text-ink-soft underline underline-offset-2 hover:text-ink focus:outline-none focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink sm:self-auto"
          >
            {confirmReset ? t.resetConfirm : t.reset}
          </button>
        )}
      </footer>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
  hintLabel,
}: {
  label: string;
  value: string | number;
  hint?: string;
  hintLabel?: string;
}) {
  return (
    <div>
      <div className="font-display text-5xl leading-none tabular-nums">{value}</div>
      <div className="mt-1 flex items-center text-xs text-ink-soft">
        {label}
        {hint && <Hint text={hint} label={hintLabel ?? label} align="right" />}
      </div>
    </div>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden>
      <circle cx="32" cy="32" r="29" fill="none" stroke="#0b0b0b" strokeWidth="3" />
      <path d="M32 14 47 23v18L32 50 17 41V23z" fill="none" stroke="#0b0b0b" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="5" fill="#0b0b0b" />
    </svg>
  );
}
