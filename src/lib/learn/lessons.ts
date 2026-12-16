import { equalIntersection } from "@/content/lessons/equal-intersection";
import { priorityRoad } from "@/content/lessons/priority-road";
import { rondo } from "@/content/lessons/rondo";
import type { Lesson } from "@/lib/learn/lesson-types";

export type * from "@/lib/learn/lesson-types";

export const LESSONS: Lesson[] = [equalIntersection, priorityRoad, rondo];

export function getLesson(slug: string) {
  return LESSONS.find((l) => l.slug === slug);
}

/** Every question used by lessons, for the generator of src/content/lesson-questions.json. */
export function lessonQuestionIds() {
  return [
    ...new Set(
      LESSONS.flatMap((l) => [...l.examples.map((e) => e.question), ...l.quiz]),
    ),
  ].sort((a, b) => a - b);
}
