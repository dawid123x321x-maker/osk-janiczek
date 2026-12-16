import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { PointsTable } from "@/components/learn/points-table";
import { POINT_SECTIONS, POINTS, POINTS_SOURCE } from "@/lib/learn/points";

export const metadata: Metadata = { title: "Punkty karne" };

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
