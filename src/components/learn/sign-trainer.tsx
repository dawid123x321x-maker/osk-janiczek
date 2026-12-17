"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SignImage } from "@/components/learn/sign-image";
import { cn } from "@/lib/utils";

export type TrainerSign = {
  code: string;
  group: string;
  name: string;
  quoted: boolean;
  hint: string;
};
type Group = { id: string; name: string; short: string };
type Marks = Record<string, "known" | "again">;

const STORAGE_KEY = "osk-sign-trainer-v1";
/** A card marked "again" comes back after this many other cards. */
const AGAIN_GAP = 4;

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function readMarks(): Marks {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Marks) : {};
  } catch {
    return {};
  }
}

export function SignTrainer({
  signs,
  groups,
}: {
  signs: TrainerSign[];
  groups: Group[];
}) {
  const [group, setGroup] = useState("all");
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [marks, setMarks] = useState<Marks>({});
  const [queue, setQueue] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [seen, setSeen] = useState(0);
  const [ready, setReady] = useState(false);

  const byCode = useMemo(() => new Map(signs.map((s) => [s.code, s])), [signs]);
  const pool = useMemo(
    () => signs.filter((s) => group === "all" || s.group === group),
    [signs, group],
  );
  const known = pool.filter((s) => marks[s.code] === "known").length;

  const start = useCallback(
    (m: Marks) => {
      const list = pool.filter((s) => !onlyUnknown || m[s.code] !== "known");
      setQueue(shuffle(list.map((s) => s.code)));
      setRevealed(false);
      setSeen(0);
    },
    [pool, onlyUnknown],
  );

  useEffect(() => {
    const m = readMarks();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- marks live in localStorage, read once on mount
    setMarks(m);
    start(m);
    setReady(true);
    // Restart only when the scope changes, not after each answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group, onlyUnknown]);

  function answer(result: "known" | "again") {
    const code = queue[0];
    const next = { ...marks, [code]: result };
    setMarks(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode: progress just isn't kept.
    }
    const rest = queue.slice(1);
    if (result === "again")
      rest.splice(Math.min(AGAIN_GAP, rest.length), 0, code);
    setQueue(rest);
    setRevealed(false);
    setSeen((n) => n + 1);
  }

  function reset() {
    const cleared = { ...marks };
    for (const s of pool) delete cleared[s.code];
    setMarks(cleared);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleared));
    } catch {}
    start(cleared);
  }

  const current = queue[0] ? byCode.get(queue[0]) : undefined;

  return (
    <div className="space-y-6">
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[{ id: "all", short: "Wszystkie" }, ...groups].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            aria-pressed={g.id === group}
            className={cn(
              "inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-semibold transition",
              g.id === group
                ? "bg-navy-900 text-white"
                : "bg-white text-navy-900 ring-1 ring-navy-900/15 ring-inset hover:bg-navy-900/5",
            )}
          >
            {g.short}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 sm:flex-1">
          <p className="text-[14px] text-slate-600">
            Opanowane:{" "}
            <span className="font-semibold text-navy-950 tabular">
              {ready ? known : 0} z {pool.length}
            </span>
          </p>
          <div className="mt-2 h-1.5 max-w-sm overflow-hidden rounded-full bg-navy-900/10">
            <div
              className="h-full rounded-full bg-gold-400 transition-[width]"
              style={{
                width: `${pool.length && ready ? (known / pool.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-semibold text-navy-900">
          <input
            type="checkbox"
            checked={onlyUnknown}
            onChange={(e) => setOnlyUnknown(e.target.checked)}
            className="size-4 accent-navy-900"
          />
          Tylko te, których jeszcze nie znam
        </label>
      </div>

      {!ready ? (
        <div className="h-[420px] rounded-3xl bg-white ring-1 ring-navy-900/10" />
      ) : current ? (
        <div className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-8">
          <div className="flex items-center justify-between text-[13px] font-semibold text-slate-500">
            <span>
              Karta <span className="tabular">{seen + 1}</span>
            </span>
            <span className="tabular">zostało {queue.length}</span>
          </div>

          <div className="mx-auto mt-4 flex h-44 w-full max-w-[280px] items-center justify-center sm:h-56">
            <SignImage
              code={current.code}
              image
              className="aspect-auto h-auto max-h-full w-auto max-w-full"
            />
          </div>

          {!revealed ? (
            <div className="mt-6 text-center">
              <p className="text-[16px] text-navy-950">
                Co oznacza ten znak? Odpowiedz w myślach.
              </p>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-navy-900 px-6 text-[16px] font-semibold text-white transition hover:bg-navy-800 sm:w-auto"
              >
                Pokaż odpowiedź
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <p className="text-[13px] font-bold text-navy-700 tabular">
                {current.code}
              </p>
              <p className="mt-1 font-display text-[22px] leading-snug font-extrabold text-navy-950">
                {current.quoted ? `„${current.name}”` : current.name}
              </p>
              {current.hint && (
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  {current.hint}
                </p>
              )}
              <Link
                href={`/panel/nauka/znaki/${current.code}`}
                className="mt-3 inline-block text-[14px] font-semibold text-navy-700 hover:text-navy-950"
              >
                Pełne znaczenie z przepisów →
              </Link>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => answer("again")}
                  className="h-12 rounded-2xl bg-white text-[15px] font-semibold text-navy-950 ring-1 ring-navy-900/20 transition hover:bg-navy-900/5"
                >
                  Jeszcze nie
                </button>
                <button
                  type="button"
                  onClick={() => answer("known")}
                  className="h-12 rounded-2xl bg-gold-400 text-[15px] font-semibold text-navy-950 transition hover:bg-gold-500"
                >
                  Znam
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-white p-6 text-center ring-1 ring-navy-900/10 sm:p-10">
          <p className="font-display text-[22px] font-extrabold text-navy-950">
            {pool.length === 0
              ? "Brak znaków w tej grupie"
              : "Wszystkie karty z tej grupy przerobione"}
          </p>
          <p className="mt-2 text-[15px] text-slate-600">
            Znasz {known} z {pool.length}. Możesz przejść całą grupę jeszcze raz
            albo wybrać inną.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => start(marks)}
              className="h-12 rounded-2xl bg-navy-900 px-6 text-[15px] font-semibold text-white hover:bg-navy-800"
            >
              Jeszcze raz
            </button>
            <button
              type="button"
              onClick={reset}
              className="h-12 rounded-2xl bg-white px-6 text-[15px] font-semibold text-navy-950 ring-1 ring-navy-900/20 hover:bg-navy-900/5"
            >
              Wyczyść postęp w tej grupie
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
