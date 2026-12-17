"use server";

import { requireUser } from "@/lib/auth";
import { learnLinks, type LearnLink } from "@/lib/learn/links";
import { toExam, type Row } from "@/lib/exam/questions";
import type { Choice, ExamQuestion } from "@/lib/exam/types";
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

/** A fresh signed link for a question's photo or film, when the old one expired during a long session. */
export async function freshMedia(question: number): Promise<ExamQuestion["media"]> {
  await requireUser();
  const supabase = await createSessionClient();
  if (!supabase || !Number.isInteger(question)) return null;
  const { data } = await supabase
    .from("questions")
    .select("id, text, answer_a, answer_b, answer_c, type, scope, points, media, media_kind")
    .eq("id", question)
    .maybeSingle();
  return data ? toExam(data as Omit<Row, "correct">).media : null;
}
