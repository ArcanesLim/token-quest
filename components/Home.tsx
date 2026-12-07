"use client";

import { useState } from "react";
import { QUESTIONS, THEMES } from "@/lib/content";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { isMastered, resetProgress, type Progress } from "@/lib/progress";
import Hint from "@/components/Hint";
import { themeStyle } from "@/lib/themeStyle";

type Props = {
  lang: Lang;
  t: Strings;
  progress: Progress;
  onChoose: (theme: string) => void;
  onReview: () => void;
  reviewCount: number;
};

export default function Home({ lang, t, progress, onChoose, onReview, reviewCount }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = Object.values(progress.questions);
  const answered = stats.reduce((sum, s) => sum + s.seen, 0);
  const correct = stats.reduce((sum, s) => sum + s.correct, 0);
  const mastered = QUESTIONS.filter((q) => isMastered(progress.questions[q.id])).length;

  const themeCards = [
    ...THEMES.map((theme) => ({ id: theme.id, ...theme[lang] })),
    { id: "all", label: t.mixedLabel, description: t.mixedDescription },
  ];

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <Logo />
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-8xl">Token Quest</h1>
        <p className="max-w-xl text-lg leading-snug text-ink-soft">{t.tagline}</p>
      </header>

      {answered > 0 && (
        <section aria-label={t.progressLabel} className="grid grid-cols-3 gap-x-6 gap-y-5 border-t-2 border-ink pt-4">
          <Stat label={t.answered} value={answered} />
          <Stat label={t.accuracy} value={t.pct(Math.round((correct / answered) * 100))} />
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
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onChoose(theme.id)}
                className={`relative flex min-h-44 flex-col justify-between gap-6 p-5 text-left transition focus:outline-none focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-paper focus-visible:outline-4 focus-visible:outline-ink ${themeStyle(theme.id)} hover:brightness-95`}
              >
                <span className="flex flex-col gap-2">
                  <span className="flex items-baseline justify-between gap-2 text-sm">
                    <span>{t.questionCount(pool.length)}</span>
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

      {(reviewCount > 0 || answered > 0) && (
        <section className="flex flex-col items-start gap-3">
          {reviewCount > 0 && (
            <span className="flex items-center">
              <button
                type="button"
                onClick={onReview}
                className="min-h-14 border-2 border-ink px-6 py-3 font-medium text-ink transition hover:bg-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
              >
                {t.reviewMistakes(reviewCount)}
              </button>
              <Hint align="left" label={t.reviewHintLabel} text={t.reviewHint} />
            </span>
          )}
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
              className="min-h-11 px-1 text-xs text-ink-soft underline underline-offset-2 hover:text-ink focus:outline-none focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink"
            >
              {confirmReset ? t.resetConfirm : t.reset}
            </button>
          )}
        </section>
      )}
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
