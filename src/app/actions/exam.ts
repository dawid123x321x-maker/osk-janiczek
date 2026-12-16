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
  redirect(`/panel/egzamin/${data}`);
}

export async function answerExam(attempt: string, idx: number, choice: Choice | null): Promise<{ ok: boolean }> {
  await requireUser();
  const { error } = await (await db()).rpc("answer_exam", { attempt, idx, choice });
  if (error) console.error("answer_exam failed", error.message);
  return { ok: !error };
}

export async function finishExam(attempt: string): Promise<void> {
  await requireUser();
  const { error } = await (await db()).rpc("finish_exam", { attempt });
  if (error) console.error("finish_exam failed", error.message);
  redirect(`/panel/egzamin/${attempt}/wynik`);
}
