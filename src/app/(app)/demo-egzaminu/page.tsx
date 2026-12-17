import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { DemoExam } from "@/components/exam/demo-exam";
import { toExam, type Row } from "@/lib/exam/questions";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ipBucket, rateLimited } from "@/lib/rate-limit";
import { createAnonServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Darmowy egzamin próbny na prawo jazdy kat. B",
  description:
    "Sprawdź się za darmo i bez zakładania konta: 32 oficjalne pytania, 25 minut i punktacja jak na egzaminie teoretycznym w WORD.",
  alternates: { canonical: "/demo-egzaminu" },
};

/** Each visit draws questions and signs film links, so one address gets a few draws an hour. */
const DEMO_DRAWS_PER_HOUR = 15;

function DemoLimit() {
  return (
    <div className="min-h-dvh">
      <header className="bg-navy-950">
        <div className="mx-auto flex max-w-[960px] items-center px-5 py-3 sm:px-8">
          <BrandMark />
        </div>
      </header>
      <main className="mx-auto max-w-[960px] px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="font-display text-[32px] leading-tight font-extrabold text-navy-950 sm:text-[44px]">
          Limit egzaminów próbnych na tę godzinę
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-slate-600">
          Z tego połączenia rozpoczęto w ostatniej godzinie dużo egzaminów próbnych. Spróbuj ponownie za godzinę.
        </p>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-slate-600">
          Kursanci OSK Piotr Janiczek mają w panelu egzaminy próbne bez limitu, testy z działów i lekcje.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/zapisy"
            className="inline-flex h-12 items-center rounded-full bg-gold-500 px-6 text-[15px] font-bold text-navy-950 hover:bg-gold-400"
          >
            Zapisz się na kurs
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5"
          >
            Strona główna
          </Link>
        </div>
      </main>
    </div>
  );
}

async function Demo({ searchParams }: { searchParams: Promise<{ start?: string }> }) {
  await connection(); // new random questions on every visit
  if (await rateLimited(await ipBucket("demo"), DEMO_DRAWS_PER_HOUR, 3600)) return <DemoLimit />;
  const supabase = createAnonServerClient();
  const { data, error } = supabase ? await supabase.rpc("demo_exam") : { data: null, error: null };
  if (error) console.error("demo_exam failed", error.message);
  const questions = ((data ?? []) as Omit<Row, "correct">[]).map(toExam);
  const { start } = await searchParams;
  // A new draw remounts the demo (fresh film links after a long pause on the intro).
  return <DemoExam key={questions.map((q) => q.id).join(",")} questions={questions} autoStart={start === "1"} />;
}

export default function DemoPage({ searchParams }: { searchParams: Promise<{ start?: string }> }) {
  return (
    <Suspense fallback={<p className="p-6 text-slate-600">Losuję pytania…</p>}>
      <Demo searchParams={searchParams} />
    </Suspense>
  );
}
