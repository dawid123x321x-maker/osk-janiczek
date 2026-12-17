import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { SignAtlas } from "@/components/learn/sign-atlas";
import { SIGN_GROUPS, SIGNS, SIGNS_SOURCE } from "@/lib/learn/signs";

export const metadata: Metadata = { title: "Atlas znaków" };

export default function SignsPage() {
  const items = SIGNS.map(({ code, group, name, image }) => ({
    code,
    group,
    name,
    image,
  }));
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Atlas znaków"
        lead={`${SIGNS.length} znaków z oficjalnego rozporządzenia. Przy każdym znaku jest jego znaczenie słowo w słowo z przepisów.`}
      />
      <Link
        href="/panel/nauka/znaki/nauka"
        className="group flex items-center gap-4 rounded-3xl bg-navy-950 p-5 text-white transition hover:bg-navy-900 sm:p-6"
      >
        <span className="min-w-0">
          <span className="block font-display text-[20px] font-extrabold">
            Ucz się znaków na fiszkach
          </span>
          <span className="mt-1 block text-[15px] text-white/75">
            Znak, odpowiedź w myślach, sprawdzenie. Także tabliczki i
            sygnalizatory, których nie ma w pytaniach egzaminacyjnych.
          </span>
        </span>
        <span className="ml-auto text-[22px] text-gold-400 transition group-hover:translate-x-1">
          →
        </span>
      </Link>
      <SignAtlas signs={items} groups={SIGN_GROUPS} />
      <p className="text-[13px] text-slate-500">Źródło: {SIGNS_SOURCE}.</p>
    </div>
  );
}
