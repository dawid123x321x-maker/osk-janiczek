"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import type { Choice } from "@/lib/exam/types";
import { createSessionClient } from "@/lib/supabase/session";

async function db() {
  const supabase = await createSessionClient();
  if (!supabase) throw new Error("Supabase is not configured");
  return supabase;
}

export async function startExam() {
  await requireUser();
  const { data, error } = await (await db()).rpc("start_exam");
  if (error || !data) {
    console.error("start_exam failed", error);
    redirect("/panel/egzamin?blad=start");
  }
  redirect(`/egzamin/${data}`);
}

export async function answerExam(attempt: string, idx: number, choice: Choice | null): Promise<{ ok: boolean }> {
  await requireUser();
  const supabase = await db();
  const { error } = await supabase.rpc("answer_exam", { attempt, idx, choice });
  if (!error) return { ok: true };
  // Time is up or the attempt is already closed: nothing more to save, the exam closes next.
  if (/time over|attempt closed/.test(error.message)) return { ok: true };
  // A retry after a lost response: the answer may already be saved, which is fine.
  const { data } = await supabase.from("exam_attempts").select("answers").eq("id", attempt).maybeSingle();
  if (data && (data.answers as unknown[]).length > idx) return { ok: true };
  console.error("answer_exam failed", error.message);
  return { ok: false };
}

/** Grades the attempt. The browser then opens the result page (a retry is safe: grading runs once). */
export async function finishExam(attempt: string): Promise<{ ok: boolean }> {
  await requireUser();
  const { error } = await (await db()).rpc("finish_exam", { attempt });
  if (error) console.error("finish_exam failed", error.message);
  return { ok: !error };
}
