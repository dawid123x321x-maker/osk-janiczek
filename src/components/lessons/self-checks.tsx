"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { SelfCheck } from "@/lib/learn/lesson-types";

const LETTERS = ["A", "B", "C", "D"];

function Check({ c, n }: { c: SelfCheck; n: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  return (
    <li className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6">
      <p className="text-[13px] font-bold tracking-[0.08em] text-navy-700 uppercase">
        Pytanie {n}
      </p>
      <p className="mt-2 font-display text-[18px] leading-snug font-extrabold text-navy-950">
        {c.q}
      </p>
      <ul className="mt-4 space-y-2">
        {c.options.map((o, k) => {
          const right = done && k === c.correct;
          const wrong = done && k === picked && k !== c.correct;
          return (
            <li key={o}>
              <button
                type="button"
                disabled={done}
                onClick={() => setPicked(k)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl px-4 py-3 text-left text-[16px] leading-snug ring-1 transition",
                  !done &&
                    "bg-white text-navy-950 ring-navy-900/15 hover:ring-navy-900/40",
                  done &&
                    !right &&
                    !wrong &&
                    "bg-white text-slate-600 ring-navy-900/10",
                  right && "bg-[#e6f4ee] text-navy-950 ring-[#0e7c66]",
                  wrong && "bg-[#fbe9e8] text-navy-950 ring-[#c8102e]",
                )}
              >
                <span className="font-display font-extrabold text-navy-700">
                  {LETTERS[k]}
                </span>
                <span>{o}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {done && (
        <p
          className="mt-4 text-[15px] leading-relaxed text-navy-950"
          aria-live="polite"
        >
          <span
            className={cn(
              "font-bold",
              picked === c.correct ? "text-[#0e7c66]" : "text-[#c8102e]",
            )}
          >
            {picked === c.correct
              ? "Dobrze. "
              : `Poprawna odpowiedź: ${LETTERS[c.correct]}. `}
          </span>
          {c.why}
        </p>
      )}
    </li>
  );
}

/** Own questions on the practical exam; answers are checked in the browser and not saved. */
export function SelfChecks({ checks }: { checks: SelfCheck[] }) {
  return (
    <ol className="space-y-4">
      {checks.map((c, k) => (
        <Check key={c.q} c={c} n={k + 1} />
      ))}
    </ol>
  );
}
