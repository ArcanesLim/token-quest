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

// Texte de la couleur du thème, sur fond blanc (flèches de navigation entre fiches).
const THEME_TEXT: Record<string, string> = {
  all: "text-t-all",
  llm: "text-t-llm",
  prompting: "text-t-prompting",
  agents: "text-t-agents",
  coding: "text-t-coding",
  web: "text-t-web",
  security: "text-t-security",
};

export function themeText(id: string): string {
  return THEME_TEXT[id] ?? THEME_TEXT.all;
}
