import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { PORD, PORD_SOURCE } from "@/lib/learn/law";

export const metadata: Metadata = { title: "Prawo o ruchu drogowym" };

/** First sentence of an article without the "Art. N." prefix, as a short preview. */
function preview(p: string) {
  const s = p.replace(/^Art\. \d+[a-z]*\.\s*(1\.\s*)?/, "");
  return s.length > 140 ? `${s.slice(0, 140)}…` : s;
}

export default function LawIndex() {
  const live = PORD.filter(
    (a) => !/^Art\. \d+[a-z]*\. \(uchylony\)/.test(a.paras[0] ?? ""),
  );
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Prawo o ruchu drogowym"
        lead="Najważniejsze dla kierowcy artykuły ustawy, od zasad ogólnych po zatrzymanie, postój i światła. Do tych artykułów odsyłają wyjaśnienia w testach."
      />
      <ul className="divide-y divide-navy-900/8 overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
        {live.map((a) => (
          <li key={a.id}>
            <Link
              href={`/panel/nauka/przepisy/${a.id}`}
              className="flex gap-4 px-5 py-3.5 hover:bg-navy-100/40 sm:px-6"
            >
              <span className="w-16 shrink-0 font-bold text-navy-950 tabular">
                Art. {a.id}
              </span>
              <span className="min-w-0 text-[15px] leading-snug text-slate-700">
                {preview(a.paras[0] ?? "")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-[13px] text-slate-500">{PORD_SOURCE}</p>
    </div>
  );
}
