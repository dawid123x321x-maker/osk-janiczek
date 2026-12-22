import { conditionsVisibility } from "@/content/lessons/conditions-visibility";
import { documentsLesson } from "@/content/lessons/documents";
import { driverCondition } from "@/content/lessons/driver-condition";
import { drivingTechnique } from "@/content/lessons/driving-technique";
import { emergency } from "@/content/lessons/emergency";
import { examFailList } from "@/content/lessons/exam-fail-list";
import { examOverview } from "@/content/lessons/exam-overview";
import { examTraffic } from "@/content/lessons/exam-traffic";
import { examYard } from "@/content/lessons/exam-yard";
import { equalIntersection } from "@/content/lessons/equal-intersection";
import { firstAidLesson } from "@/content/lessons/first-aid";
import { maneuvers } from "@/content/lessons/maneuvers";
import { motorway } from "@/content/lessons/motorway";
import { overtaking } from "@/content/lessons/overtaking";
import { parking } from "@/content/lessons/parking";
import { passengersCargo } from "@/content/lessons/passengers-cargo";
import { pedestrians } from "@/content/lessons/pedestrians";
import { priorityRoad } from "@/content/lessons/priority-road";
import { railway } from "@/content/lessons/railway";
import { roadPosition } from "@/content/lessons/road-position";
import { rondo } from "@/content/lessons/rondo";
import { signsHorizontal } from "@/content/lessons/signs-horizontal";
import { signsInformation } from "@/content/lessons/signs-information";
import { signsProhibition } from "@/content/lessons/signs-prohibition";
import { signsWarning } from "@/content/lessons/signs-warning";
import { speed } from "@/content/lessons/speed";
import { trafficLights } from "@/content/lessons/traffic-lights";
import { vehicleCondition } from "@/content/lessons/vehicle-condition";
import { vehicleLights } from "@/content/lessons/vehicle-lights";
import { vulnerable } from "@/content/lessons/vulnerable";
import { cyclingInfrastructure } from "@/content/lessons/cycling-infrastructure";
import { roadExtras } from "@/content/lessons/road-extras";
import { licencePath } from "@/content/lessons/licence-path";
import type { Lesson } from "@/lib/learn/lesson-types";

export type * from "@/lib/learn/lesson-types";

/** The theory course in the order of the category B training programme, split into parts, then the practical exam. */
export const LESSON_GROUPS: { title: string; lessons: Lesson[] }[] = [
  {
    title: "Znaki i sygnały",
    lessons: [
      signsWarning,
      signsProhibition,
      signsInformation,
      signsHorizontal,
      trafficLights,
    ],
  },
  {
    title: "Pierwszeństwo i skrzyżowania",
    lessons: [equalIntersection, priorityRoad, rondo, pedestrians],
  },
  {
    title: "Jazda po drodze",
    lessons: [
      roadPosition,
      maneuvers,
      overtaking,
      parking,
      vehicleLights,
      speed,
    ],
  },
  {
    title: "Pasażerowie i inni uczestnicy ruchu",
    lessons: [passengersCargo, vulnerable, cyclingInfrastructure],
  },
  {
    title: "Szczególne miejsca i warunki",
    lessons: [
      railway,
      motorway,
      roadExtras,
      conditionsVisibility,
      drivingTechnique,
    ],
  },
  {
    title: "Wypadek, kierowca i pojazd",
    lessons: [
      emergency,
      firstAidLesson,
      driverCondition,
      documentsLesson,
      vehicleCondition,
    ],
  },
  {
    title: "Egzamin praktyczny",
    lessons: [licencePath, examOverview, examYard, examTraffic, examFailList],
  },
];

/** Lessons on the practical exam: they only borrow bank questions, the topics are taught elsewhere. */
export const PRACTICAL_LESSONS = LESSON_GROUPS.at(-1)!.lessons;

export const LESSONS: Lesson[] = LESSON_GROUPS.flatMap((g) => g.lessons);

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
