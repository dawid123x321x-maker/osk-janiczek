import Link from "next/link";
import { startExam } from "@/app/actions/exam";
import { formatDate } from "@/lib/admin/labels";
import { requireUser } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

const rules = [
  [
    "32 pytania",
    "20 podstawowych (Tak / Nie) i 12 specjalistycznych (A / B / C).",
  ],
  [
    "25 minut",
    "Na pytanie podstawowe masz 20 s na zapoznanie i 15 s na odpowiedź, na specjalistyczne 50 s.",
  ],
  [
    "68 z 74 punktów",
    "Tyle trzeba zdobyć, żeby zdać. Pytania są warte 1, 2 albo 3 punkty.",
  ],
  [
    "Bez powrotu",
    "Jak w WORD: po przejściu dalej nie wrócisz do poprzedniego pytania.",
  ],
];

export default async function ExamStart({
  searchParams,
}: {
  searchParams: Promise<{ blad?: string }>;
}) {
  await requireUser();
  const { blad } = await searchParams;
  const supabase = (await createSessionClient())!;
  const { data: attempts } = await supabase
    .from("exam_attempts")
    .select("id, started_at, finished_at, score, passed")
    .order("started_at", { ascending: false })
    .limit(10);

  return (
    <div className="space-y-10">
      <div>
        <Link
          href="/panel"
          className="text-[14px] font-medium text-navy-700 hover:underline"
        >
          Panel kursanta
        </Link>
        <h1 className="mt-2 font-display text-[30px] leading-tight font-extrabold text-navy-950 sm:text-[38px]">
          Egzamin próbny
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-slate-600">
          Wygląda i liczy się tak samo jak egzamin teoretyczny w WORD. Pytania
          losujemy z oficjalnej bazy, za każdym razem inne.
        </p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2">
        {rules.map(([t, d]) => (
          <div
            key={t}
            className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10"
          >
            <dt className="text-[17px] font-bold text-navy-950">{t}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-slate-600">
              {d}
            </dd>
          </div>
        ))}
      </dl>

      <form
        action={startExam}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <button className="h-13 rounded-full bg-gold-500 px-8 text-[16px] font-bold text-navy-950 shadow-[inset_0_-2px_0_rgba(15,29,56,0.18)] hover:bg-gold-400">
          Rozpocznij egzamin
        </button>
        <p className="text-[14px] text-slate-600">
          Najlepiej w spokojnym miejscu. Filmy są bez dźwięku, jak w WORD.
        </p>
      </form>
      {blad && (
        <p
          role="alert"
          className="rounded-2xl bg-red-50 px-4 py-3 text-[15px] text-red-800"
        >
          Nie udało się rozpocząć egzaminu. Spróbuj ponownie za chwilę.
        </p>
      )}

      <section>
        <h2 className="text-[18px] font-bold text-navy-950">Twoje egzaminy</h2>
        {attempts && attempts.length > 0 ? (
          <ul className="mt-4 divide-y divide-navy-900/10 rounded-3xl bg-white ring-1 ring-navy-900/10">
            {attempts.map((a) => (
              <li key={a.id}>
                <Link
                  href={
                    a.finished_at
                      ? `/panel/egzamin/${a.id}/wynik`
                      : `/egzamin/${a.id}`
                  }
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-navy-900/[0.03]"
                >
                  <span className="text-[15px] text-navy-950">
                    {formatDate(a.started_at, true)}
                  </span>
                  {a.finished_at ? (
                    <span
                      className={
                        a.passed
                          ? "font-semibold text-emerald-700"
                          : "font-semibold text-red-700"
                      }
                    >
                      {a.score} pkt, {a.passed ? "zdany" : "niezdany"}
                    </span>
                  ) : (
                    <span className="font-semibold text-navy-700">Dokończ</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[15px] text-slate-600">
            Nie masz jeszcze żadnego egzaminu. Pierwszy wynik pojawi się tutaj.
          </p>
        )}
      </section>
    </div>
  );
}
