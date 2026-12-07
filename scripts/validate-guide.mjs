// Contrôle de data/guide.json (onglet « Comprendre »), lancé avant chaque build (yarn validate).
// Une erreur bloque le build, donc le déploiement Vercel : la version précédente reste en ligne.
// Chaque section existe en français et en anglais, chaque chiffre a sa source (adresse et date),
// chaque question liée existe dans data/questions.json, et le lexique unique est respecté.
import { readFileSync } from "node:fs";
import { ecartsLexique } from "./lexique.mjs";

const LANGS = ["en", "fr", "nl"];
const TEXTS = ["title", "summary", "principle", "example", "pitfall", "practice"];
const errors = [];
const warnings = [];

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
let guide;
try {
  guide = read("../data/guide.json");
} catch (error) {
  console.error(`✗ data/guide.json illisible : ${error.message}`);
  process.exit(1);
}
const questionIds = new Set(read("../data/questions.json").questions.map((q) => q.id));
const isText = (value) => typeof value === "string" && value.trim().length > 0;

function checkText(where, lang, text) {
  for (const ecart of ecartsLexique(text, lang, where.split(" ")[0])) errors.push(`${where} (${lang}) : lexique, ${ecart}.`);
  if (lang === "fr" && / [:;?!%»]|« /.test(text)) {
    warnings.push(`${where} (fr) : espace ordinaire avant une ponctuation : « ${text.slice(0, 50)}… »`);
  }
}

if (!Array.isArray(guide.sections) || guide.sections.length === 0) errors.push("« sections » doit être une liste non vide.");

const ids = new Set();
for (const [i, s] of (guide.sections ?? []).entries()) {
  const where = isText(s.id) ? s.id : `section n° ${i + 1}`;
  if (!isText(s.id) || !/^[a-z]+(-[a-z]+)*$/.test(s.id)) errors.push(`${where} : identifiant en minuscules attendu (ex. « naissance-llm »).`);
  if (ids.has(s.id)) errors.push(`${where} : identifiant en double.`);
  ids.add(s.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.updated ?? "")) errors.push(`${where} : « updated » attendu au format AAAA-MM-JJ.`);

  if (!Array.isArray(s.questions) || s.questions.length < 3) errors.push(`${where} : au moins 3 questions liées (« questions »).`);
  for (const id of s.questions ?? []) if (!questionIds.has(id)) errors.push(`${where} : question liée inconnue « ${id} ».`);

  for (const lang of LANGS) {
    const t = s[lang];
    if (!t || typeof t !== "object") {
      errors.push(`${where} : textes manquants en ${lang}.`);
      continue;
    }
    for (const field of TEXTS) {
      const facultatif = ["pitfall", "practice", "example"].includes(field);
      if (facultatif ? typeof t[field] !== "string" : !isText(t[field])) {
        errors.push(`${where} (${lang}) : champ « ${field} » manquant${facultatif ? ` (mettre "" s'il n'y a pas de ${{ pitfall: "piège", practice: "pratique", example: "exemple" }[field]})` : " ou vide"}.`);
      } else checkText(`${where} ${field}`, lang, t[field]);
    }
    const steps = s.schema?.[lang];
    if (!Array.isArray(steps) || steps.length < 2 || steps.length > 8 || !steps.every((x) => isText(x?.label) && isText(x?.detail))) {
      errors.push(`${where} (${lang}) : « schema » doit contenir de 2 à 8 étapes, chacune avec « label » et « detail ».`);
    } else steps.forEach((step) => checkText(`${where} schema`, lang, `${step.label} ${step.detail}`));
  }
  if (s.ordered !== undefined && typeof s.ordered !== "boolean") errors.push(`${where} : « ordered » doit valoir true ou false.`);
  if (s.schema?.en?.length !== s.schema?.fr?.length) errors.push(`${where} : le schéma n'a pas le même nombre d'étapes en anglais, en français et en néerlandais.`);

  if (!Array.isArray(s.figures) || s.figures.length < 1) errors.push(`${where} : au moins 1 chiffre (« figures »).`);
  for (const [k, f] of (s.figures ?? []).entries()) {
    const at = `${where} chiffre ${k + 1}`;
    for (const lang of LANGS) {
      if (!isText(f[lang])) errors.push(`${at} : texte manquant en ${lang}.`);
      else checkText(at, lang, f[lang]);
    }
    if (!isText(f.source)) errors.push(`${at} : « source » manquante (nom de l'éditeur ou du média).`);
    if (!/^https:\/\/\S+$/.test(f.url ?? "")) errors.push(`${at} : « url » de la source manquante ou non sécurisée.`);
    if (!/^\d{4}(-\d{2}){0,2}$/.test(f.date ?? "")) errors.push(`${at} : « date » de la source attendue au format AAAA, AAAA-MM ou AAAA-MM-JJ.`);
    if (typeof f.estimate !== "boolean") errors.push(`${at} : « estimate » doit valoir true (estimation) ou false (chiffre publié).`);
  }
}

for (const warning of warnings) console.warn(`! ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`✗ ${error}`);
  console.error(`\n${errors.length} erreur(s) dans data/guide.json : build arrêté.`);
  process.exit(1);
}
const figures = guide.sections.reduce((n, s) => n + s.figures.length, 0);
console.log(`✓ ${guide.sections.length} sections valides dans « Comprendre », ${figures} chiffres sourcés, en anglais, en français et en néerlandais.`);
