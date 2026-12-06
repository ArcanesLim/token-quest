// Lexique unique (data/lexique.json), partagé par les contrôles du quiz et de l'onglet « Comprendre ».
// On retire ce qui est entre parenthèses (l'explication de première mention) et les exceptions admises,
// puis on signale tout synonyme interdit.
import { readFileSync } from "node:fs";

const lexique = JSON.parse(readFileSync(new URL("../data/lexique.json", import.meta.url), "utf8"));
const LANGS = Object.keys(lexique.interdits);

const interdits = Object.fromEntries(
  LANGS.map((lang) => [lang, lexique.interdits[lang].map((x) => ({ re: new RegExp(x.motif, "i"), utiliser: x.utiliser }))]),
);
const exceptions = Object.fromEntries(LANGS.map((lang) => [lang, new RegExp(lexique.exceptions[lang].join("|"), "gi")]));

export function ecartsLexique(texte, lang, section) {
  const tolerees = lexique.tolerances?.[section]?.[lang] ?? [];
  const t = String(texte).replace(/\([^)]*\)/g, " ").replace(exceptions[lang], " ");
  return interdits[lang].filter((f) => !tolerees.includes(f.re.source) && f.re.test(t)).map((f) => `« ${t.match(f.re)[0]} » → ${f.utiliser}`);
}
