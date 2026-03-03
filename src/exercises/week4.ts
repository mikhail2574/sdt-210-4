/**
 * Week 4 Exercises — answers in TypeScript form (compiles under strict mode).
 */

/* Exercise 1: State Structure Design */

export type QuestionId = string;
export type AnswerId = string;

export interface Question {
  id: QuestionId;
  prompt: string;
  choices: Array<{
    id: AnswerId;
    label: string;
  }>;
  correctChoiceId: AnswerId;
  /** Optional: category/difficulty are common quiz fields. */
  category?: "basics" | "react" | "typescript" | "other";
  difficulty?: "easy" | "medium" | "hard";
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  /** Selected answer per question (by question id). */
  selectedByQuestionId: Record<QuestionId, AnswerId | null>;
  /** Derived in UI, but keeping it here makes grading explicit. */
  score: number;
  /** Time spent per question (seconds). */
  timeSpentSecondsByQuestionId: Record<QuestionId, number>;
  status: "not_started" | "in_progress" | "finished";
}

/* Exercise 2: Custom Hook Design (signatures only) */

export function useTimer(): {
  time: number;
  isRunning: boolean;
  start: () => void;
  stop: () => void;
  reset: () => void;
} {
  throw new Error("Design only — not implemented in this exercise file.");
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): {
  value: T;
  setValue: (next: T | ((prev: T) => T)) => void;
  remove: () => void;
} {
  throw new Error("Design only — not implemented in this exercise file.");
}

export function useUndo<T>(
  initialValue: T
): {
  value: T;
  set: (next: T | ((prev: T) => T)) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
} {
  throw new Error("Design only — not implemented in this exercise file.");
}

/* Exercise 3: Effect Dependencies (answers as typed constants) */

export const effectDeps = {
  A: ["count"] as const,
  B: ["onClose"] as const,
  C: ["userId", "fetchUser"] as const,
  D: ["increment"] as const,
};

/* Exercise 4: Refactoring to Hooks (mapping as typed data) */

export const refactorHooks = [
  { behavior: "Fetch on userId change", hooks: ["useEffect([userId])"] },
  { behavior: "Loading state", hooks: ["useState<boolean>()"] },
  { behavior: "Error state", hooks: ["useState<Error | null>()"] },
  { behavior: "Refresh button re-fetches", hooks: ["useCallback()", "useEffect(depends on refreshToken)"] },
  { behavior: "Refresh click counter", hooks: ["useState<number>()"] },
  { behavior: "Focus input on mount", hooks: ["useRef<HTMLInputElement>()", "useEffect([])"] },
] as const;
