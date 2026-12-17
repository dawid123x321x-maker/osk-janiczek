import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ExampleCard } from "@/components/lessons/example-card";
import { LawChips, LessonBlocks } from "@/components/lessons/lesson-blocks";
import { NewQuizButton } from "@/components/lessons/new-quiz-button";
import { SelfChecks } from "@/components/lessons/self-checks";
import { PracticeRunner } from "@/components/practice/practice-runner";
import { requireUser } from "@/lib/auth";
import {
  lessonExample,
  lessonPoolSize,
  lessonQuiz,
} from "@/lib/learn/lesson-questions";
import { LESSONS, getLesson } from "@/lib/learn/lessons";
import { getSection } from "@/lib/learn/sections";

/** Signed-in content with signed media links: rendered per request. */
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const lesson = getLesson((await params).slug);
  return { title: lesson?.title ?? "Lekcja" };
}

function SectionHeading({
  n,
  title,
  id,
}: {
  n: number;
  title: string;
  id: string;
}) {
  return (
    <h2
      id={id}
      className="flex scroll-mt-24 items-baseline gap-3 font-display text-[22px] leading-tight font-extrabold text-navy-950 sm:text-[26px]"
    >
      <span className="text-[15px] text-gold-500 tabular [-webkit-text-stroke:0.5px_var(--color-navy-950)]">
        {String(n).padStart(2, "0")}
      </span>
      {title}
    </h2>
  );
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await requireUser();
  await connection(); // signed media links depend on the current time
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const i = LESSONS.indexOf(lesson);
  const prev = LESSONS[i - 1];
  const next = LESSONS[i + 1];
  const section = getSection(lesson.practice);
  const quiz = lessonQuiz(lesson.slug);
  const pool = lessonPoolSize(lesson.slug);
  const checks = lesson.checks ?? [];
  const hasExamples = lesson.examples.length > 0;
  const hasTraps = lesson.traps.length > 0;

  const toc = [
    ...lesson.parts.map((p) => ({ id: p.id, title: p.title })),
    ...(hasExamples
      ? [{ id: "przyklady", title: "Przykłady z egzaminu" }]
      : []),
    ...(hasTraps ? [{ id: "pulapki", title: "Najczęstsze pułapki" }] : []),
    { id: "test", title: "Sprawdź się" },
    { id: "w-skrocie", title: "W skrócie" },
  ];
  const num = (id: string) => toc.findIndex((t) => t.id === id) + 1;

  return (
    <div className="space-y-10">
      <Link
        href="/panel/nauka/lekcje"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Kurs teorii
      </Link>

      <header className="space-y-5">
        <p className="text-[13px] font-bold tracking-[0.08em] text-navy-700 uppercase">
          Lekcja {i + 1} z {LESSONS.length} · ok. {lesson.minutes} min
        </p>
        <h1 className="max-w-[22ch] font-display text-[30px] leading-[1.1] font-extrabold text-navy-950 sm:text-[42px]">
          {lesson.title}
        </h1>
        <p className="max-w-[60ch] text-[17px] leading-relaxed text-slate-600">
          {lesson.lead}
        </p>
        <div className="rounded-3xl bg-navy-950 p-5 text-white sm:p-7">
          <p className="text-[13px] font-bold tracking-[0.08em] text-gold-400 uppercase">
            Po tej lekcji
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-x-6">
            {lesson.goals.map((g) => (
              <li
                key={g}
                className="flex gap-3 text-[15px] leading-snug text-white/90"
              >
                <span className="mt-[7px] h-[2px] w-3 shrink-0 bg-gold-500" />
                {g}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <nav
        aria-label="Spis treści"
        className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        <ol className="flex gap-2 sm:flex-wrap">
          {toc.map((t, k) => (
            <li key={t.id} className="shrink-0">
              <a
                href={`#${t.id}`}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-navy-800 ring-1 ring-navy-900/15 hover:ring-navy-900/35"
              >
                <span className="text-slate-500 tabular">{k + 1}</span>
                {t.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {lesson.parts.map((p) => (
        <section key={p.id} className="space-y-5">
          <SectionHeading n={num(p.id)} title={p.title} id={p.id} />
          <LessonBlocks blocks={p.blocks} id={`${lesson.slug}-${p.id}`} />
        </section>
      ))}

      {hasExamples && (
        <section className="space-y-5">
          <SectionHeading
            n={num("przyklady")}
            title="Przykłady z egzaminu"
            id="przyklady"
          />
          <p className="max-w-[68ch] text-[17px] leading-relaxed text-navy-950">
            Prawdziwe pytania z oficjalnej bazy. Obejrzyj film albo zdjęcie,
            odpowiedz, a potem przeczytaj omówienie. Te odpowiedzi nie liczą się
            do postępów.
          </p>
          <div className="space-y-6">
            {lesson.examples.map((e, k) => {
              const q = lessonExample(e.question);
              if (!q) return null;
              const { correct, ...question } = q;
              return (
                <ExampleCard
                  key={e.question}
                  n={k + 1}
                  question={question}
                  correct={correct}
                  watch={e.watch}
                  commentary={e.commentary}
                  law={e.law}
                />
              );
            })}
          </div>
        </section>
      )}

      {hasTraps && (
        <section className="space-y-5">
          <SectionHeading
            n={num("pulapki")}
            title="Najczęstsze pułapki"
            id="pulapki"
          />
          <ol className="divide-y divide-navy-900/10 rounded-3xl bg-white ring-1 ring-navy-900/10">
            {lesson.traps.map((t, k) => (
              <li
                key={t}
                className="flex gap-4 p-5 text-[16px] leading-relaxed text-navy-950"
              >
                <span className="font-display text-[15px] font-extrabold text-navy-700 tabular">
                  {k + 1}.
                </span>
                {t}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="space-y-5">
        <SectionHeading n={num("test")} title="Sprawdź się" id="test" />
        {checks.length > 0 && (
          <>
            <p className="max-w-[68ch] text-[17px] leading-relaxed text-navy-950">
              {lesson.checksIntro ??
                "Tego nie ma w bazie pytań egzaminu teoretycznego, więc pytania przygotowaliśmy sami na podstawie rozporządzenia o egzaminowaniu. Odpowiedzi nie zapisują się w postępach."}
            </p>
            <SelfChecks checks={checks} />
          </>
        )}
        {quiz.length > 0 && (
          <>
            <p className="max-w-[68ch] text-[17px] leading-relaxed text-navy-950">
              {checks.length > 0 ? "Do tego " : ""}
              {quiz.length} pytań wylosowanych z {pool} pytań z bazy
              egzaminacyjnej na ten temat. Przy każdym podejściu dostaniesz inny
              zestaw. Po każdej odpowiedzi zobaczysz, czy była dobra, a wynik
              zapisuje się w Twoich postępach.
            </p>
            <PracticeRunner
              key={quiz.map((q) => q.id).join("-")}
              questions={quiz}
              sectionId={lesson.practice}
              sectionName="Test"
              finish={
                <div className="flex flex-col gap-3 sm:flex-row">
                  <NewQuizButton />
                  {next ? (
                    <Link
                      href={`/panel/nauka/lekcje/${next.slug}`}
                      className="flex h-13 items-center justify-center rounded-full bg-gold-500 px-7 text-[16px] font-bold text-navy-950 hover:bg-gold-400"
                    >
                      Następna lekcja
                    </Link>
                  ) : (
                    <Link
                      href="/panel/nauka/lekcje"
                      className="flex h-13 items-center justify-center rounded-full bg-gold-500 px-7 text-[16px] font-bold text-navy-950 hover:bg-gold-400"
                    >
                      Wszystkie lekcje
                    </Link>
                  )}
                  {section && (
                    <Link
                      href={`/panel/nauka/dzialy/${section.id}`}
                      className="flex h-13 items-center justify-center rounded-full bg-white px-7 text-[16px] font-bold text-navy-950 ring-1 ring-navy-900/15 hover:ring-navy-900/35"
                    >
                      Więcej pytań z działu
                    </Link>
                  )}
                </div>
              }
            />
          </>
        )}
        {quiz.length === 0 && next && (
          <Link
            href={`/panel/nauka/lekcje/${next.slug}`}
            className="inline-flex h-13 items-center justify-center rounded-full bg-gold-500 px-7 text-[16px] font-bold text-navy-950 hover:bg-gold-400"
          >
            Następna lekcja
          </Link>
        )}
      </section>

      <section className="space-y-5">
        <SectionHeading n={num("w-skrocie")} title="W skrócie" id="w-skrocie" />
        <ul className="space-y-3 rounded-3xl bg-gold-100 p-5 sm:p-7">
          {lesson.summary.map((s) => (
            <li
              key={s}
              className="flex gap-3 text-[16px] leading-relaxed text-navy-950"
            >
              <span className="mt-[11px] h-[2px] w-3 shrink-0 bg-navy-950" />
              {s}
            </li>
          ))}
        </ul>
        {section && (
          <LawChips
            law={[
              {
                label: `Test z działu: ${section.name}`,
                href: `/panel/nauka/dzialy/${section.id}`,
              },
            ]}
          />
        )}
      </section>

      <nav className="flex justify-between gap-4 border-t border-navy-900/10 pt-6 text-[15px] font-semibold text-navy-800">
        {prev ? (
          <Link href={`/panel/nauka/lekcje/${prev.slug}`}>← {prev.title}</Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/panel/nauka/lekcje/${next.slug}`}
            className="text-right"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <p className="text-[13px] leading-relaxed text-slate-500">
        Filmy i zdjęcia: oficjalna baza pytań egzaminacyjnych Ministerstwa
        Infrastruktury. Omówienia i schematy: OSK Piotr Janiczek, na podstawie
        ustawy Prawo o ruchu drogowym, rozporządzenia w sprawie znaków i
        sygnałów drogowych oraz rozporządzenia w sprawie egzaminowania.
      </p>
    </div>
  );
}
