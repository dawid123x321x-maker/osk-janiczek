import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { FinesTable } from "@/components/learn/fines-table";
import { FINE_PARTS, FINES, FINES_SOURCE } from "@/lib/learn/fines";

export const metadata: Metadata = { title: "Taryfikator mandatów" };

export default function FinesPage() {
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Taryfikator mandatów"
        lead={`Wszystkie ${FINES.length} pozycje z obowiązującego rozporządzenia. Druga kwota („ponownie”) dotyczy kierowcy, który popełnia to samo wykroczenie w ciągu dwóch lat od ostatniego prawomocnego ukarania (art. 38 § 2 Kodeksu wykroczeń).`}
      />
      <FinesTable fines={FINES} parts={FINE_PARTS} />
      <div className="space-y-1 text-[13px] text-slate-500">
        <p>Źródło: {FINES_SOURCE}.</p>
        <p>
          Przepisy bez nazwy aktu to ustawa Prawo o ruchu drogowym, a oznaczone
          [1] to rozporządzenie w sprawie znaków i sygnałów drogowych.
        </p>
      </div>
    </div>
  );
}
