// Bouton rond rouge, présent sur chaque écran : un clic ouvre un e-mail pour signaler ce qui cloche.
// « BULLSHIT » suit l'arc du haut, « BUTTON » celui du bas. L'arc du bas est plus large (76 contre 50) :
// son espacement de lettres est multiplié par 1,3 environ pour que l'écart paraisse le même.
import type { Lang } from "@/lib/lang";

const ADRESSE = "roos.cedric@gmail.com";
// Écart ajouté entre les lettres de « BUTTON », dont l'arc est plus large que celui de « BULLSHIT ».
const ECART_BUTTON = 9;

export default function BullshitButton({ context, lang }: { context: string; lang: Lang }) {
  const subject = "Bullshit Button · Token Quest";
  const body =
    lang === "fr"
      ? `Écran : ${context}\n\nCe qui cloche :\n`
      : lang === "nl"
        ? `Scherm: ${context}\n\nWat er schort:\n`
        : `Screen: ${context}\n\nWhat's wrong:\n`;
  const aide =
    lang === "fr"
      ? "Pas clair, erroné, aidez à améliorer le tutto. 🙂"
      : lang === "nl"
        ? "Onduidelijk, fout? Help de boel verbeteren. 🙂"
        : "Unclear, wrong, help improve the tutto. 🙂";
  const href = `mailto:${ADRESSE}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return (
    <div className="mt-16 flex justify-center">
      <span className="group relative inline-block">
      <span
        id="bullshit-aide"
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-64 max-w-[calc(100vw-2rem)] -translate-x-1/2 border-2 border-ink bg-paper px-3 py-2 text-center text-sm leading-snug text-ink group-focus-within:block group-hover:block"
      >
        {aide}
      </span>
      <a
        aria-describedby="bullshit-aide"
        href={href}
        aria-label={lang === "fr" ? "Bullshit Button : envoyer un e-mail pour signaler un problème" : lang === "nl" ? "Bullshit Button: stuur een e-mail om een probleem te melden" : "Bullshit Button: send an email to report a problem"}
        className="group inline-block rounded-full transition hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-ink focus-visible:ring-offset-4 active:scale-95"
      >
        <svg viewBox="0 0 200 200" className="h-44 w-44 sm:h-52 sm:w-52" aria-hidden>
          <defs>
            <path id="bb-haut" d="M 50 100 A 50 50 0 0 1 150 100" />
            <path id="bb-bas" d="M 24 100 A 76 76 0 0 0 176 100" />
          </defs>
          <circle cx="100" cy="100" r="96" fill="#d62012" stroke="#0b0b0b" strokeWidth="5" />
          <circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="2 6" />
          <text fill="#ffffff" fontSize="36" letterSpacing="2" style={{ fontFamily: "var(--font-archivo-narrow), Impact, sans-serif" }}>
            <textPath href="#bb-haut" startOffset="50%" textAnchor="middle">
              BULLSHIT
            </textPath>
          </text>
          <text fill="#ffffff" fontSize="36" letterSpacing="2" style={{ fontFamily: "var(--font-archivo-narrow), Impact, sans-serif" }}>
            <textPath href="#bb-bas" startOffset="50%" textAnchor="middle">
              {["B", "U", "T", "T", "O", "N"].map((lettre, i) => (
                <tspan key={i} dx={i === 0 ? 0 : ECART_BUTTON}>
                  {lettre}
                </tspan>
              ))}
            </textPath>
          </text>
        </svg>
      </a>
      </span>
    </div>
  );
}
