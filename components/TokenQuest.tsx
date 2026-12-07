"use client";

import BullshitButton from "@/components/BullshitButton";
import { useEffect, useState, useSyncExternalStore } from "react";
import { QUESTIONS } from "@/lib/content";
import type { Section } from "@/lib/guide";
import { buildDeck, pickWeighted, type Card } from "@/lib/deck";
import {
  GAME_LENGTH,
  poolFor,
  selectionKey,
  type AnswerLog,
  type Mode,
  type Selection,
} from "@/lib/game";
import { STRINGS } from "@/lib/i18n";
import { getLang, getServerLang, setLang, subscribeLang, LANGS } from "@/lib/lang";
import {
  getProgress,
  getServerProgress,
  isMissed,
  recordGame,
  subscribeProgress,
} from "@/lib/progress";
import About from "@/components/About";
import Guide from "@/components/Guide";
import Home from "@/components/Home";
import LanguageToggle from "@/components/LanguageToggle";
import Play from "@/components/Play";
import Results from "@/components/Results";
import Setup from "@/components/Setup";

type Screen =
  | { name: "home" | "setup" | "learn" | "about" }
  | { name: "play"; mode: Mode; deck: Card[]; run: number }
  | { name: "results"; mode: Mode; log: AnswerLog[]; bestStreak: number; newBest: boolean };

export default function TokenQuest() {
  const progress = useSyncExternalStore(subscribeProgress, getProgress, getServerProgress);
  const lang = useSyncExternalStore(subscribeLang, getLang, getServerLang);
  const t = STRINGS[lang];
  const [selection, setSelection] = useState<Selection>({ theme: "all", level: "all" });
  const [screen, setScreen] = useState<Screen>({ name: "learn" });
  const [run, setRun] = useState(0);
  // Onglet « Comprendre » : section ouverte, et section dont on joue le « Teste-toi ».
  const [guideOpen, setGuideOpen] = useState<string | null>(null);
  const [guideTest, setGuideTest] = useState<Section | null>(null);

  // L'app s'ouvre sur « Comprendre », en français. Lien direct : ?page=jouer, ?page=apropos et ?lang=en (ou nl) changent cela.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("lang");
    const found = LANGS.find((code) => code === wanted);
    if (found) setLang(found);
    const page = params.get("page");
    // Lecture de l'adresse après le premier rendu : la page statique reste identique côté serveur et côté navigateur.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (page === "jouer" || page === "play") setScreen({ name: "home" });
    else if (page === "apropos" || page === "about") setScreen({ name: "about" });
  }, []);

  // La langue de la page (lecteurs d'écran, césure) suit le sélecteur.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const reviewPool = QUESTIONS.filter((q) => isMissed(progress.questions[q.id]));

  function start(mode: Mode, section: Section | null = guideTest) {
    const pool =
      mode === "review"
        ? reviewPool
        : mode === "guide" && section
          ? QUESTIONS.filter((q) => section.questions.includes(q.id))
          : poolFor(selection);
    if (mode === "guide") setGuideTest(section);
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

  const contextLabel =
    screen.name === "learn" ? (guideOpen ? `Comprendre / ${guideOpen}` : "Comprendre") : screen.name === "results" ? "Résultats" : screen.name === "about" ? "À propos" : screen.name === "setup" ? "Niveau" : "Accueil";

  const tab = screen.name === "about" ? "about" : screen.name === "learn" || ("mode" in screen && screen.mode === "guide") ? "learn" : "play";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-8">
      {/* React place ce titre dans le <head> et le met à jour à chaque changement de langue. */}
      <title>{t.title}</title>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {screen.name === "play" ? (
          <span />
        ) : (
          <nav aria-label={t.tabsLabel} className="inline-flex border-2 border-ink text-sm">
            {(["play", "learn", "about"] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-current={tab === id ? "page" : undefined}
                onClick={() => {
                  setScreen({ name: id === "play" ? "home" : id });
                  window.scrollTo({ top: 0 });
                }}
                className={`min-h-11 px-3 py-1.5 font-semibold sm:px-5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink ${
                  tab === id ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/10"
                }`}
              >
                {id === "play" ? t.tabPlay : id === "learn" ? t.tabLearn : t.tabAbout}
              </button>
            ))}
          </nav>
        )}
        <LanguageToggle lang={lang} label={t.languageLabel} />
      </div>
      {screen.name === "about" && <About t={t} />}
      {screen.name === "learn" && (
        <Guide lang={lang} t={t} openId={guideOpen} onOpen={setGuideOpen} onTest={(section) => start("guide", section)} />
      )}
      {screen.name === "home" && (
        <Home
          lang={lang}
          t={t}
          progress={progress}
          onChoose={(theme) => {
            setSelection({ ...selection, theme });
            setScreen({ name: "setup" });
            window.scrollTo({ top: 0 });
          }}
          onReview={() => start("review")}
          reviewCount={reviewPool.length}
        />
      )}
      {screen.name === "setup" && (
        <Setup
          lang={lang}
          t={t}
          selection={selection}
          onSelect={setSelection}
          onStart={() => start("normal")}
          onBack={() => setScreen({ name: "home" })}
        />
      )}
      {screen.name === "play" && (
        <Play
          key={screen.run}
          lang={lang}
          t={t}
          deck={screen.deck}
          mode={screen.mode}
          onQuit={() => setScreen({ name: screen.mode === "guide" ? "learn" : "home" })}
          onFinish={(log, bestStreak) => finish(screen.mode, log, bestStreak)}
        />
      )}
      {screen.name === "results" && (
        <Results
          lang={lang}
          t={t}
          log={screen.log}
          mode={screen.mode}
          bestStreak={screen.bestStreak}
          newBest={screen.newBest}
          reviewCount={reviewPool.length}
          onAgain={() =>
            start(screen.mode === "guide" ? "guide" : screen.mode === "review" && reviewPool.length > 0 ? "review" : "normal")
          }
          onReview={() => start("review")}
          onHome={() => setScreen({ name: screen.mode === "guide" ? "learn" : "home" })}
        />
      )}
      {screen.name !== "play" && <BullshitButton lang={lang} context={contextLabel} />}
      <p className="mt-6 text-center text-xs text-ink-soft">Copyright © 2026 Cédric Roos</p>
    </main>
  );
}
