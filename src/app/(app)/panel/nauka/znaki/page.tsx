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
      <SignAtlas signs={items} groups={SIGN_GROUPS} />
      <p className="text-[13px] text-slate-500">Źródło: {SIGNS_SOURCE}.</p>
    </div>
  );
}
