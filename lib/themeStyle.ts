// Une couleur par thème, la même partout (accueil, partie, résultats). Texte noir, sauf sur le noir du mélange.
// Les classes sont écrites en entier pour que Tailwind les détecte.
export const THEME_STYLE: Record<string, string> = {
  all: "bg-t-all text-paper",
  llm: "bg-t-llm text-ink",
  prompting: "bg-t-prompting text-ink",
  agents: "bg-t-agents text-ink",
  coding: "bg-t-coding text-ink",
  web: "bg-t-web text-ink",
  security: "bg-t-security text-ink",
};

export function themeStyle(id: string): string {
  return THEME_STYLE[id] ?? THEME_STYLE.all;
}

// Soulignement de la couleur du thème, texte noir (liens de navigation entre fiches).
const THEME_DECORATION: Record<string, string> = {
  all: "decoration-t-all",
  llm: "decoration-t-llm",
  prompting: "decoration-t-prompting",
  agents: "decoration-t-agents",
  coding: "decoration-t-coding",
  web: "decoration-t-web",
  security: "decoration-t-security",
};

export function themeDecoration(id: string): string {
  return THEME_DECORATION[id] ?? THEME_DECORATION.all;
}
