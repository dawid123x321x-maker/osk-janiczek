import Link from "next/link";
import { redirect } from "next/navigation";
import { startExam } from "@/app/actions/exam";
import { ExamReview } from "@/components/exam/exam-review";
import { requireUser } from "@/lib/auth";
import { EXAM, type Choice } from "@/lib/exam/types";
import { reviewHelp } from "@/lib/exam/help";
import { reviewQuestions } from "@/lib/exam/questions";
import { createSessionClient } from "@/lib/supabase/session";

export default async function ExamResult({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const supabase = (await createSessionClient())!;
  const { data: a } = await supabase
    .from("exam_attempts")
    .select("id, question_ids, answers, started_at, finished_at, score, passed")
    .eq("id", id)
    .maybeSingle();
  if (!a) redirect("/panel/egzamin");
  if (!a.finished_at) redirect(`/egzamin/${id}`);

  const given = new Map<number, Choice | null>(
    (a.answers as { id: number; answer: Choice | null }[]).map((x) => [
      x.id,
      x.answer,
    ]),
  );
  // Only reached when the exam is finished (see the redirect above).
  const ids = a.question_ids as number[];
  const [questions, help] = await Promise.all([
    reviewQuestions(supabase, ids, given),
    reviewHelp(supabase, ids),
  ]);
  const correct = questions.filter((q) => q.given === q.correct).length;
  const missing = questions.filter((q) => q.given === null).length;
  const minutes = Math.round(
    (new Date(a.finished_at).getTime() - new Date(a.started_at).getTime()) /
      60000,
  );

  return (
    <div className="space-y-8">
      <Link
        href="/panel/egzamin"
        className="text-[14px] font-medium text-navy-700 hover:underline"
      >
        Egzamin próbny
      </Link>

      <section
        className={
          a.passed
            ? "rounded-3xl bg-navy-950 p-6 text-white sm:p-8"
            : "rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8"
        }
      >
        <p
          className={
            a.passed ? "text-[15px] text-gold-400" : "text-[15px] text-red-700"
          }
        >
          {a.passed ? "Wynik pozytywny" : "Wynik negatywny"}
        </p>
        <p className="mt-2 font-display text-[56px] leading-none font-extrabold tabular">
          {a.score}
          <span
            className={
              a.passed
                ? "text-[24px] text-white/60"
                : "text-[24px] text-slate-600"
            }
          >
            {" "}
            / {EXAM.maxPoints} pkt
          </span>
        </p>
        <p
          className={
            a.passed
              ? "mt-4 text-[15px] text-white/75"
              : "mt-4 text-[15px] text-slate-600"
          }
        >
          {a.passed
            ? "Tyle wystarczy, żeby zdać w WORD. Utrzymaj ten poziom na kilku egzaminach z rzędu."
            : `Do zdania brakuje ${EXAM.passPoints - (a.score ?? 0)} pkt. Przejrzyj błędy poniżej i spróbuj jeszcze raz.`}
        </p>
        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Dobrze", correct],
            ["Źle", 32 - correct - missing],
            ["Bez odpowiedzi", missing],
          ].map(([l, v]) => (
            <div
              key={l}
              className={
                a.passed
                  ? "rounded-2xl bg-white/10 px-2 py-3"
                  : "rounded-2xl bg-navy-100/60 px-2 py-3"
              }
            >
              <dd className="text-[22px] font-extrabold tabular">{v}</dd>
              <dt
                className={
                  a.passed
                    ? "text-[13px] text-white/70"
                    : "text-[13px] text-slate-600"
                }
              >
                {l}
              </dt>
            </div>
          ))}
        </dl>
        <p
          className={
            a.passed
              ? "mt-4 text-[13px] text-white/60"
              : "mt-4 text-[13px] text-slate-600"
          }
        >
          Czas: {minutes} min z 25.
        </p>
      </section>

      <ExamReview questions={questions} help={help} />

      <form action={startExam}>
        <button className="h-13 w-full rounded-full bg-gold-500 px-8 text-[16px] font-bold text-navy-950 shadow-[inset_0_-2px_0_rgba(15,29,56,0.18)] hover:bg-gold-400 sm:w-auto">
          Nowy egzamin
        </button>
      </form>
    </div>
  );
}
