import raw from "@/data/questions.json";
import type { Lang } from "@/lib/lang";

export const LEVELS = ["basics", "practitioner", "expert"] as const;
export type Level = (typeof LEVELS)[number];

export type QuestionType = "definition" | "distinction" | "scenario";

// Textes d'une question dans une langue. L'explication affichée après la réponse
// a quatre parties : le principe, un exemple concret, le piège (facultatif, "" si aucun)
// et ce que le joueur peut en retirer dans sa pratique.
export type QuestionText = {
  term: string;
  question: string;
  correct: string;
  distractors: string[];
  principle: string;
  example: string;
  pitfall: string;
  practice: string;
};

export type Question = {
  id: string;
  theme: string;
  level: Level;
  type: QuestionType;
  en: QuestionText;
  fr: QuestionText;
  nl: QuestionText;
};

export type Theme = {
  id: string;
  en: { label: string; description: string };
  fr: { label: string; description: string };
  nl: { label: string; description: string };
};

export const THEMES: Theme[] = raw.themes;
export const QUESTIONS: Question[] = raw.questions as Question[];

export function themeText(id: string, lang: Lang) {
  const theme = THEMES.find((t) => t.id === id);
  return theme ? theme[lang] : { label: id, description: "" };
}
