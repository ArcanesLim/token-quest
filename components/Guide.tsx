"use client";

import type React from "react";

import { SECTIONS, type Figure, type Section, type Step } from "@/lib/guide";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { themeStyle, themeText } from "@/lib/themeStyle";

// Onglet « Comprendre » : la liste des sections, puis une section ouverte avec son schéma,
// le principe, un exemple, le piège, les chiffres sourcés, « Dans ta pratique » et « Teste-toi ».

// Chaque section prend, à tour de rôle, la couleur d'un thème (jamais le noir, réservé au mélange).
const SECTION_COLORS = ["llm", "prompting", "agents", "coding", "web", "security"];
const sectionColor = (index: number) => themeStyle(SECTION_COLORS[index % SECTION_COLORS.length]);
const sectionText = (index: number) => themeText(SECTION_COLORS[index % SECTION_COLORS.length]);

type Props = {
  lang: Lang;
  t: Strings;
  openId: string | null;
  onOpen: (id: string | null) => void;
  onTest: (section: Section) => void;
};

export default function Guide({ lang, t, openId, onOpen, onTest }: Props) {
  const index = SECTIONS.findIndex((s) => s.id === openId);
  if (index === -1) return <SectionList lang={lang} t={t} onOpen={onOpen} />;
  const section = SECTIONS[index];
  const text = section[lang];

  function go(id: string | null) {
    onOpen(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <article className="flex flex-col gap-10">
      <button
        type="button"
        onClick={() => go(null)}
        className="min-h-11 self-start text-sm font-medium underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        ← {t.allSections}
      </button>
      <header className={`-mx-4 flex flex-col gap-4 px-4 py-8 sm:mx-0 sm:px-8 sm:py-10 ${sectionColor(index)}`}>
        <p className="text-sm font-medium">{t.sectionOf(index + 1, SECTIONS.length)}</p>
        <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">{text.title}</h1>
        <p className="max-w-xl text-lg leading-snug">{text.summary}</p>
      </header>

      <Schema steps={section.schema[lang]} ordered={section.ordered !== false} label={t.schemaLabel} />

      <div className="flex flex-col gap-8">
        <Part title={t.principleLabel}>{text.principle}</Part>
        {text.example.trim() !== "" && <Part title={t.exampleLabel}>{text.example}</Part>}
        {text.pitfall.trim() !== "" && <Part title={t.pitfallLabel}>{text.pitfall}</Part>}
      </div>

      <Figures lang={lang} t={t} figures={section.figures} updated={section.updated} />

      {text.practice.trim() !== "" && (
        <div className="bg-ink px-5 py-6 text-paper sm:px-8">
          <h2 className="mb-3 font-display text-3xl uppercase leading-none">{t.practiceLabel}</h2>
          <p className="whitespace-pre-line text-lg leading-relaxed">{text.practice}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => onTest(section)}
        className="min-h-14 self-start bg-ink px-8 py-3 font-display text-2xl uppercase tracking-wide text-paper transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        {t.testYourself(section.questions.length)} ⟶
      </button>

      <nav className="flex justify-between gap-4 border-t-2 border-ink pt-8">
        {index > 0 ? (
          <button
            type="button"
            onClick={() => go(SECTIONS[index - 1].id)}
            aria-label={SECTIONS[index - 1][lang].title}
            title={SECTIONS[index - 1][lang].title}
            className={`flex min-h-11 min-w-11 items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${sectionText(index)}`}
          >
            <svg viewBox="0 0 48 24" className="h-8 w-14" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden>
              <path d="M46 12H4M14 2 4 12l10 10" />
            </svg>
          </button>
        ) : (
          <span />
        )}
        {index < SECTIONS.length - 1 && (
          <button
            type="button"
            onClick={() => go(SECTIONS[index + 1].id)}
            aria-label={SECTIONS[index + 1][lang].title}
            title={SECTIONS[index + 1][lang].title}
            className={`flex min-h-11 min-w-11 items-center justify-end text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${sectionText(index)}`}
          >
            <svg viewBox="0 0 48 24" className="h-8 w-14" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden>
              <path d="M2 12h42M34 2l10 10-10 10" />
            </svg>
          </button>
        )}
      </nav>
    </article>
  );
}

function SectionList({ lang, t, onOpen }: { lang: Lang; t: Strings; onOpen: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-8xl">{t.learnTitle}</h1>
        <p className="max-w-xl text-lg leading-snug text-ink-soft">{t.tagline}</p>
      </header>
      <ol className="grid sm:grid-cols-2">
        {SECTIONS.map((s, i) => (
          <li key={s.id} className="flex">
            <button
              type="button"
              onClick={() => {
                onOpen(s.id);
                window.scrollTo({ top: 0 });
              }}
              className={`flex w-full min-h-52 flex-col justify-between gap-6 p-5 text-left transition hover:brightness-95 focus:outline-none focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-paper focus-visible:outline-4 focus-visible:outline-ink ${sectionColor(i)}`}
            >
              <span className="flex flex-col gap-2">
                <span className="font-display text-5xl leading-none">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-3xl uppercase leading-none">{s[lang].title}</span>
                <span className="text-sm leading-snug opacity-90">{s[lang].summary}</span>
              </span>
              <span aria-hidden className="text-3xl leading-none">⟶</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Schéma. Étapes qui se suivent : numérotées et reliées par des flèches, de gauche à droite sur
// grand écran (→, la ligne suivante repart avec sa flèche), de haut en bas sur téléphone (↓).
// Éléments qui ne se suivent pas (choix, mécanismes combinables) : une grille, sans flèches.
function Schema({ steps, ordered, label }: { steps: Step[]; ordered: boolean; label: string }) {
  if (!ordered) {
    return (
      <figure aria-label={label} className="border-2 border-ink p-4">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {steps.map((step, i) => (
            <li key={i}>
              <StepBox step={step} marker={<span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-ink" />} />
            </li>
          ))}
        </ul>
      </figure>
    );
  }
  return (
    <figure aria-label={label} className="border-2 border-ink p-4">
      <ol className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex flex-col items-center gap-1 sm:flex-row">
            {i > 0 && (
              <span aria-hidden="true" className="text-2xl leading-none sm:-rotate-0">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">⟶</span>
              </span>
            )}
            <div className="w-full sm:w-40">
              <StepBox
                step={step}
                marker={
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-ink font-display text-sm text-paper">{i + 1}</span>
                }
              />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function StepBox({ step, marker }: { step: Step; marker: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-1 border border-ink px-3 py-2">
      <span className="flex items-center gap-2 text-sm font-semibold">
        {marker}
        {step.label}
      </span>
      <span className="text-xs leading-snug text-ink-soft">{step.detail}</span>
    </div>
  );
}

function Figures({ lang, t, figures, updated }: { lang: Lang; t: Strings; figures: Figure[]; updated: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-3xl uppercase leading-none">{t.figuresLabel}</h2>
      <ul className="flex flex-col">
        {figures.map((f, i) => (
          <li key={i} className="border-t-2 border-ink py-4">
            <p className="text-lg leading-relaxed">
              {f.estimate && <span className="mr-2 bg-t-coding px-1.5 py-0.5 text-xs font-semibold">{t.estimateBadge}</span>}
              {f[lang]}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {t.sourceLabel}{" "}
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                {f.source}
              </a>
              , {formatDate(f.date, lang)}
            </p>
          </li>
        ))}
      </ul>
      <p className="border-t-2 border-ink pt-3 text-sm text-ink-soft">{t.updatedOn(formatDate(updated, lang))}</p>
    </section>
  );
}

function Part({ title, children }: { title: string; children: string }) {
  return (
    <div className="border-t-2 border-ink pt-3">
      <h2 className="mb-2 font-display text-3xl uppercase leading-none">{title}</h2>
      <p className="whitespace-pre-line text-lg leading-relaxed">{children}</p>
    </div>
  );
}

// « 2025-06 » → « juin 2025 » / « June 2025 » / « juni 2025 » ; « 2026-12-05 » → « 5 décembre 2026 ».
function formatDate(date: string, lang: Lang) {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return String(y);
  const options: Intl.DateTimeFormatOptions = d ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" };
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : lang === "nl" ? "nl-BE" : "en-GB", { ...options, timeZone: "UTC" }).format(Date.UTC(y, m - 1, d || 1));
}
