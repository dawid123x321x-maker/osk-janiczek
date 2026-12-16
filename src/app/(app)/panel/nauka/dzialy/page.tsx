import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { requireUser } from "@/lib/auth";
import { sectionStats } from "@/lib/learn/practice";
import { SECTIONS } from "@/lib/learn/sections";
import { createSessionClient } from "@/lib/supabase/session";

export const metadata: Metadata = { title: "Testy z działów" };

export default async function SectionsPage() {
  await requireUser();
  const stats = await sectionStats((await createSessionClient())!);
  const totalQ = SECTIONS.reduce((n, s) => n + s.count, 0);
  const totalMastered = [...stats.values()].reduce((n, s) => n + s.mastered, 0);

  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Testy z działów"
        lead="Wszystkie pytania z oficjalnej bazy podzielone tematycznie. Bez limitu czasu: odpowiadasz i od razu widzisz poprawną odpowiedź. Seria to 20 pytań."
      />

      <div className="rounded-3xl bg-navy-950 p-5 text-white sm:p-7">
        <p className="text-[14px] text-white/70">
          Opanowane pytania (ostatnia odpowiedź poprawna)
        </p>
        <p className="mt-1 font-display text-[34px] leading-none font-extrabold tabular">
          {totalMastered}
          <span className="text-[20px] text-white/50"> / {totalQ}</span>
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gold-500"
            style={{ width: `${(totalMastered / totalQ) * 100}%` }}
          />
        </div>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((s) => {
          const st = stats.get(s.id);
          const mastered = st?.mastered ?? 0;
          const seen = st?.seen ?? 0;
          const pct = s.count ? Math.round((mastered / s.count) * 100) : 0;
          return (
            <li key={s.id}>
              <Link
                href={`/panel/nauka/dzialy/${s.id}`}
                className="group flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[17px] leading-snug font-bold text-navy-950">
                    {s.name}
                  </span>
                  <span className="shrink-0 text-[14px] font-semibold text-navy-700 tabular">
                    {pct}%
                  </span>
                </span>
                <span className="mt-1 text-[14px] text-slate-600">
                  {s.count} pytań, przerobione {seen}, opanowane {mastered}
                </span>
                <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-navy-900/10">
                  <span
                    className="block h-full rounded-full bg-emerald-600"
                    style={{ width: `${pct}%` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-[13px] text-slate-500">
        Podział na działy przygotowaliśmy sami według treści pytań. Pytania i
        odpowiedzi są 1:1 z oficjalnej bazy Ministerstwa Infrastruktury.
      </p>
    </div>
  );
}
