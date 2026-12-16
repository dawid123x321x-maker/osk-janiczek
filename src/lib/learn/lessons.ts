import { emergency } from "@/content/lessons/emergency";
import { equalIntersection } from "@/content/lessons/equal-intersection";
import { maneuvers } from "@/content/lessons/maneuvers";
import { motorway } from "@/content/lessons/motorway";
import { overtaking } from "@/content/lessons/overtaking";
import { parking } from "@/content/lessons/parking";
import { pedestrians } from "@/content/lessons/pedestrians";
import { priorityRoad } from "@/content/lessons/priority-road";
import { railway } from "@/content/lessons/railway";
import { rondo } from "@/content/lessons/rondo";
import { speed } from "@/content/lessons/speed";
import { trafficLights } from "@/content/lessons/traffic-lights";
import { vehicleLights } from "@/content/lessons/vehicle-lights";
import type { Lesson } from "@/lib/learn/lesson-types";

export type * from "@/lib/learn/lesson-types";

export const LESSONS: Lesson[] = [
  equalIntersection,
  priorityRoad,
  rondo,
  trafficLights,
  pedestrians,
  overtaking,
  maneuvers,
  speed,
  parking,
  railway,
  motorway,
  vehicleLights,
  emergency,
];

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
