// Contrôle de data/questions.json, lancé avant chaque build (yarn validate).
// Une erreur bloque le build, donc le déploiement Vercel : la version précédente reste en ligne.
// Chaque thème et chaque question doivent exister en anglais (en) et en français (fr),
// et respecter le lexique unique (scripts/lexique.mjs, data/lexique.json).
import { readFileSync } from "node:fs";
import { ecartsLexique } from "./lexique.mjs";

const FILE = new URL("../data/questions.json", import.meta.url);
const LANGS = ["en", "fr", "nl"];
const LEVELS = ["basics", "practitioner", "expert"];
const TYPES = ["definition", "distinction", "scenario"];
const errors = [];
const warnings = [];

let data;
try {
  data = JSON.parse(readFileSync(FILE, "utf8"));
} catch (error) {
  console.error(`✗ data/questions.json illisible : ${error.message}`);
  process.exit(1);
}

const isText = (value) => typeof value === "string" && value.trim().length > 0;

if (!Array.isArray(data.themes) || data.themes.length === 0) errors.push("« themes » doit être une liste non vide.");
if (!Array.isArray(data.questions) || data.questions.length === 0) errors.push("« questions » doit être une liste non vide.");

const themeIds = new Set();
for (const theme of data.themes ?? []) {
  if (!isText(theme.id)) {
    errors.push(`Thème sans identifiant : ${JSON.stringify(theme)}`);
    continue;
  }
  if (themeIds.has(theme.id)) errors.push(`Thème en double : ${theme.id}`);
  themeIds.add(theme.id);
  for (const lang of LANGS) {
    if (!isText(theme[lang]?.label) || !isText(theme[lang]?.description)) {
      errors.push(`Thème ${theme.id} : « label » ou « description » manquant en ${lang}.`);
      continue;
    }
    for (const ecart of [...ecartsLexique(theme[lang].label, lang), ...ecartsLexique(theme[lang].description, lang)]) {
      errors.push(`Thème ${theme.id} (${lang}) : lexique, ${ecart}.`);
    }
  }
}

const ids = new Set();
for (const [i, q] of (data.questions ?? []).entries()) {
  const where = isText(q.id) ? q.id : `question n° ${i + 1}`;
  if (!isText(q.id) || !/^[a-z]+-\d{3}$/.test(q.id)) errors.push(`${where} : identifiant attendu au format theme-001.`);
  if (ids.has(q.id)) errors.push(`${where} : identifiant en double.`);
  ids.add(q.id);
  if (!themeIds.has(q.theme)) errors.push(`${where} : thème inconnu « ${q.theme} ».`);
  if (!LEVELS.includes(q.level)) errors.push(`${where} : niveau inconnu « ${q.level} » (${LEVELS.join(", ")}).`);
  if (!TYPES.includes(q.type)) errors.push(`${where} : type inconnu « ${q.type} » (${TYPES.join(", ")}).`);

  for (const lang of LANGS) {
    const t = q[lang];
    if (!t || typeof t !== "object") {
      errors.push(`${where} : textes manquants en ${lang}.`);
      continue;
    }
    for (const field of ["term", "question", "correct", "principle", "example", "practice"]) {
      if (!isText(t[field])) errors.push(`${where} (${lang}) : champ « ${field} » manquant ou vide.`);
    }
    if (typeof t.pitfall !== "string") errors.push(`${where} (${lang}) : champ « pitfall » manquant (mettre "" s'il n'y a pas de piège).`);
    if (!Array.isArray(t.distractors) || t.distractors.length !== 3 || !t.distractors.every(isText)) {
      errors.push(`${where} (${lang}) : « distractors » doit contenir exactement 3 mauvaises réponses.`);
      continue;
    }
    if (!isText(t.correct)) continue;
    for (const field of ["term", "question", "correct", "distractors", "principle", "example", "pitfall", "practice"]) {
      for (const texte of [t[field]].flat()) {
        for (const ecart of ecartsLexique(texte, lang)) errors.push(`${where} (${lang}) ${field} : lexique, ${ecart}.`);
      }
    }
    const choices = [t.correct, ...t.distractors].map((c) => c.trim().toLowerCase());
    if (new Set(choices).size !== choices.length) errors.push(`${where} (${lang}) : deux réponses identiques.`);

    // Avertissement (non bloquant) : typographie française, espace insécable avant « : ; ? ! % » et dans « ».
    if (lang === "fr") {
      for (const text of [t.question, t.correct, ...t.distractors, t.principle, t.example, t.pitfall, t.practice, t.term]) {
        if (typeof text === "string" && / [:;?!%»]|« /.test(text)) {
          warnings.push(`${where} (fr) : espace ordinaire avant une ponctuation (mettre une espace insécable) : « ${text.slice(0, 50)}… »`);
          break;
        }
      }
    }

    // Avertissement (non bloquant) : une bonne réponse nettement plus longue que les autres se devine.
    const avg = t.distractors.reduce((sum, d) => sum + d.length, 0) / 3;
    if (t.correct.length > avg * 1.5) {
      warnings.push(`${where} (${lang}) : bonne réponse ${Math.round((t.correct.length / avg) * 10) / 10}× plus longue que les mauvaises (se devine).`);
    }
  }
}

// Biais de longueur sur toute la banque, langue par langue : si la bonne réponse est trop souvent
// la plus longue, un joueur qui choisit toujours la réponse la plus longue marque sans rien savoir.
// Au hasard, la bonne réponse serait la plus longue dans environ 25 % des questions.
for (const lang of LANGS) {
  const complete = (data.questions ?? [])
    .map((q) => q[lang])
    .filter((t) => t && isText(t.correct) && Array.isArray(t.distractors) && t.distractors.every(isText));
  if (complete.length === 0) continue;
  const longest = complete.filter((t) => t.correct.length > Math.max(...t.distractors.map((d) => d.length))).length;
  const share = Math.round((longest / complete.length) * 100);
  if (share > 40) {
    errors.push(`biais de longueur (${lang}) : la bonne réponse est la plus longue dans ${share} % des questions (maximum 40 %). Allonger des mauvaises réponses ou raccourcir des bonnes.`);
  }
}

for (const warning of warnings) console.warn(`! ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`✗ ${error}`);
  console.error(`\n${errors.length} erreur(s) dans data/questions.json : build arrêté.`);
  process.exit(1);
}

const count = (key, value) => data.questions.filter((q) => q[key] === value).length;
console.log(`✓ ${data.questions.length} questions valides, en anglais, en français et en néerlandais.`);
console.log(`  Thèmes : ${[...themeIds].map((t) => `${t} ${count("theme", t)}`).join(" · ")}`);
console.log(`  Niveaux : ${LEVELS.map((l) => `${l} ${count("level", l)}`).join(" · ")}`);
