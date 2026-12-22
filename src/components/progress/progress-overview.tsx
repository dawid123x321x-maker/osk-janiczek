import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { formatDate } from "@/lib/admin/labels";
import { EXAM } from "@/lib/exam/types";
import { sectionStats } from "@/lib/learn/practice";
import { SECTIONS } from "@/lib/learn/sections";
import { computeReadiness } from "@/lib/learn/readiness";
import { cn } from "@/lib/utils";
import { ReadinessCard } from "@/components/progress/readiness-card";

type Attempt = {
  id: string;
  finished_at: string;
  score: number;
  passed: boolean;
};

/** Mock exam history and mastery per section. For the student (own data) or the admin (any student). */
export async function ProgressOverview({
  supabase,
  student,
  own = false,
}: {
  supabase: SupabaseClient;
  student: string;
  own?: boolean;
}) {
  const q = supabase
    .from("exam_attempts")
    .select("id, finished_at, score, passed")
    .not("finished_at", "is", null)
    .order("finished_at", { ascending: false })
    .eq("user_id", student)
    .limit(20);
  const [{ data }, stats] = await Promise.all([
    q,
    sectionStats(supabase, student),
  ]);
  const attempts = (data ?? []) as Attempt[];
  const recent = attempts.slice(0, 5);
  const passedRecent = recent.filter((a) => a.passed).length;
  const avg = recent.length
    ? Math.round(recent.reduce((n, a) => n + a.score, 0) / recent.length)
    : null;

  const rows = SECTIONS.map((s) => {
    const st = stats.get(s.id);
    return {
      ...s,
      seen: st?.seen ?? 0,
      mastered: st?.mastered ?? 0,
      pct: s.count ? (st?.mastered ?? 0) / s.count : 0,
    };
  }).sort((a, b) => a.pct - b.pct);
  const totalQ = rows.reduce((n, r) => n + r.count, 0);
  const mastered = rows.reduce((n, r) => n + r.mastered, 0);
  const seen = rows.reduce((n, r) => n + r.seen, 0);

  const tiles: [string, string, string?][] = [
    [
      "Egzaminy próbne",
      String(attempts.length),
      attempts.length
        ? `${attempts.filter((a) => a.passed).length} zdanych`
        : "jeszcze żadnego",
    ],
    [
      "Średnia z 5 ostatnich",
      avg === null ? "–" : `${avg} pkt`,
      avg === null
        ? undefined
        : `zdaje się od ${EXAM.passPoints} z ${EXAM.maxPoints}`,
    ],
    [
      "Opanowane pytania",
      `${Math.round((mastered / totalQ) * 100)}%`,
      `${mastered} z ${totalQ}, przerobione ${seen}`,
    ],
  ];

  const readiness = computeReadiness({ attempts, sections: rows });

  return (
    <div className="space-y-6">
      <ReadinessCard readiness={readiness} own={own} />
      <dl className="grid gap-3 sm:grid-cols-3">
        {tiles.map(([t, v, d]) => (
          <div
            key={t}
            className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10"
          >
            <dt className="text-[14px] text-slate-600">{t}</dt>
            <dd className="mt-1 font-display text-[30px] leading-none font-extrabold text-navy-950 tabular">
              {v}
            </dd>
            {d && <dd className="mt-2 text-[13px] text-slate-500">{d}</dd>}
          </div>
        ))}
      </dl>

      {recent.length > 0 && (
        <p
          className={cn(
            "rounded-2xl px-4 py-3 text-[15px] font-medium",
            passedRecent === recent.length && recent.length >= 3
              ? "bg-emerald-50 text-emerald-900"
              : "bg-gold-500/15 text-navy-950",
          )}
        >
          {passedRecent === recent.length && recent.length >= 3
            ? `Ostatnie ${recent.length} egzaminy próbne zdane. To dobry znak przed WORD.`
            : `Zdane ${passedRecent} z ${recent.length} ostatnich egzaminów próbnych. Przed WORD warto zdawać regularnie co najmniej 5 z rzędu.`}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6">
          <h2 className="text-[18px] font-bold text-navy-950">
            Działy, od najsłabszego
          </h2>
          <ul className="mt-4 space-y-3">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="flex items-baseline justify-between gap-3 text-[15px]">
                    <span className="font-medium text-navy-950">{r.name}</span>
                    <span className="shrink-0 text-[13px] text-slate-600 tabular">
                      {r.mastered}/{r.count}
                    </span>
                  </span>
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-navy-900/10">
                    <span
                      className={cn(
                        "block h-full rounded-full",
                        r.pct >= 0.8
                          ? "bg-emerald-600"
                          : r.pct >= 0.4
                            ? "bg-gold-500"
                            : "bg-red-500",
                      )}
                      style={{
                        width: `${Math.max(r.pct * 100, r.mastered ? 2 : 0)}%`,
                      }}
                    />
                  </span>
                </>
              );
              return (
                <li key={r.id}>
                  {own ? (
                    <Link
                      href={`/panel/nauka/dzialy/${r.id}`}
                      className="block rounded-xl hover:bg-navy-100/40"
                    >
                      {inner}
                    </Link>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6">
          <h2 className="text-[18px] font-bold text-navy-950">
            Ostatnie egzaminy próbne
          </h2>
          {attempts.length ? (
            <ul className="mt-4 divide-y divide-navy-900/8">
              {attempts.slice(0, 10).map((a) => {
                const row = (
                  <>
                    <span className="text-[14px] text-slate-600">
                      {formatDate(a.finished_at)}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-bold text-navy-950 tabular">
                        {a.score} pkt
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[12px] font-bold",
                          a.passed
                            ? "bg-emerald-600 text-white"
                            : "bg-red-600 text-white",
                        )}
                      >
                        {a.passed ? "zdany" : "niezdany"}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={a.id}>
                    {!own ? (
                      <div className="flex items-center justify-between py-2.5">
                        {row}
                      </div>
                    ) : (
                      <Link
                        href={`/panel/egzamin/${a.id}/wynik`}
                        className="flex items-center justify-between py-2.5 hover:bg-navy-100/40"
                      >
                        {row}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] text-slate-600">
              Brak ukończonych egzaminów próbnych.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
