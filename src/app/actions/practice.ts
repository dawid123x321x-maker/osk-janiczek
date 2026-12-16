"use server";

import { requireUser } from "@/lib/auth";
import { learnLinks, type LearnLink } from "@/lib/learn/links";
import type { Choice } from "@/lib/exam/types";
import { createSessionClient } from "@/lib/supabase/session";

export type PracticeResult =
  | {
      correct: Choice;
      explanation: string | null;
      source: string | null;
      links: LearnLink[];
    }
  | { error: true };

/** Saves a practice answer on the server and returns the correct answer with its explanation. */
export async function answerPractice(
  question: number,
  choice: Choice,
): Promise<PracticeResult> {
  await requireUser();
  const supabase = await createSessionClient();
  if (!supabase) return { error: true };
  const { data, error } = await supabase.rpc("answer_practice", {
    question,
    choice,
  });
  if (error || !data) {
    console.error("answer_practice failed", error?.message);
    return { error: true };
  }
  const { data: q } = await supabase
    .from("questions")
    .select("explanation, explanation_source, explanation_reviewed")
    .eq("id", question)
    .single();
  const shown = q?.explanation_reviewed ? q : null;
  const explanation = shown?.explanation ?? null;
  const source = shown?.explanation_source ?? null;
  return {
    correct: data as Choice,
    explanation,
    source,
    links: explanation ? learnLinks(explanation, source) : [],
  };
}
