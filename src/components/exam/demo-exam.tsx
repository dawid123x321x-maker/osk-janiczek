"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { demoAnswers } from "@/app/actions/demo";
import { BrandMark } from "@/components/brand-mark";
import { EXAM, type Choice, type ExamQuestion, type ReviewQuestion } from "@/lib/exam/types";
import { ExamReview } from "./exam-review";
import { ExamRunner } from "./exam-runner";

const STALE_AFTER_MS = 35 * 60 * 1000;

type Stage = { name: "intro" } | { name: "exam"; startedAt: number } | { name: "result"; review: ReviewQuestion[] };

export function DemoExam({ questions, autoStart = false }: { questions: ExamQuestion[]; autoStart?: boolean }) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>(() =>
    autoStart && questions.length === 32 ? { name: "exam", startedAt: Date.now() } : { name: "intro" },
  );
  const given = useRef(new Map<number, Choice | null>());

  const submitAnswer = useCallback(
    async (idx: number, choice: Choice | null) => {
      given.current.set(questions[idx].id, choice);
    },
    [questions],
  );

  // Signed film links last about an hour from page load. After a long pause on the intro,
  // start on a freshly loaded page instead (new questions, fresh links).
  const loadedAt = useRef(0);
  useEffect(() => {
    loadedAt.current = Date.now();
    if (autoStart) window.history.replaceState(null, "", "/demo-egzaminu");
  }, [autoStart]);
  const start = () => {
    if (Date.now() - loadedAt.current > STALE_AFTER_MS) router.push("/demo-egzaminu?start=1");
    else setStage({ name: "exam", startedAt: Date.now() });
  };

  /** Grades on the client with answers from the server. Missing answers mean a failed call: the runner retries. */
  const finish = useCallback(async () => {
    const correct = await demoAnswers(questions.map((q) => q.id));
    if (questions.some((q) => !correct[q.id])) return { ok: false };
    setStage({
      name: "result",
      review: questions.map((q) => ({ ...q, correct: correct[q.id], given: given.current.get(q.id) ?? null })),
    });
    window.scrollTo({ top: 0 });
    return { ok: true };
  }, [questions]);

  if (stage.name === "exam") {
    return (
      <ExamRunner label="Demo egzaminu" questions={questions} startIndex={0} startedAt={stage.startedAt} submitAnswer={submitAnswer} finish={finish} />
    );
  }

  return (
    <div className="min-h-dvh">
      <header className="bg-navy-950">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <BrandMark />
          <Link href="/zapisy" className="hidden h-10 items-center rounded-full bg-gold-500 px-5 text-[14px] font-bold text-navy-950 hover:bg-gold-400 sm:inline-flex">
            Zapisz się na kurs
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-5 py-8 sm:px-8 sm:py-12">
        {stage.name === "intro" ? <Intro count={questions.length} onStart={start} /> : <Result review={stage.review} />}
      </main>
    </div>
  );
}

function Intro({ count, onStart }: { count: number; onStart: () => void }) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-[32px] leading-tight font-extrabold text-navy-950 sm:text-[44px]">Darmowy egzamin próbny</h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-slate-600">
          Sprawdź, ile umiesz, zanim pójdziesz do WORD. Oficjalne pytania kat. B, ten sam czas i ta sama punktacja co na prawdziwym
          egzaminie. Bez zakładania konta.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-3">
        {[
          ["32 pytania", "20 podstawowych i 12 specjalistycznych"],
          ["25 minut", "z odmierzanym czasem na każde pytanie"],
          ["68 z 74 pkt", "tyle trzeba, żeby zdać"],
        ].map(([t, d]) => (
          <li key={t} className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10">
            <p className="text-[18px] font-bold text-navy-950">{t}</p>
            <p className="mt-1 text-[15px] text-slate-600">{d}</p>
          </li>
        ))}
      </ul>
      {count === 32 ? (
        <button
          type="button"
          onClick={onStart}
          className="h-14 w-full rounded-full bg-gold-500 px-8 text-[17px] font-bold text-navy-950 shadow-[inset_0_-2px_0_rgba(15,29,56,0.18)] hover:bg-gold-400 sm:w-auto"
        >
          Rozpocznij egzamin
        </button>
      ) : (
        <p className="rounded-2xl bg-white p-5 text-[15px] text-slate-600 ring-1 ring-navy-900/10">
          Egzamin próbny jest chwilowo niedostępny. Spróbuj za kilka minut.
        </p>
      )}
      <p className="text-[14px] leading-relaxed text-slate-600">
        Demo losuje pytania z wybranej puli. Kursanci OSK Piotr Janiczek mają w panelu całą oficjalną bazę, naukę po działach i wyjaśnienia
        każdej odpowiedzi. Pytania, filmy i zdjęcia: katalog pytań egzaminacyjnych Ministerstwa Infrastruktury.
      </p>
    </div>
  );
}

function Result({ review }: { review: ReviewQuestion[] }) {
  const score = review.reduce((s, q) => s + (q.given === q.correct ? q.points : 0), 0);
  const passed = score >= EXAM.passPoints;
  return (
    <div className="space-y-8">
      <section className={passed ? "rounded-3xl bg-navy-950 p-6 text-white sm:p-8" : "rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8"}>
        <p className={passed ? "text-[15px] text-gold-400" : "text-[15px] text-red-700"}>{passed ? "Wynik pozytywny" : "Wynik negatywny"}</p>
        <p className="mt-2 font-display text-[56px] leading-none font-extrabold tabular">
          {score}
          <span className={passed ? "text-[24px] text-white/60" : "text-[24px] text-slate-600"}> / {EXAM.maxPoints} pkt</span>
        </p>
        <p className={passed ? "mt-4 text-[15px] text-white/75" : "mt-4 text-[15px] text-slate-600"}>
          {passed ? "Tyle wystarczy, żeby zdać w WORD." : `Do zdania brakuje ${EXAM.passPoints - score} pkt.`}
        </p>
      </section>

      <ExamReview questions={review} />

      <section className="rounded-3xl bg-gold-100 p-6 sm:p-8">
        <h2 className="font-display text-[24px] font-extrabold text-navy-950">Chcesz wiedzieć, dlaczego tak, a nie inaczej?</h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-navy-900">
          W kursie masz całą oficjalną bazę, naukę dział po dziale, wyjaśnienie każdej odpowiedzi z przepisem i egzaminy próbne bez limitu.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/zapisy" className="inline-flex h-13 items-center justify-center rounded-full bg-navy-900 px-7 text-[16px] font-bold text-white hover:bg-navy-950">
            Zapisz się na kurs
          </Link>
          <a href="/demo-egzaminu" className="inline-flex h-13 items-center justify-center rounded-full px-7 text-[16px] font-semibold text-navy-900 ring-1 ring-navy-900/25 ring-inset hover:bg-white/50">
            Losuj nowy egzamin
          </a>
        </div>
      </section>
    </div>
  );
}
