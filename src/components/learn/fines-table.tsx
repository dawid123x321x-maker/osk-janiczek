"use client";

import { useMemo, useState } from "react";
import type { Fine } from "@/lib/learn/fines";
import { cn } from "@/lib/utils";

type Part = { id: string; name: string; short: string };

const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
const zl = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

function Amount({ f }: { f: Fine }) {
  if (f.amount !== null) {
    return (
      <span className="text-right">
        <span className="block font-display text-[20px] font-extrabold whitespace-nowrap text-navy-950 tabular">
          {zl(f.amount)}
        </span>
        {f.repeatAmount !== null && (
          <span className="block text-[13px] whitespace-nowrap text-slate-600 tabular">
            ponownie {zl(f.repeatAmount)}
          </span>
        )}
      </span>
    );
  }
  return (
    <span className="max-w-[45%] text-right text-[14px] leading-snug font-semibold text-navy-950">
      {f.fine.replace(/−/g, "–")} zł
    </span>
  );
}

export function FinesTable({ fines, parts }: { fines: Fine[]; parts: Part[] }) {
  const [part, setPart] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    return fines.filter(
      (f) =>
        (part === "all" || f.part.startsWith(part + ".")) &&
        words.every((w) => fold(f.description).includes(w)),
    );
  }, [fines, part, query]);

  const groups: {
    key: string;
    part: string;
    subpart: string | null;
    items: Fine[];
  }[] = [];
  for (const f of visible) {
    const key = f.part + "|" + (f.subpart ?? "");
    const last = groups.at(-1);
    if (last && last.key === key) last.items.push(f);
    else groups.push({ key, part: f.part, subpart: f.subpart, items: [f] });
  }

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Szukaj wykroczenia</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj, np. „prędkości”, „pieszemu”, „telefonu”"
          className="h-12 w-full rounded-2xl bg-white px-4 text-[16px] text-navy-950 ring-1 ring-navy-900/15 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-navy-600"
        />
      </label>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[{ id: "all", short: "Wszystkie" }, ...parts].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPart(p.id)}
            className={cn(
              "inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-semibold transition",
              p.id === part
                ? "bg-navy-900 text-white"
                : "bg-white text-navy-900 ring-1 ring-navy-900/15 ring-inset hover:bg-navy-900/5",
            )}
          >
            {p.short}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <p className="text-[15px] text-slate-600">
          Nic nie znaleziono. Spróbuj innego słowa.
        </p>
      )}

      {groups.map((g, i) => (
        <section key={g.key + i}>
          {(i === 0 || groups[i - 1].part !== g.part) && (
            <h2 className="text-[18px] font-bold text-navy-950">{g.part}</h2>
          )}
          {g.subpart && (
            <h3 className="mt-2 text-[15px] font-semibold text-navy-700">
              {g.subpart}
            </h3>
          )}
          <ul className="mt-3 divide-y divide-navy-900/10 overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
            {g.items.map((f) => {
              const [lead, item] = splitLead(f.description);
              return (
                <li
                  key={f.lp}
                  className="flex items-start justify-between gap-4 p-4 sm:p-5"
                >
                  <div className="min-w-0">
                    {lead && (
                      <p className="text-[13px] leading-snug text-slate-600">
                        {lead}
                      </p>
                    )}
                    <p className="text-[15px] leading-snug text-navy-950">
                      {item}
                    </p>
                    <p className="mt-1.5 text-[12px] text-slate-500">
                      lp. {f.lp}
                      {f.provision && <> · {f.provision}</>}
                    </p>
                  </div>
                  <Amount f={f} />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** "Przekroczenie dopuszczalnej prędkości: o 31–40 km/h" -> lead + item, so long shared headings stay quiet. */
function splitLead(d: string): [string | null, string] {
  const i = d.lastIndexOf(": ");
  if (i === -1) return [null, d];
  return [d.slice(0, i + 1), d.slice(i + 2)];
}
