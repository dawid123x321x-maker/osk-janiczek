import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SignImage } from "@/components/learn/sign-image";
import {
  getSign,
  hasQuotedName,
  SIGNS,
  SIGNS_SOURCE,
  signNeighbours,
} from "@/lib/learn/signs";

export function generateStaticParams() {
  return SIGNS.map((s) => ({ code: s.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const s = getSign((await params).code);
  return { title: s ? `${s.code} ${s.name}` : "Znak" };
}

export default async function SignPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const sign = getSign((await params).code);
  if (!sign) notFound();
  const { prev, next } = signNeighbours(sign.code);

  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka/znaki"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Atlas znaków
      </Link>

      <div className="grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-10">
        <div className="mx-auto w-44 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:w-full sm:p-7">
          <SignImage code={sign.code} image={sign.image} className="w-full" />
        </div>
        <div>
          <p className="text-[14px] font-semibold text-navy-700">
            {sign.groupName}
          </p>
          <h1 className="mt-1 font-display text-[28px] leading-tight font-extrabold tracking-[-0.01em] text-navy-950 sm:text-[34px]">
            {sign.code}{" "}
            <span className="font-bold">
              {hasQuotedName(sign) ? `„${sign.name}”` : sign.name}
            </span>
          </h1>
        </div>
      </div>

      <section className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-8">
        <h2 className="text-[18px] font-bold text-navy-950">
          Co mówią przepisy
        </h2>
        {sign.meaning.length > 0 ? (
          <ol className="mt-4 space-y-5">
            {sign.meaning.map((m, i) => (
              <li
                key={i}
                className={
                  i > 0 ? "border-t border-navy-900/10 pt-5" : undefined
                }
              >
                <p className="text-[13px] font-semibold text-slate-500 tabular">
                  {m.ref}
                </p>
                <p className="mt-1 text-[16px] leading-relaxed text-navy-950">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Rozporządzenie wymienia ten znak w grupie podobnych znaków
            informacyjnych: informuje o obiekcie wskazanym na znaku, który
            znajduje się przy drodze.
          </p>
        )}
        <p className="mt-6 text-[13px] text-slate-500">
          Źródło: {SIGNS_SOURCE}.
        </p>
      </section>

      <nav className="flex justify-between gap-3">
        {prev ? (
          <Link
            href={`/panel/nauka/znaki/${prev.code}`}
            className="rounded-full px-4 py-2.5 text-[14px] font-semibold text-navy-900 ring-1 ring-navy-900/15 hover:bg-navy-900/5"
          >
            ← {prev.code}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/panel/nauka/znaki/${next.code}`}
            className="rounded-full px-4 py-2.5 text-[14px] font-semibold text-navy-900 ring-1 ring-navy-900/15 hover:bg-navy-900/5"
          >
            {next.code} →
          </Link>
        )}
      </nav>
    </div>
  );
}
