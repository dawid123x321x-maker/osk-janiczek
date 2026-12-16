import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeRunner } from "@/components/practice/practice-runner";
import { requireUser } from "@/lib/auth";
import {
  practiceSet,
  sectionStats,
  type PracticeMode,
} from "@/lib/learn/practice";
import { getSection } from "@/lib/learn/sections";
import { createSessionClient } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Test z działu" };

const MODES: { id: PracticeMode; label: string }[] = [
  { id: "wszystkie", label: "Nowe i powtórki" },
  { id: "nowe", label: "Tylko nowe" },
  { id: "bledne", label: "Powtórz błędne" },
];

export default async function SectionPractice({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tryb?: string }>;
}) {
  await requireUser();
  const [{ id }, { tryb }] = await Promise.all([params, searchParams]);
  const section = getSection(id);
  if (!section) notFound();
  const mode: PracticeMode = MODES.some((m) => m.id === tryb)
    ? (tryb as PracticeMode)
    : "wszystkie";

  const supabase = (await createSessionClient())!;
  const [questions, stats] = await Promise.all([
    practiceSet(supabase, id, mode),
    sectionStats(supabase),
  ]);
  const st = stats.get(id);

  return (
    <div className="space-y-6">
      <Link
        href="/panel/nauka/dzialy"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Testy z działów
      </Link>
      <div>
        <h1 className="font-display text-[26px] leading-tight font-extrabold text-navy-950 sm:text-[32px]">
          {section.name}
        </h1>
        <p className="mt-1 text-[15px] text-slate-600">
          {section.count} pytań, przerobione {st?.seen ?? 0}, opanowane{" "}
          {st?.mastered ?? 0}
        </p>
      </div>

      <nav
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
        aria-label="Tryb nauki"
      >
        {MODES.map((m) => (
          <Link
            key={m.id}
            href={`/panel/nauka/dzialy/${id}?tryb=${m.id}`}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold",
              m.id === mode
                ? "bg-navy-950 text-white"
                : "bg-white text-navy-800 ring-1 ring-navy-900/15",
            )}
          >
            {m.label}
          </Link>
        ))}
      </nav>

      {questions.length ? (
        <PracticeRunner
          key={`${id}-${mode}-${questions.map((q) => q.id).join(",")}`}
          questions={questions}
          sectionId={id}
          sectionName={section.name}
        />
      ) : (
        <div className="rounded-3xl bg-white p-6 text-[16px] text-slate-700 ring-1 ring-navy-900/10">
          {mode === "bledne"
            ? "Nie masz tu błędnych odpowiedzi. Świetnie!"
            : mode === "nowe"
              ? "Wszystkie pytania z tego działu masz już przerobione. Wybierz „Nowe i powtórki”, żeby powtarzać."
              : "Brak pytań w tym dziale."}
        </div>
      )}
    </div>
  );
}
