/** Arm of a four-way intersection, seen from above: S is where "you" come from. */
export type Approach = "S" | "W" | "N" | "E";
export type Move = "straight" | "left" | "right";

export type DiagramVehicle = {
  /** Approach arm, or a position on the roundabout ring in degrees (0 = east, 90 = south). */
  at: Approach | { ring: number };
  you?: boolean;
  kind?: "car" | "tram";
  move?: Move | "exit";
  /** Order of passage shown in a badge; equal numbers go at the same time. */
  order?: number;
};

export type Diagram = {
  layout: "cross" | "roundabout";
  vehicles: DiagramVehicle[];
  signs?: { at: Approach; codes: string[] }[];
  /** Arms of the road with priority, drawn like the thick line on plates T-6a/T-6c. */
  priority?: Approach[];
  tram?: "NS";
};

export type LawRef = { label: string; href: string };

export type LessonBlock =
  | { kind: "text"; text: string }
  | { kind: "rule"; title: string; text: string; law: LawRef[] }
  | { kind: "signs"; codes: string[]; text: string }
  | { kind: "diagram"; title: string; diagram: Diagram; text: string }
  | { kind: "list"; items: string[] };

export type LessonExample = {
  /** Question number in the official bank (data/questions-b.json). */
  question: number;
  /** What to look at in the film or picture before answering. */
  watch: string;
  commentary: string;
  law: LawRef[];
};

export type Lesson = {
  slug: string;
  title: string;
  lead: string;
  minutes: number;
  goals: string[];
  parts: { id: string; title: string; blocks: LessonBlock[] }[];
  examples: LessonExample[];
  traps: string[];
  quiz: number[];
  summary: string[];
  /** Section of practice tests with more questions on the topic. */
  practice: string;
};

export const art = (n: string, ust?: string, extra = ""): LawRef => ({
  label: `Art. ${n}${ust ? ` ust. ${ust}` : ""}${extra} Prawa o ruchu drogowym`,
  href: `/panel/nauka/przepisy/${n}${ust ? `#ust-${ust}` : ""}`,
});

export const sign = (code: string, name: string): LawRef => ({
  label: `Znak ${code} „${name}”`,
  href: `/panel/nauka/znaki/${code}`,
});
