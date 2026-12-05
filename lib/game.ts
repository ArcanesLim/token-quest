import { QUESTIONS, type Level } from "@/lib/content";
import type { Card } from "@/lib/deck";

export const GAME_LENGTH = 10;

export type Selection = { theme: string; level: Level | "all" }; // theme "all" = Mixed
export type Mode = "normal" | "review" | "guide"; // guide = « Teste-toi » d'une section de « Comprendre »
export type AnswerLog = { card: Card; chosen: number; ok: boolean };

export function selectionKey(selection: Selection): string {
  return `${selection.theme}|${selection.level}`;
}

export function poolFor(selection: Selection) {
  return QUESTIONS.filter(
    (q) =>
      (selection.theme === "all" || q.theme === selection.theme) &&
      (selection.level === "all" || q.level === selection.level),
  );
}
