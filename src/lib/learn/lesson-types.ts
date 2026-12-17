/** Arm of a four-way intersection, seen from above: S is where "you" come from. */
export type Approach = "S" | "W" | "N" | "E";
export type Move = "straight" | "left" | "right";

/** Straight road layout: lane index from the left and distance from the top (0–320). */
export type RoadSpot = {
  lane: number;
  y: number;
  /** Sideways shift from the lane centre, in px. */ dx?: number;
};

export type DiagramVehicle = {
  /**
   * Approach arm, a position on the roundabout ring in degrees (0 = east, 90 = south),
   * or a lane of a straight road.
   */
  at: Approach | { ring: number } | RoadSpot;
  you?: boolean;
  kind?: "car" | "tram" | "truck" | "emergency";
  move?:
    | Move
    | "exit"
    | "overtake"
    | "overtake-right"
    | "merge-left"
    | "merge-right"
    | "reverse";
  /** Hazard lights on (both indicators). */
  hazard?: boolean;
  /** Direction indicator that is on. */
  blink?: "left" | "right";
  /** Order of passage shown in a badge; equal numbers go at the same time. */
  order?: number;
};

export type DiagramWalker = {
  /** Crossing on an arm (with `offset` across it, in lanes from the axis) or a point on a straight road. */
  at: Approach | { x: number; y: number };
  offset?: number;
  order?: number;
};

export type Signal = "green" | "red" | "yellow" | "redyellow";

export type Diagram = {
  layout: "cross" | "roundabout" | "road";
  vehicles: DiagramVehicle[];
  signs?: { at: Approach; codes: string[] }[];
  /** Arms of the road with priority, drawn like the thick line on plates T-6a/T-6c. */
  priority?: Approach[];
  tram?: "NS";
  /** Traffic lights before an arm; `arrow` is a lit green arrow (S-2) next to it. */
  lights?: { at: Approach; signal: Signal; arrow?: "right" | "left" }[];
  /** Person directing traffic in the middle; open to traffic from the arms he has his side to. */
  officer?: { open: "NS" | "WE" };
  /** Zebra crossings on these arms, just before the junction. */
  crossings?: Approach[];
  walkers?: DiagramWalker[];
  /** Straight road: direction of each lane from the left. */
  lanes?: ("up" | "down")[];
  /** Straight road: solid double line between opposite directions. */
  solidAxis?: boolean;
  /** Straight road: zebra crossing at this distance from the top. */
  crossingY?: number;
  /** Straight road: paved shoulder (pas awaryjny / pobocze) on the right; its lane index is `lanes.length`. */
  shoulder?: boolean;
  /** Straight road: railway crossing at this distance from the top, with barriers if set. */
  rail?: { y: number; barriers?: "up" | "down"; train?: boolean };
  /** Straight road: distance marks drawn along the side, e.g. "10 m". */
  dims?: { y0: number; y1: number; text: string; side?: "left" | "right" }[];
  /** Straight road: the leftmost lane ends above this point (narrowing towards the top). */
  laneEndY?: number;
  /** Straight road: warning triangle at this point. */
  triangle?: { lane: number; y: number };
};

/** Legal basis; without `href` when we have no page for it (most paragraphs of the signs regulation). */
export type LawRef = { label: string; href?: string };

export type LessonBlock =
  | { kind: "text"; text: string }
  | { kind: "rule"; title: string; text: string; law: LawRef[] }
  | { kind: "signs"; codes: string[]; text: string }
  | { kind: "diagram"; title: string; diagram: Diagram; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "figure"; figure: ExamFigure; title: string; text: string };

/** Drawings of practical exam tasks and of bicycle infrastructure, see ExamFigure component. */
export type ExamFigure =
  | "arc"
  | "hill"
  | "park-perpendicular"
  | "park-angled"
  | "park-parallel"
  | "u-turn"
  | "bike-right-turn"
  | "bike-box"
  | "bike-contraflow"
  | "bike-crossing"
  | "bus-lane"
  | "door-zone"
  | "motorway-merge";

/** Own check question for topics the official bank does not cover (practical exam). Not saved to progress. */
export type SelfCheck = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  correct: number;
  why: string;
};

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
  /** Own check questions shown in the test part, before the bank questions (if any). */
  checks?: SelfCheck[];
  /** Text shown above the own check questions; defaults to the practical exam note. */
  checksIntro?: string;
};

export const art = (n: string, ust?: string, extra = ""): LawRef => ({
  label: `Art. ${n}${ust ? ` ust. ${ust}` : ""}${extra} Prawa o ruchu drogowym`,
  href: `/panel/nauka/przepisy/${n}${ust ? `#ust-${ust}` : ""}`,
});

export const sign = (code: string, name: string): LawRef => ({
  label: `Znak ${code} „${name}”`,
  href: `/panel/nauka/znaki/${code}`,
});

/** Paragraph of the regulation on road signs and signals (Dz.U. 2019 poz. 2310). */
export const reg = (par: string): LawRef => ({
  label: `${par} rozporządzenia o znakach i sygnałach`,
});

/**
 * Regulation on driving tests (Dz.U. 2023 poz. 2659 as amended by Dz.U. 2024 poz. 56 and 2025 poz. 696).
 * `where` is e.g. "§ 28 ust. 1" or "tabela nr 9 załącznika nr 1".
 */
export const examReg = (where: string): LawRef => ({
  label: `${where.charAt(0).toUpperCase()}${where.slice(1)} rozporządzenia o egzaminowaniu`,
});
