import data from "@/data/guide.json";
import type { Lang } from "@/lib/lang";

// Onglet « Comprendre » : sections didactiques, source unique data/guide.json (contrôlée au build
// par scripts/validate-guide.mjs). Chaque section renvoie à des questions du quiz (« Teste-toi »).

export type GuideText = {
  title: string;
  summary: string;
  principle: string;
  example: string;
  pitfall: string;
  practice: string;
};

export type Figure = {
  en: string;
  fr: string;
  nl: string;
  source: string;
  url: string;
  date: string; // AAAA, AAAA-MM ou AAAA-MM-JJ
  estimate: boolean;
};

// Une étape du schéma : un mot-titre et un court détail (« Le web » / « pages, livres, code »).
export type Step = { label: string; detail: string };

export type Section = {
  id: string;
  updated: string; // AAAA-MM-JJ
  questions: string[];
  // false : éléments qui ne se suivent pas (choix, mécanismes combinables) : schéma sans numéros.
  ordered?: boolean;
  schema: Record<Lang, Step[]>;
  figures: Figure[];
  en: GuideText;
  fr: GuideText;
  nl: GuideText;
};

export const SECTIONS = data.sections as Section[];
