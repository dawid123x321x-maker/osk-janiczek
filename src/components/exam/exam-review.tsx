"use client";

import { useState } from "react";
import { Explanation } from "@/components/learn/explanation";
import { cn } from "@/lib/utils";
import type { Choice, QuestionHelp, ReviewQuestion } from "@/lib/exam/types";

const label = (c: Choice | null) => (c === null ? "brak odpowiedzi" : c === "T" ? "Tak" : c === "N" ? "Nie" : c);

function status(q: ReviewQuestion) {
  if (q.given === null) return "none" as const;
  return q.given === q.correct ? ("ok" as const) : ("bad" as const);
}

const tone = {
  ok: "bg-emerald-600 text-white",
  bad: "bg-red-600 text-white",
  none: "bg-white text-slate-600 ring-1 ring-inset ring-navy-900/20",
};

/** Colored grid of all 32 questions plus the selected question with the correct answer and, in the panel, its explanation. */
export function ExamReview({ questions, help }: { questions: ReviewQuestion[]; help?: Record<number, QuestionHelp> }) {
  const firstWrong = questions.findIndex((q) => status(q) !== "ok");
  const [sel, setSel] = useState(firstWrong === -1 ? 0 : firstWrong);
  const q = questions[sel];

  const grid = (from: number, to: number, title: string) => (
    <div>
      <p className="mb-2 text-[13px] font-medium text-slate-600">{title}</p>
      <div className="grid max-w-[480px] grid-cols-10 gap-1.5 sm:gap-2">
        {questions.slice(from, to).map((x, i) => {
          const n = from + i;
          return (
            <button
              key={x.id}
              type="button"
              onClick={() => setSel(n)}
              aria-label={`Pytanie ${n + 1}: ${status(x) === "ok" ? "dobrze" : status(x) === "bad" ? "źle" : "bez odpowiedzi"}`}
              className={cn(
                "aspect-square rounded-lg text-[13px] font-bold tabular transition sm:text-[14px]",
                tone[status(x)],
                n === sel && "outline-2 outline-offset-2 outline-navy-950",
              )}
            >
              {n + 1}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="space-y-6">
      <div className="space-y-4 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[18px] font-bold text-navy-950">Twoje odpowiedzi</h2>
          <ul className="flex gap-4 text-[13px] text-slate-600">
            <li className="flex items-center gap-1.5"><span className="size-3 rounded bg-emerald-600" />dobrze</li>
            <li className="flex items-center gap-1.5"><span className="size-3 rounded bg-red-600" />źle</li>
            <li className="flex items-center gap-1.5"><span className="size-3 rounded ring-1 ring-navy-900/30 ring-inset" />brak</li>
          </ul>
        </div>
        {grid(0, 20, "Podstawowe")}
        {grid(20, 32, "Specjalistyczne")}
      </div>

      {q && (
        <article className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
          {q.media &&
            (q.media.kind === "video" ? (
              <video key={q.id} src={q.media.url} poster={q.media.poster ?? undefined} muted playsInline controls className="aspect-video w-full bg-navy-950 object-contain" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- signed R2 link
              <img src={q.media.url} alt="" className="aspect-video w-full bg-navy-950 object-contain" />
            ))}
          <div className="space-y-4 p-5 sm:p-6">
            <p className="text-[13px] text-slate-600">
              Pytanie {sel + 1} z 32, {q.points} pkt, nr {q.id} w oficjalnej bazie
            </p>
            <h3 className="text-[18px] leading-snug font-semibold text-navy-950">{q.text}</h3>
            <ul className="space-y-2">
              {(q.answers ? (["A", "B", "C"] as const) : (["T", "N"] as const)).map((c) => {
                const isCorrect = c === q.correct;
                const isGiven = c === q.given;
                return (
                  <li
                    key={c}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl px-4 py-3 text-[15px]",
                      isCorrect ? "bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600/40" : isGiven ? "bg-red-50 text-red-950 ring-1 ring-red-600/40" : "bg-navy-100/40 text-navy-950",
                    )}
                  >
                    <span className="font-bold">{label(c)}</span>
                    {q.answers && <span className="flex-1">{q.answers[c as "A" | "B" | "C"]}</span>}
                    <span className="ml-auto shrink-0 text-[13px] font-semibold">
                      {isCorrect && isGiven ? "Twoja, poprawna" : isCorrect ? "poprawna" : isGiven ? "Twoja odpowiedź" : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
            {q.given === null && <p className="text-[14px] text-slate-600">Na to pytanie nie udzielono odpowiedzi w czasie.</p>}
            {help?.[q.id] && <Help help={help[q.id]} />}
          </div>
          <div className="flex justify-between border-t border-navy-900/10 px-5 py-3 sm:px-6">
            <button type="button" disabled={sel === 0} onClick={() => setSel(sel - 1)} className="text-[15px] font-semibold text-navy-800 disabled:opacity-30">
              Poprzednie
            </button>
            <button type="button" disabled={sel === questions.length - 1} onClick={() => setSel(sel + 1)} className="text-[15px] font-semibold text-navy-800 disabled:opacity-30">
              Następne
            </button>
          </div>
        </article>
      )}
    </section>
  );
}

function Help({ help }: { help: QuestionHelp }) {
  return (
    <div className="rounded-2xl bg-navy-100/50 p-4">
      <h4 className="text-[15px] font-bold text-navy-950">Wyjaśnienie</h4>
      {!help.text && (
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
          Wyjaśnienie tego pytania jest jeszcze w przygotowaniu.
          {help.links.length > 0 && " Ten temat powtórzysz tutaj:"}
        </p>
      )}
      <Explanation text={help.text} source={help.source} links={help.links} />
    </div>
  );
}
