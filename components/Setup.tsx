"use client";

import { LEVELS, QUESTIONS, THEMES, type Level } from "@/lib/content";
import { GAME_LENGTH, poolFor, type Selection } from "@/lib/game";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import Hint from "@/components/Hint";
import { themeStyle } from "@/lib/themeStyle";

type Props = {
  lang: Lang;
  t: Strings;
  selection: Selection;
  onSelect: (selection: Selection) => void;
  onStart: () => void;
  onBack: () => void;
};

// Page qui s'ouvre une fois le thème choisi : niveau, puis départ.
export default function Setup({ lang, t, selection, onSelect, onStart, onBack }: Props) {
  const theme =
    selection.theme === "all"
      ? { label: t.mixedLabel, description: t.mixedDescription }
      : THEMES.find((x) => x.id === selection.theme)?.[lang];
  const total = QUESTIONS.filter((q) => selection.theme === "all" || q.theme === selection.theme).length;
  const gameSize = Math.min(GAME_LENGTH, poolFor(selection).length);

  return (
    <div className="flex flex-col gap-10">
      <button
        type="button"
        onClick={onBack}
        className="min-h-11 self-start px-1 text-sm font-medium underline underline-offset-2 hover:text-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        {t.changeTheme}
      </button>

      <header className={`flex flex-col gap-3 p-5 ${themeStyle(selection.theme)}`}>
        <span className="text-sm">{t.questionCount(total)}</span>
        <h1 className="font-display text-5xl uppercase leading-none sm:text-6xl">{theme?.label}</h1>
        <p className="text-sm leading-snug opacity-90">{theme?.description}</p>
      </header>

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
          {([...LEVELS, "all"] as (Level | "all")[]).map((level) => {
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

      <button
        type="button"
        onClick={onStart}
        disabled={gameSize === 0}
        className="min-h-14 self-start bg-ink px-8 py-3 font-display text-2xl uppercase tracking-wide text-paper transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-ink-soft"
      >
        {gameSize === 0 ? t.noQuestions : t.start(gameSize)}
      </button>
    </div>
  );
}
