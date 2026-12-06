import type { Strings } from "@/lib/i18n";

// Onglet « À propos » : le jeu est gratuit, c'est aussi une petite promo personnelle, et un don à KickCancer est possible.
const DON = "https://www.kickcancer.org";

export default function About({ t }: { t: Strings }) {
  const { about } = t;
  return (
    <div className="flex flex-col gap-10">
      <header className="-mx-4 flex flex-col gap-4 bg-t-coding px-4 py-8 sm:mx-0 sm:px-8 sm:py-10">
        <h1 className="font-display text-6xl uppercase leading-[0.9] sm:text-8xl">{about.title}</h1>
        <p className="font-display text-3xl uppercase leading-none sm:text-4xl">{about.subtitle}</p>
      </header>
      <div className="flex max-w-xl flex-col gap-5 text-lg leading-relaxed">
        {about.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <div className="flex flex-col items-start gap-3">
        <a
          href={DON}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-14 items-center bg-ink px-8 py-3 font-display text-2xl uppercase tracking-wide text-paper transition hover:bg-ink/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {about.donate} ⟶
        </a>
        <p className="text-sm text-ink-soft">{about.donateNote}</p>
      </div>
    </div>
  );
}
