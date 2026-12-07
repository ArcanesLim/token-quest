"use client";

import { LANGS, setLang, type Lang } from "@/lib/lang";

// Sélecteur FR | EN | NL, visible sur tous les écrans. Le choix est mémorisé dans le navigateur.
const NAMES = { fr: "Français", en: "English", nl: "Nederlands" } as const;

export default function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex border-2 border-ink text-xs">
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            lang={code}
            aria-label={NAMES[code]}
            title={NAMES[code]}
            onClick={() => setLang(code)}
            className={`min-h-11 px-3 py-1 font-semibold uppercase tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink ${
              active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/10"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
