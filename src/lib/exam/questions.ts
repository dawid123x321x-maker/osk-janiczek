import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { posterKey, signedMediaUrl } from "@/lib/media";
import type { Choice, ExamQuestion, ReviewQuestion } from "./types";

export type Row = {
  id: number;
  text: string;
  answer_a: string | null;
  answer_b: string | null;
  answer_c: string | null;
  correct: Choice;
  type: "yes_no" | "abc";
  scope: "basic" | "specialist";
  points: number;
  media: string | null;
  media_kind: "video" | "image" | null;
};

export function toExam(r: Omit<Row, "correct">): ExamQuestion {
  const poster = r.media ? posterKey(r.media) : null;
  const url = r.media ? signedMediaUrl(r.media) : null;
  return {
    id: r.id,
    text: r.text,
    answers: r.type === "abc" ? { A: r.answer_a ?? "", B: r.answer_b ?? "", C: r.answer_c ?? "" } : null,
    type: r.type,
    scope: r.scope,
    points: r.points,
    media: r.media && url ? { kind: r.media_kind ?? "image", url, poster: poster ? signedMediaUrl(poster) : null } : null,
  };
}

async function load(supabase: SupabaseClient, ids: number[]) {
  const { data, error } = await supabase
    .from("questions")
    .select("id, text, answer_a, answer_b, answer_c, correct, type, scope, points, media, media_kind")
    .in("id", ids);
  if (error) throw error;
  const byId = new Map((data as Row[]).map((r) => [r.id, r]));
  return ids.map((id) => byId.get(id)).filter((r): r is Row => Boolean(r));
}

/** Questions in exam order, without correct answers. */
export async function examQuestions(supabase: SupabaseClient, ids: number[]): Promise<ExamQuestion[]> {
  return (await load(supabase, ids)).map(toExam);
}

/** Questions with correct and given answers, for the review after the exam. */
export async function reviewQuestions(
  supabase: SupabaseClient,
  ids: number[],
  given: Map<number, Choice | null>,
): Promise<ReviewQuestion[]> {
  return (await load(supabase, ids)).map((r) => ({ ...toExam(r), correct: r.correct, given: given.get(r.id) ?? null }));
}
