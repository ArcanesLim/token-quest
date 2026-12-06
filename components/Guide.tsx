"use client";

import type React from "react";

import { SECTIONS, type Figure, type Section, type Step } from "@/lib/guide";
import type { Strings } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";

// Onglet « Comprendre » : la liste des sections, puis une section ouverte avec son schéma,
// le principe, un exemple, le piège, les chiffres sourcés, « Dans ta pratique » et « Teste-toi ».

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
    <article className="flex flex-col gap-6">
      <button
        type="button"
        onClick={() => go(null)}
        className="self-start text-sm text-slate-400 transition hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        ← {t.allSections}
      </button>
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
          {t.sectionOf(index + 1, SECTIONS.length)}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{text.title}</h1>
        <p className="text-slate-400">{text.summary}</p>
      </header>

      <Schema steps={section.schema[lang]} ordered={section.ordered !== false} label={t.schemaLabel} />

      <div className="flex flex-col gap-4">
        <Part title={t.principleLabel}>{text.principle}</Part>
        {text.example.trim() !== "" && <Part title={t.exampleLabel}>{text.example}</Part>}
        {text.pitfall.trim() !== "" && <Part title={t.pitfallLabel}>{text.pitfall}</Part>}
      </div>

      <Figures lang={lang} t={t} figures={section.figures} updated={section.updated} />

      {text.practice.trim() !== "" && (
        <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-4 py-3">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">{t.practiceLabel}</h2>
          <p className="whitespace-pre-line leading-relaxed text-slate-100">{text.practice}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => onTest(section)}
        className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      >
        {t.testYourself(section.questions.length)}
      </button>

      <nav className="flex justify-between gap-3 text-sm">
        {index > 0 ? (
          <button type="button" onClick={() => go(SECTIONS[index - 1].id)} className="text-left text-slate-400 hover:text-slate-200">
            ← {SECTIONS[index - 1][lang].title}
          </button>
        ) : (
          <span />
        )}
        {index < SECTIONS.length - 1 && (
          <button type="button" onClick={() => go(SECTIONS[index + 1].id)} className="text-right text-slate-400 hover:text-slate-200">
            {SECTIONS[index + 1][lang].title} →
          </button>
        )}
      </nav>
    </article>
  );
}

function SectionList({ lang, t, onOpen }: { lang: Lang; t: Strings; onOpen: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.learnTitle}</h1>
        <p className="max-w-xl text-slate-400">{t.learnIntro}</p>
      </header>
      <ol className="flex flex-col gap-3">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => {
                onOpen(s.id);
                window.scrollTo({ top: 0 });
              }}
              className="flex w-full gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-left transition hover:border-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-200">
                {i + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-semibold text-slate-100">{s[lang].title}</span>
                <span className="text-sm text-slate-400">{s[lang].summary}</span>
              </span>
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
      <figure aria-label={label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((step, i) => (
            <li key={i}>
              <StepBox step={step} marker={<span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-indigo-400" />} />
            </li>
          ))}
        </ul>
      </figure>
    );
  }
  return (
    <figure aria-label={label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <ol className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex flex-col items-center gap-1 sm:flex-row">
            {i > 0 && (
              <span aria-hidden="true" className="text-lg leading-none text-indigo-300 sm:-rotate-90">
                ↓
              </span>
            )}
            <div className="w-full sm:w-40">
              <StepBox
                step={step}
                marker={
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs text-white">{i + 1}</span>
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
    <div className="flex h-full flex-col gap-1 rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-3 py-2">
      <span className="flex items-center gap-2 text-sm font-semibold text-slate-100">
        {marker}
        {step.label}
      </span>
      <span className="text-xs leading-snug text-slate-400">{step.detail}</span>
    </div>
  );
}

function Figures({ lang, t, figures, updated }: { lang: Lang; t: Strings; figures: Figure[]; updated: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t.figuresLabel}</h2>
      <ul className="flex flex-col gap-3">
        {figures.map((f, i) => (
          <li key={i} className="rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-3">
            <p className="leading-relaxed text-slate-200">
              {f.estimate && (
                <span className="mr-2 rounded bg-amber-500/15 px-1.5 py-0.5 text-xs font-semibold text-amber-200">{t.estimateBadge}</span>
              )}
              {f[lang]}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {t.sourceLabel}{" "}
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 underline hover:text-slate-200">
                {f.source}
              </a>
              , {formatDate(f.date, lang)}
            </p>
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-500">{t.updatedOn(formatDate(updated, lang))}</p>
    </section>
  );
}

function Part({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</h2>
      <p className="whitespace-pre-line leading-relaxed text-slate-300">{children}</p>
    </div>
  );
}

// « 2025-06 » → « juin 2025 » / « June 2025 » ; « 2026-12-05 » → « 5 décembre 2026 ».
function formatDate(date: string, lang: Lang) {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return String(y);
  const options: Intl.DateTimeFormatOptions = d ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" };
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { ...options, timeZone: "UTC" }).format(Date.UTC(y, m - 1, d || 1));
}
