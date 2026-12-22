import { EXAM } from "@/lib/exam/types";

/** Our own estimate of readiness for the theory exam in WORD, built from four transparent criteria. */
export type ReadinessInput = {
  /** Finished mock exams, newest first. */
  attempts: { score: number; passed: boolean }[];
  /** Mastery per section of the question bank. */
  sections: { id: string; name: string; count: number; mastered: number }[];
};

export type Criterion = {
  id: "bank" | "weakest" | "streak" | "average";
  title: string;
  /** What the student has now, in words. */
  value: string;
  /** The goal, in words. */
  goal: string;
  /** 0–1 towards the goal. */
  progress: number;
  weight: number;
};

export type Readiness = {
  /** 0–100. 100 only when every criterion is met. */
  score: number;
  level: "start" | "way" | "almost" | "ready";
  levelLabel: string;
  criteria: Criterion[];
  /** The criterion furthest from its goal and the weakest section, to suggest the next step. */
  next: { criterion: Criterion; section?: { id: string; name: string } } | null;
};

export const READINESS = {
  bankShare: 0.85,
  weakestShare: 0.7,
  streak: 5,
  average: 70,
  averageFloor: 40,
} as const;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const pct = (x: number) => `${Math.round(x * 100)}%`;

export function computeReadiness({
  attempts,
  sections,
}: ReadinessInput): Readiness {
  const total = sections.reduce((n, s) => n + s.count, 0);
  const mastered = sections.reduce(
    (n, s) => n + Math.min(s.mastered, s.count),
    0,
  );
  const share = total ? mastered / total : 0;

  const withQuestions = sections.filter((s) => s.count > 0);
  const weakest = withQuestions.reduce<
    (typeof withQuestions)[number] | undefined
  >(
    (w, s) => (!w || s.mastered / s.count < w.mastered / w.count ? s : w),
    undefined,
  );
  const weakestShare = weakest ? weakest.mastered / weakest.count : 0;

  let streak = 0;
  for (const a of attempts) {
    if (!a.passed) break;
    streak++;
  }
  const recent = attempts.slice(0, READINESS.streak);
  const avg = recent.length
    ? recent.reduce((n, a) => n + a.score, 0) / recent.length
    : null;

  const criteria: Criterion[] = [
    {
      id: "bank",
      title: "Opanowane pytania z bazy",
      value: `${pct(share)} (${mastered} z ${total})`,
      goal: `co najmniej ${pct(READINESS.bankShare)}`,
      progress: clamp(share / READINESS.bankShare),
      weight: 35,
    },
    {
      id: "weakest",
      title: "Najsłabszy dział",
      value: weakest ? `${weakest.name}: ${pct(weakestShare)}` : "brak danych",
      goal: `każdy dział co najmniej ${pct(READINESS.weakestShare)}`,
      progress: clamp(weakestShare / READINESS.weakestShare),
      weight: 20,
    },
    {
      id: "streak",
      title: "Zdane egzaminy próbne z rzędu",
      value: `${streak}`,
      goal: `${READINESS.streak} ostatnich zdanych`,
      progress: clamp(streak / READINESS.streak),
      weight: 30,
    },
    {
      id: "average",
      title: "Średnia z ostatnich egzaminów próbnych",
      value:
        avg === null
          ? "jeszcze żadnego"
          : `${Math.floor(avg)} pkt z ${EXAM.maxPoints}`,
      goal: `co najmniej ${READINESS.average} pkt z ${READINESS.streak} egzaminów (zdaje się od ${EXAM.passPoints})`,
      progress:
        avg === null
          ? 0
          : clamp(
              (avg - READINESS.averageFloor) /
                (READINESS.average - READINESS.averageFloor),
            ) * clamp(recent.length / READINESS.streak),
      weight: 15,
    },
  ];

  const met = criteria.every((c) => c.progress >= 1);
  const raw = criteria.reduce((n, c) => n + c.weight * c.progress, 0);
  const score = met ? 100 : Math.min(99, Math.floor(raw));
  const level: Readiness["level"] = met
    ? "ready"
    : score >= 80
      ? "almost"
      : score >= 45
        ? "way"
        : "start";
  const levelLabel = {
    ready: "Gotowy do egzaminu w WORD",
    almost: "Prawie gotowy",
    way: "Na dobrej drodze",
    start: "Początek nauki",
  }[level];

  // Questions come first while most of the bank is new; then whatever is furthest from its goal.
  const bank = criteria[0];
  const first =
    bank.progress < 0.6
      ? bank
      : criteria
          .filter((c) => c.progress < 1)
          .reduce<
            Criterion | undefined
          >((w, c) => (!w || c.progress < w.progress ? c : w), undefined);
  const next = first
    ? {
        criterion: first,
        section:
          (first.id === "bank" || first.id === "weakest") && weakest
            ? { id: weakest.id, name: weakest.name }
            : undefined,
      }
    : null;

  return { score, level, levelLabel, criteria, next };
}
