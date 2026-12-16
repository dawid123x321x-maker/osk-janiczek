"use client";

import Link from "next/link";
import { useState } from "react";
import type { Choice, ExamQuestion } from "@/lib/exam/types";
import type { LawRef } from "@/lib/learn/lesson-types";
import { cn } from "@/lib/utils";

const label = (c: Choice) => (c === "T" ? "Tak" : c === "N" ? "Nie" : c);

/** Worked example from the official bank: watch, answer, then read our commentary. */
export function ExampleCard({
  n,
  question: q,
  correct,
  watch,
  commentary,
  law,
}: {
  n: number;
  question: ExamQuestion;
  correct: Choice;
  watch: string;
  commentary: string;
  law: LawRef[];
}) {
  const [given, setGiven] = useState<Choice | null>(null);
  const [revealed, setRevealed] = useState(false);
  const choices: Choice[] = q.answers ? ["A", "B", "C"] : ["T", "N"];
  const shown = given !== null || revealed;

  return (
    <article className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
      <div className="flex items-center justify-between gap-3 border-b border-navy-900/10 px-5 py-3 sm:px-6">
        <p className="shrink-0 font-display text-[15px] font-extrabold whitespace-nowrap text-navy-950">
          Przykład {n}
        </p>
        <p className="text-right text-[13px] text-slate-500 tabular">
          pytanie nr {q.id} z bazy egzaminacyjnej
        </p>
      </div>
      {q.media ? (
        q.media.kind === "video" ? (
          <video
            src={q.media.url}
            poster={q.media.poster ?? undefined}
            muted
            playsInline
            controls
            preload="none"
            className="aspect-video w-full bg-navy-950 object-contain"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- signed R2 link
          <img
            src={q.media.url}
            alt=""
            loading="lazy"
            className="aspect-video w-full bg-navy-950 object-contain"
          />
        )
      ) : (
        <div className="grid aspect-video w-full place-items-center bg-navy-950 px-6 text-center text-[14px] text-white/60">
          Film z bazy pytań pojawi się po podłączeniu magazynu plików.
        </div>
      )}
      <div className="space-y-4 p-5 sm:p-6">
        <p className="rounded-2xl bg-gold-100 px-4 py-3 text-[15px] leading-relaxed text-navy-950">
          <span className="font-bold">Na co patrzeć: </span>
          {watch}
        </p>
        <h3 className="text-[18px] leading-snug font-semibold text-navy-950">
          {q.text}
        </h3>
        <div
          className={cn(q.answers ? "space-y-2" : "grid grid-cols-2 gap-3")}
        >
          {choices.map((c) => {
            const isCorrect = shown && c === correct;
            const isWrongPick = shown && c === given && c !== correct;
            return (
              <button
                key={c}
                type="button"
                disabled={shown}
                onClick={() => setGiven(c)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl px-4 text-left text-[16px] transition",
                  q.answers
                    ? "py-3.5"
                    : "h-14 items-center justify-center font-bold",
                  !shown &&
                    "bg-navy-100/50 text-navy-950 ring-1 ring-navy-900/10 hover:bg-navy-100 hover:ring-navy-900/30",
                  isCorrect &&
                    "bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600",
                  isWrongPick && "bg-red-50 text-red-950 ring-2 ring-red-600",
                  shown &&
                    !isCorrect &&
                    !isWrongPick &&
                    "bg-navy-100/30 text-slate-500",
                )}
              >
                <span className="font-bold">{label(c)}</span>
                {q.answers && (
                  <span className="flex-1">
                    {q.answers[c as "A" | "B" | "C"]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {!shown && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="text-[14px] font-semibold text-navy-700 underline-offset-4 hover:underline"
          >
            Pokaż odpowiedź i omówienie
          </button>
        )}
        {shown && (
          <div className="rounded-2xl bg-navy-100/40 p-4 sm:p-5">
            <p
              className={cn(
                "text-[16px] font-bold",
                given === null
                  ? "text-navy-950"
                  : given === correct
                    ? "text-emerald-800"
                    : "text-red-800",
              )}
            >
              {given === null
                ? `Odpowiedź: ${label(correct)}`
                : given === correct
                  ? `Dobrze, odpowiedź: ${label(correct)}`
                  : `Poprawna odpowiedź: ${label(correct)}`}
            </p>
            <p className="mt-2 text-[16px] leading-relaxed text-navy-950">
              {commentary}
            </p>
            {law.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {law.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <Link
                        href={l.href}
                        className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-navy-800 ring-1 ring-navy-900/15 hover:ring-navy-900/35"
                      >
                        {l.label} →
                      </Link>
                    ) : (
                      <span className="inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-navy-900/15">
                        {l.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
