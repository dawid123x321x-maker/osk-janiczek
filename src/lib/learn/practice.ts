import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { toExam, type Row } from "@/lib/exam/questions";
import type { ExamQuestion } from "@/lib/exam/types";

export const PRACTICE_SIZE = 20;
export type PracticeMode = "nowe" | "bledne" | "wszystkie";

export type SectionStats = {
  section: string;
  total: number;
  seen: number;
  mastered: number;
};

export async function sectionStats(
  supabase: SupabaseClient,
  student?: string,
): Promise<Map<string, SectionStats>> {
  const { data, error } = await supabase.rpc(
    "section_progress",
    student ? { student } : {},
  );
  if (error) console.error("section_progress failed", error.message);
  return new Map(
    ((data ?? []) as SectionStats[]).map((s) => [s.section ?? "inne", s]),
  );
}

function shuffle<T>(xs: T[]) {
  for (let i = xs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [xs[i], xs[j]] = [xs[j], xs[i]];
  }
  return xs;
}

/** Wrong answers mixed into every regular series, so they come back until answered right. */
export const REVIEW_PER_SERIES = 6;

type Progress = {
  question_id: number;
  last_correct: boolean;
  attempts: number;
  correct_count: number;
  last_at: string;
};

/** Puts one review question after every two new ones, then the rest of the new ones. */
function interleave(fresh: number[], review: number[]) {
  const out: number[] = [];
  let f = 0;
  for (const r of review) {
    out.push(...fresh.slice(f, f + 2), r);
    f += 2;
  }
  return [...out, ...fresh.slice(f)];
}

/**
 * Picks up to 20 questions of a section. "nowe": not answered yet, "bledne": last answer wrong,
 * "wszystkie": new questions with up to 6 review questions mixed in (wrong ones, oldest mistake
 * first, then ones once wrong and answered right over a day ago), then the rest, longest unseen first.
 */
export async function practiceSet(
  supabase: SupabaseClient,
  section: string,
  mode: PracticeMode,
): Promise<ExamQuestion[]> {
  const [{ data: qs, error }, { data: progress }] = await Promise.all([
    supabase
      .from("questions")
      .select("id")
      .eq("section", section)
      .eq("is_active", true),
    supabase
      .from("question_progress")
      .select(
        "question_id, last_correct, attempts, correct_count, last_at, questions!inner(section)",
      )
      .eq("questions.section", section),
  ]);
  if (error) throw error;
  const seen = new Map(
    ((progress ?? []) as Progress[]).map((p) => [p.question_id, p]),
  );
  const ids = shuffle((qs ?? []).map((q) => q.id as number));
  const at = (id: number) => seen.get(id)!.last_at;
  const oldestFirst = (a: number, b: number) => at(a).localeCompare(at(b));
  const unseen = ids.filter((id) => !seen.has(id));
  const wrong = ids
    .filter((id) => seen.get(id)?.last_correct === false)
    .sort(oldestFirst);
  const right = ids.filter((id) => seen.get(id)?.last_correct === true);
  const onceWrong = right
    .filter((id) => seen.get(id)!.attempts > seen.get(id)!.correct_count)
    .sort(oldestFirst);
  const solid = right
    .filter((id) => seen.get(id)!.attempts === seen.get(id)!.correct_count)
    .sort(oldestFirst);
  // Questions once answered wrong get one more check a day later, even after a right answer.
  const dayAgo = new Date(Date.now() - 86_400_000).toISOString();
  const recheck = onceWrong.filter((id) => at(id) < dayAgo);
  const review = [...wrong, ...recheck].slice(0, REVIEW_PER_SERIES);
  const inReview = new Set(review);
  const pick =
    mode === "nowe"
      ? unseen
      : mode === "bledne"
        ? wrong
        : [
            ...interleave(unseen, review),
            ...[...wrong, ...onceWrong, ...solid].filter(
              (id) => !inReview.has(id),
            ),
          ];
  const chosen = pick.slice(0, PRACTICE_SIZE);
  if (!chosen.length) return [];

  const { data, error: e2 } = await supabase
    .from("questions")
    .select(
      "id, text, answer_a, answer_b, answer_c, type, scope, points, media, media_kind",
    )
    .in("id", chosen);
  if (e2) throw e2;
  const byId = new Map((data as Omit<Row, "correct">[]).map((r) => [r.id, r]));
  return chosen
    .map((id) => byId.get(id))
    .filter((r): r is Omit<Row, "correct"> => Boolean(r))
    .map(toExam);
}
