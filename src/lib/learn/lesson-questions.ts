import "server-only";
import data from "@/content/lesson-questions.json";
import { toExam } from "@/lib/exam/questions";
import type { Choice, ExamQuestion } from "@/lib/exam/types";

type Stored = {
  id: number;
  text: string;
  a: string | null;
  b: string | null;
  c: string | null;
  correct: Choice;
  type: "yes_no" | "abc";
  scope: "basic" | "specialist";
  points: number;
  media: string | null;
  mediaKind: "video" | "image" | null;
};

const BY_ID = new Map((data as Stored[]).map((q) => [q.id, q]));

function exam(q: Stored): ExamQuestion {
  return toExam({
    id: q.id,
    text: q.text,
    answer_a: q.a,
    answer_b: q.b,
    answer_c: q.c,
    type: q.type,
    scope: q.scope,
    points: q.points,
    media: q.media,
    media_kind: q.mediaKind,
  });
}

/** Worked example: the question with its media link and the correct answer (it is explained right below). */
export function lessonExample(id: number) {
  const q = BY_ID.get(id);
  if (!q) return null;
  return { ...exam(q), correct: q.correct };
}

/** Mini-test questions without correct answers; answers are checked on the server by answerPractice. */
export function lessonQuiz(ids: number[]): ExamQuestion[] {
  return ids
    .map((id) => BY_ID.get(id))
    .filter((q): q is Stored => Boolean(q))
    .map(exam);
}
