import raw from "@/data/questions.json";

export const LEVELS = ["basics", "practitioner", "expert"] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_LABELS: Record<Level, string> = {
  basics: "Basics",
  practitioner: "Practitioner",
  expert: "Expert",
};

export const LEVEL_HINTS: Record<Level, string> = {
  basics: "Core vocabulary: what things are and how they differ.",
  practitioner: "Day-to-day decisions when you build with or use AI tools.",
  expert: "Trade-offs, edge cases and failure modes.",
};

export type QuestionType = "definition" | "distinction" | "scenario";

export const TYPE_LABELS: Record<QuestionType, string> = {
  definition: "Definition",
  distinction: "Distinction",
  scenario: "Scenario",
};

export type Theme = { id: string; label: string; description: string };

export type Question = {
  id: string;
  theme: string;
  level: Level;
  type: QuestionType;
  term: string;
  question: string;
  correct: string;
  distractors: string[];
  explanation: string;
};

export const THEMES: Theme[] = raw.themes;
export const QUESTIONS: Question[] = raw.questions as Question[];

export function themeLabel(id: string): string {
  return THEMES.find((t) => t.id === id)?.label ?? id;
}
