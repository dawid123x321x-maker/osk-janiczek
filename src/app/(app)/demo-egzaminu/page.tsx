import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { DemoExam } from "@/components/exam/demo-exam";
import { toExam, type Row } from "@/lib/exam/questions";
import { createAnonServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Darmowy egzamin próbny na prawo jazdy kat. B",
  description:
    "Sprawdź się za darmo i bez zakładania konta: 32 oficjalne pytania, 25 minut i punktacja jak na egzaminie teoretycznym w WORD.",
  alternates: { canonical: "/demo-egzaminu" },
};

async function Demo() {
  await connection(); // new random questions on every visit
  const supabase = createAnonServerClient();
  const { data, error } = supabase ? await supabase.rpc("demo_exam") : { data: null, error: null };
  if (error) console.error("demo_exam failed", error.message);
  const questions = ((data ?? []) as Omit<Row, "correct">[]).map(toExam);
  return <DemoExam questions={questions} />;
}

export default function DemoPage() {
  return (
    <Suspense fallback={<p className="p-6 text-slate-600">Losuję pytania…</p>}>
      <Demo />
    </Suspense>
  );
}
