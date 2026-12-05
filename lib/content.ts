import raw from "@/data/questions.json";
import type { Lang } from "@/lib/lang";

export const LEVELS = ["basics", "practitioner", "expert"] as const;
export type Level = (typeof LEVELS)[number];

export type QuestionType = "definition" | "distinction" | "scenario";

// Textes d'une question dans une langue.
export type QuestionText = {
  term: string;
  question: string;
  correct: string;
  distractors: string[];
  explanation: string;
};

export type Question = {
  id: string;
  theme: string;
  level: Level;
  type: QuestionType;
  en: QuestionText;
  fr: QuestionText;
};

export type Theme = {
  id: string;
  en: { label: string; description: string };
  fr: { label: string; description: string };
};

export const THEMES: Theme[] = raw.themes;
export const QUESTIONS: Question[] = raw.questions as Question[];

export function themeText(id: string, lang: Lang) {
  const theme = THEMES.find((t) => t.id === id);
  return theme ? theme[lang] : { label: id, description: "" };
}
