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

/**
 * Picks up to 20 questions of a section. "nowe": not answered yet, "bledne": last answer wrong,
 * "wszystkie": unseen first, then wrong, then the rest.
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
      .select("question_id, last_correct, questions!inner(section)")
      .eq("questions.section", section),
  ]);
  if (error) throw error;
  const seen = new Map(
    (progress ?? []).map((p) => [
      p.question_id as number,
      p.last_correct as boolean,
    ]),
  );
  const ids = shuffle((qs ?? []).map((q) => q.id as number));
  const unseen = ids.filter((id) => !seen.has(id));
  const wrong = ids.filter((id) => seen.get(id) === false);
  const right = ids.filter((id) => seen.get(id) === true);
  const pick =
    mode === "nowe"
      ? unseen
      : mode === "bledne"
        ? wrong
        : [...unseen, ...wrong, ...right];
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
