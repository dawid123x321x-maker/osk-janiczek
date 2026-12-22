import type { LearnLink } from "@/lib/learn/links";

export type Choice = "T" | "N" | "A" | "B" | "C";

/** Question as sent to the browser during an exam: no correct answer. */
export type ExamQuestion = {
  id: number;
  text: string;
  answers: { A: string; B: string; C: string } | null;
  type: "yes_no" | "abc";
  scope: "basic" | "specialist";
  points: number;
  media: { kind: "video" | "image"; url: string; poster: string | null } | null;
};

export type ReviewQuestion = ExamQuestion & { correct: Choice; given: Choice | null };

/** What the student can learn from after the exam. `text` is null until the instructor approves it. */
export type QuestionHelp = { text: string | null; source: string | null; links: LearnLink[] };

export const EXAM = {
  basicCount: 20,
  specialistCount: 12,
  totalSeconds: 25 * 60,
  basicReadSeconds: 20,
  basicAnswerSeconds: 15,
  specialistSeconds: 50,
  maxPoints: 74,
  passPoints: 68,
} as const;

/** True when the 25 minutes of an attempt started at `startedAt` (ms) have passed. */
export function examExpired(startedAt: number, at: number = Date.now()) {
  return at > startedAt + EXAM.totalSeconds * 1000;
}
