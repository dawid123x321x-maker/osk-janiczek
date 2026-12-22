import "server-only";
import data from "@/content/lesson-questions.json";
import { toExam } from "@/lib/exam/questions";
import type { Choice, ExamQuestion } from "@/lib/exam/types";
import type { Lesson } from "@/lib/learn/lesson-types";
import { LESSONS, PRACTICAL_LESSONS } from "@/lib/learn/lessons";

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

const stored = data as { pools: Record<string, number[]>; questions: Stored[] };
const BY_ID = new Map(stored.questions.map((q) => [q.id, q]));

/** Number of bank questions a lesson test draws from. */
export function lessonPoolSize(slug: string) {
  return stored.pools[slug]?.length ?? 0;
}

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

/**
 * Mini-test: `count` random questions from the lesson's pool, so every attempt is different.
 * Without correct answers; answers are checked on the server by answerPractice.
 */
export function lessonQuiz(slug: string, count = 10): ExamQuestion[] {
  const pool = [...(stored.pools[slug] ?? [])];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool
    .slice(0, count)
    .map((id) => BY_ID.get(id))
    .filter((q): q is Stored => Boolean(q))
    .map(exam);
}

/** The lesson that teaches each question's topic. With several, the most specific theory lesson wins. */
const LESSON_BY_QUESTION = new Map<number, Lesson>();
for (const lesson of LESSONS.filter((l) => !PRACTICAL_LESSONS.includes(l)).sort(
  (a, b) => lessonPoolSize(a.slug) - lessonPoolSize(b.slug),
)) {
  for (const id of [...(stored.pools[lesson.slug] ?? []), ...lesson.examples.map((e) => e.question)]) {
    if (!LESSON_BY_QUESTION.has(id)) LESSON_BY_QUESTION.set(id, lesson);
  }
}

export function lessonForQuestion(id: number) {
  return LESSON_BY_QUESTION.get(id);
}
