import type { QuestionText } from "@/lib/content";
import type { Strings } from "@/lib/i18n";

// Explication didactique en parties titrées : le principe, un exemple concret,
// le piège (s'il y en a un) et, mis en évidence, ce qu'on peut en retirer dans sa pratique.
// `whitespace-pre-line` respecte les retours à la ligne des exemples (petites listes).

export function PracticeBox({ t, text }: { t: Strings; text: QuestionText }) {
  return (
    <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/10 px-4 py-3">
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">{t.practiceLabel}</h3>
      <p className="whitespace-pre-line leading-relaxed text-slate-100">{text.practice}</p>
    </div>
  );
}

function Part({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</h3>
      <p className="whitespace-pre-line leading-relaxed text-slate-300">{children}</p>
    </div>
  );
}

export default function Explanation({ t, text, withPractice = true }: { t: Strings; text: QuestionText; withPractice?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <Part title={t.principleLabel}>{text.principle}</Part>
      <Part title={t.exampleLabel}>{text.example}</Part>
      {text.pitfall.trim() !== "" && <Part title={t.pitfallLabel}>{text.pitfall}</Part>}
      {withPractice && <PracticeBox t={t} text={text} />}
    </div>
  );
}
