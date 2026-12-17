import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { PointsTable } from "@/components/learn/points-table";
import { POINT_SECTIONS, POINTS, POINTS_SOURCE } from "@/lib/learn/points";

export const metadata: Metadata = { title: "Punkty karne" };

/** Point thresholds from the act on drivers, in force since 4 September 2026. */
const THRESHOLDS = [
  {
    value: "24",
    text: "Badanie psychologiczne i kurs reedukacyjny. Ponowne przekroczenie 24 punktów w ciągu 5 lat to cofnięcie uprawnień.",
  },
  {
    value: "20",
    text: "W pierwszym roku od zdobycia prawa jazdy: cofnięcie uprawnień.",
  },
  {
    value: "12",
    text: "W okresie próbnym: praktyczne szkolenie w ośrodku doskonalenia techniki jazdy w ciągu 12 miesięcy, inaczej zatrzymanie prawa jazdy.",
  },
];

export default function PointsPage() {
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Punkty karne"
        lead={`Wszystkie ${POINTS.length} naruszeń z obowiązującego taryfikatora punktów, z kodem i przepisem, którego dotyczą.`}
      />
      <section
        aria-labelledby="progi"
        className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6"
      >
        <h2 id="progi" className="text-[18px] font-bold text-navy-950">
          Co oznaczają punkty
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {THRESHOLDS.map((t) => (
            <div key={t.value} className="flex gap-4">
              <dt className="w-14 shrink-0">
                <span className="block text-[12px] text-slate-600">ponad</span>
                <span className="block font-display text-[22px] leading-none font-extrabold text-navy-950 tabular">
                  {t.value}
                </span>
              </dt>
              <dd className="text-[15px] leading-snug text-slate-700">
                {t.text}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] leading-snug text-slate-500">
          Punkty za jedno zdarzenie sumują się, ale najwyżej do 15. Znikają rok
          po zapłaceniu mandatu albo po ukończeniu kursu reedukacyjnego. Podstawa:
          art. 91, 98, 98a i 103 ustawy o kierujących pojazdami.
        </p>
      </section>
      <PointsTable rows={POINTS} sections={POINT_SECTIONS} />
      <div className="space-y-1 text-[13px] text-slate-500">
        <p>Źródło: {POINTS_SOURCE}.</p>
        <p>
          Skróty: p.r.d. to Prawo o ruchu drogowym, z.s.d. to rozporządzenie w
          sprawie znaków i sygnałów drogowych.
        </p>
      </div>
    </div>
  );
}
