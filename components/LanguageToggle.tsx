"use client";

import { LANGS, setLang, type Lang } from "@/lib/lang";

// Sélecteur FR | EN, visible sur tous les écrans. Le choix est mémorisé dans le navigateur.
export default function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full border border-slate-700 p-0.5 text-xs">
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            lang={code}
            aria-label={code === "fr" ? "Français" : "English"}
            title={code === "fr" ? "Français" : "English"}
            onClick={() => setLang(code)}
            className={`rounded-full px-2.5 py-1 font-semibold uppercase tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              active ? "bg-indigo-500 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
