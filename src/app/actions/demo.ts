"use server";

import type { Choice } from "@/lib/exam/types";
import { createAnonServerClient } from "@/lib/supabase/server";

/** Correct answers for a finished demo. Only demo-pool questions are answered. */
export async function demoAnswers(ids: number[]): Promise<Record<number, Choice>> {
  const supabase = createAnonServerClient();
  if (!supabase || ids.length === 0 || ids.length > 32) return {};
  const { data, error } = await supabase.rpc("demo_answers", { ids: ids.map(Number).filter(Number.isInteger) });
  if (error) {
    console.error("demo_answers failed", error.message);
    return {};
  }
  return Object.fromEntries((data as { id: number; correct: Choice }[]).map((r) => [r.id, r.correct]));
}
