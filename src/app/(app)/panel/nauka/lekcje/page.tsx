import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { LESSON_GROUPS } from "@/lib/learn/lessons";

export const metadata: Metadata = { title: "Kurs teorii" };

export default function LessonsPage() {
  return (
    <div className="space-y-8">
      <Link
        href="/panel/nauka"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Nauka
      </Link>
      <PageTitle
        title="Kurs teorii"
        lead="Cały program teorii kategorii B w kolejności z kursu: zasada z przepisów, schematy, filmy z oficjalnej bazy pytań z omówieniem i krótki test na koniec każdej lekcji."
      />
      {LESSON_GROUPS.map((g, gi) => {
        const start = LESSON_GROUPS.slice(0, gi).reduce(
          (n, x) => n + x.lessons.length,
          0,
        );
        return (
          <section key={g.title} className="space-y-4">
            <h2 className="font-display text-[15px] font-extrabold tracking-[0.08em] text-navy-700 uppercase">
              Część {gi + 1}. {g.title}
            </h2>
            <ol className="space-y-4">
              {g.lessons.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/panel/nauka/lekcje/${l.slug}`}
                    className="group flex gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-950 font-display text-[18px] font-extrabold text-gold-400 sm:size-14">
                      {start + g.lessons.indexOf(l) + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[20px] leading-snug font-extrabold text-navy-950 sm:text-[22px]">
                        {l.title}
                      </span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-slate-600">
                        {l.lead}
                      </span>
                      <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold text-navy-700">
                        <span>ok. {l.minutes} min</span>
                        <span>przykłady z egzaminu: {l.examples.length}</span>
                        <span>test: {l.quiz.length} pytań</span>
                      </span>
                    </span>
                    <span className="hidden self-center text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
      <p className="text-[13px] leading-relaxed text-slate-500">
        Filmy i zdjęcia pochodzą z oficjalnej bazy pytań egzaminacyjnych
        Ministerstwa Infrastruktury. Omówienia i schematy przygotował OSK Piotr
        Janiczek na podstawie przepisów.
      </p>
    </div>
  );
}
