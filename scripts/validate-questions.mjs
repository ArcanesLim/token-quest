// Contrôle de data/questions.json, lancé avant chaque build (yarn validate).
// Une erreur bloque le build, donc le déploiement Vercel : la version précédente reste en ligne.
import { readFileSync } from "node:fs";

const FILE = new URL("../data/questions.json", import.meta.url);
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
  if (!isText(theme.id) || !isText(theme.label) || !isText(theme.description)) {
    errors.push(`Thème incomplet : ${JSON.stringify(theme)}`);
  } else if (themeIds.has(theme.id)) {
    errors.push(`Thème en double : ${theme.id}`);
  } else {
    themeIds.add(theme.id);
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
  for (const field of ["term", "question", "correct", "explanation"]) {
    if (!isText(q[field])) errors.push(`${where} : champ « ${field} » manquant ou vide.`);
  }
  if (!Array.isArray(q.distractors) || q.distractors.length !== 3 || !q.distractors.every(isText)) {
    errors.push(`${where} : « distractors » doit contenir exactement 3 mauvaises réponses.`);
    continue;
  }
  const choices = [q.correct, ...q.distractors].map((c) => String(c).trim().toLowerCase());
  if (new Set(choices).size !== choices.length) errors.push(`${where} : deux réponses identiques.`);

  // Avertissement (non bloquant) : une bonne réponse nettement plus longue que les autres se devine.
  const avg = q.distractors.reduce((sum, d) => sum + d.length, 0) / 3;
  if (q.correct.length > avg * 1.5) {
    warnings.push(`${where} : bonne réponse ${Math.round(q.correct.length / avg * 10) / 10}× plus longue que les mauvaises (se devine).`);
  }
}

// Biais de longueur sur toute la banque : si la bonne réponse est trop souvent la plus longue,
// un joueur qui choisit toujours la réponse la plus longue marque des points sans rien savoir.
// Au hasard, la bonne réponse serait la plus longue dans environ 25 % des questions.
const complete = (data.questions ?? []).filter((q) => isText(q.correct) && Array.isArray(q.distractors) && q.distractors.every(isText));
if (complete.length > 0) {
  const longest = complete.filter((q) => q.correct.length > Math.max(...q.distractors.map((d) => d.length))).length;
  const share = Math.round((longest / complete.length) * 100);
  if (share > 40) {
    errors.push(`biais de longueur : la bonne réponse est la plus longue dans ${share} % des questions (maximum 40 %). Allonger des mauvaises réponses ou raccourcir des bonnes.`);
  }
}

for (const warning of warnings) console.warn(`! ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`✗ ${error}`);
  console.error(`\n${errors.length} erreur(s) dans data/questions.json : build arrêté.`);
  process.exit(1);
}

const count = (key, value) => data.questions.filter((q) => q[key] === value).length;
console.log(`✓ ${data.questions.length} questions valides.`);
console.log(`  Thèmes : ${[...themeIds].map((t) => `${t} ${count("theme", t)}`).join(" · ")}`);
console.log(`  Niveaux : ${LEVELS.map((l) => `${l} ${count("level", l)}`).join(" · ")}`);
