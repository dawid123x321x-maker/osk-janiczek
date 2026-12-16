import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ExamSession } from "@/components/exam/exam-session";
import { requireUser } from "@/lib/auth";
import { examExpired } from "@/lib/exam/types";
import { examQuestions } from "@/lib/exam/questions";
import { createSessionClient } from "@/lib/supabase/session";

async function Exam({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const supabase = (await createSessionClient())!;
  const { data: attempt } = await supabase
    .from("exam_attempts")
    .select("id, question_ids, answers, started_at, finished_at")
    .eq("id", id)
    .maybeSingle();
  if (!attempt) redirect("/panel/egzamin");
  if (attempt.finished_at) redirect(`/panel/egzamin/${id}/wynik`);

  const startedAt = new Date(attempt.started_at).getTime();
  const answered = (attempt.answers as unknown[]).length;
  if (answered >= 32 || examExpired(startedAt)) {
    await supabase.rpc("finish_exam", { attempt: id });
    redirect(`/panel/egzamin/${id}/wynik`);
  }

  const questions = await examQuestions(supabase, attempt.question_ids as number[]);
  return <ExamSession attemptId={id} questions={questions} startIndex={answered} startedAt={startedAt} />;
}

export default function ExamPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-6 text-slate-600">Przygotowuję egzamin…</p>}>
      <Exam {...props} />
    </Suspense>
  );
}
