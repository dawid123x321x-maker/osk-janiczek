import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PORD, PORD_SOURCE, getArticle, paraAnchor } from "@/lib/learn/law";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return PORD.map((a) => ({ art: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ art: string }>;
}): Promise<Metadata> {
  return { title: `Art. ${(await params).art} Prawa o ruchu drogowym` };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ art: string }>;
}) {
  const { art } = await params;
  const a = getArticle(art);
  if (!a) notFound();
  const i = PORD.indexOf(a);
  const prev = PORD[i - 1];
  const next = PORD[i + 1];

  return (
    <div className="space-y-6">
      <Link
        href="/panel/nauka/przepisy"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Prawo o ruchu drogowym
      </Link>
      <h1 className="font-display text-[28px] leading-tight font-extrabold text-navy-950 sm:text-[34px]">
        Art. {a.id}
      </h1>
      <article className="space-y-2 rounded-3xl bg-white p-5 text-[16px] leading-relaxed text-navy-950 ring-1 ring-navy-900/10 sm:p-8">
        {a.paras.map((p, k) => {
          const id = paraAnchor(p, k);
          const text = k === 0 ? p.replace(/^Art\. \d+[a-z]*\.\s*/, "") : p;
          const nested = /^(\d+[a-z]?\)|[a-z]\)|–)/.test(text);
          return (
            <p
              key={k}
              id={id}
              className={cn(
                "scroll-mt-24 rounded-lg target:bg-gold-500/20",
                nested && "pl-5 sm:pl-7",
                id && k > 0 && "pt-2",
              )}
            >
              {text}
            </p>
          );
        })}
      </article>
      <nav className="flex justify-between text-[15px] font-semibold text-navy-800">
        {prev ? (
          <Link href={`/panel/nauka/przepisy/${prev.id}`}>
            ← Art. {prev.id}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/panel/nauka/przepisy/${next.id}`}>
            Art. {next.id} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
      <p className="text-[13px] text-slate-500">{PORD_SOURCE}</p>
    </div>
  );
}
