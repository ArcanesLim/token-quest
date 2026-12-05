// Langue de l'interface, gardée dans le navigateur (localStorage).
// Première visite : français si le navigateur est en français, anglais sinon.
// Exposée comme un « store » externe pour useSyncExternalStore.

export type Lang = "en" | "fr";
export const LANGS: Lang[] = ["fr", "en"];

const KEY = "token-quest:lang";
let cache: Lang | null = null;
const listeners = new Set<() => void>();

function detect(): Lang {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    // Stockage indisponible : on se rabat sur la langue du navigateur.
  }
  return window.navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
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
