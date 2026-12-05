"use client";

import { useState } from "react";
import { LEVELS, LEVEL_HINTS, LEVEL_LABELS, QUESTIONS, THEMES, type Level } from "@/lib/content";
import { isMastered, resetProgress, type Progress } from "@/lib/progress";
import Hint from "@/components/Hint";
import { GAME_LENGTH, poolFor, type Selection } from "@/lib/game";

type Props = {
  progress: Progress;
  selection: Selection;
  onSelect: (selection: Selection) => void;
  onStart: () => void;
  onReview: () => void;
  reviewCount: number;
};

export default function Home({ progress, selection, onSelect, onStart, onReview, reviewCount }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = Object.values(progress.questions);
  const answered = stats.reduce((sum, s) => sum + s.seen, 0);
  const correct = stats.reduce((sum, s) => sum + s.correct, 0);
  const mastered = QUESTIONS.filter((q) => isMastered(progress.questions[q.id])).length;
  const available = poolFor(selection).length;
  const gameSize = Math.min(GAME_LENGTH, available);

  const themeCards = [
    { id: "all", label: "Mixed", description: "A bit of everything, weighted toward what you miss." },
    ...THEMES,
  ];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Token Quest</h1>
        </div>
        <p className="max-w-xl text-slate-400">
          Sharpen your understanding of AI, code and AI workflows — one precise question at a time.
        </p>
      </header>

      {answered > 0 && (
        <section aria-label="Your progress" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Answered" value={answered} />
          <Stat label="Accuracy" value={`${Math.round((correct / answered) * 100)}%`} />
          <Stat label="Best streak" value={progress.bestStreak} />
          <Stat
            label="Mastered"
            value={`${mastered}/${QUESTIONS.length}`}
            hint="A question counts as mastered once you answer it correctly twice in a row."
          />
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Theme</h2>
        <div className="grid gap-3 sm:grid-cols-2">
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
                className={`flex flex-col gap-2 rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  active
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-medium">{theme.label}</span>
                  <span className="text-xs text-slate-500">{pool.length} q</span>
                </span>
                <span className="text-sm leading-snug text-slate-400">{theme.description}</span>
                <span className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-800" aria-hidden>
                  <span
                    className="block h-full rounded-full bg-emerald-500"
                    style={{ width: `${pool.length ? (done / pool.length) * 100 : 0}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="flex items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
          Level
          <Hint
            align="left"
            label="About levels"
            text={`${LEVELS.map((l) => `${LEVEL_LABELS[l]}: ${LEVEL_HINTS[l]}`).join(" ")}`}
          />
        </h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Level">
          {(["all", ...LEVELS] as (Level | "all")[]).map((level) => {
            const active = selection.level === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                title={level === "all" ? "Questions from every level" : LEVEL_HINTS[level]}
                onClick={() => onSelect({ ...selection, level })}
                className={`rounded-full border px-4 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  active
                    ? "border-indigo-400 bg-indigo-500/15 text-indigo-100"
                    : "border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                {level === "all" ? "All levels" : LEVEL_LABELS[level]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sur mobile, les boutons restent collés en bas de l'écran pour éviter de faire défiler les thèmes. */}
      <section className="sticky bottom-0 -mx-4 flex flex-col gap-3 border-t border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:flex-row sm:items-center sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <button
          type="button"
          onClick={onStart}
          disabled={gameSize === 0}
          className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:shadow-none"
        >
          {gameSize === 0 ? "No questions for this selection yet" : `Start · ${gameSize} questions`}
        </button>
        {reviewCount > 0 && (
          <span className="flex items-center">
            <button
              type="button"
              onClick={onReview}
              className="flex-1 rounded-xl border border-rose-400/40 px-5 py-3 font-medium text-rose-200 transition hover:bg-rose-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              Review mistakes · {reviewCount}
            </button>
            <Hint
              align="right"
              label="About review"
              text="Replays the questions you got wrong last time, across all themes and levels, until you get them right."
            />
          </span>
        )}
      </section>

      <footer className="mt-auto flex flex-col gap-2 border-t border-slate-800 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          {QUESTIONS.length} questions · Keys 1–4 to answer, Enter for next · Progress is saved in this
          browser only.
        </span>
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
            className="self-start text-slate-500 underline-offset-2 hover:text-rose-300 hover:underline focus:outline-none focus-visible:text-rose-300 sm:self-auto"
          >
            {confirmReset ? "Click again to erase all progress" : "Reset progress"}
          </button>
        )}
      </footer>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
      <div className="flex items-center text-xs text-slate-500">
        {label}
        {hint && <Hint text={hint} label={`About ${label.toLowerCase()}`} align="right" />}
      </div>
      <div className="mt-1 text-xl font-semibold tabular-nums">{value}</div>
    </div>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden>
      <rect width="64" height="64" rx="14" fill="#4f46e5" />
      <path
        d="M32 12 49 22v20L32 52 15 42V22z"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="6" fill="#fbbf24" />
    </svg>
  );
}
