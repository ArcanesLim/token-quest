// Langue de l'interface, gardée dans le navigateur (localStorage).
// Première visite : français ou néerlandais si le navigateur l'est, anglais sinon.
// Exposée comme un « store » externe pour useSyncExternalStore.

export type Lang = "en" | "fr" | "nl";
export const LANGS: Lang[] = ["fr", "en", "nl"];

const KEY = "token-quest:lang";
let cache: Lang | null = null;
const listeners = new Set<() => void>();

function detect(): Lang {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "fr" || saved === "nl") return saved;
  } catch {
    // Stockage indisponible : on se rabat sur la langue du navigateur.
  }
  const nav = window.navigator.language?.toLowerCase() ?? "";
  return nav.startsWith("fr") ? "fr" : nav.startsWith("nl") ? "nl" : "en";
}

export function getLang(): Lang {
  if (cache === null) cache = detect();
  return cache;
}

export function getServerLang(): Lang {
  return "en";
}

export function subscribeLang(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLang(lang: Lang) {
  cache = lang;
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    // Stockage indisponible : le choix vaut pour la session en cours.
  }
  listeners.forEach((listener) => listener());
}
