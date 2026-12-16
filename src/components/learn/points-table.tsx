"use client";

import { useMemo, useState } from "react";
import type { PointsRow } from "@/lib/learn/points";
import { cn } from "@/lib/utils";

type Section = { id: string; name: string; short: string };

const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");

function splitLead(d: string): [string | null, string] {
  const i = d.lastIndexOf(": –");
  if (i === -1) return [null, d];
  return [d.slice(0, i + 1), d.slice(i + 3).trim()];
}

export function PointsTable({
  rows,
  sections,
}: {
  rows: PointsRow[];
  sections: Section[];
}) {
  const [section, setSection] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    return rows.filter(
      (r) =>
        (section === "all" || r.code.startsWith(section + " ")) &&
        words.every((w) => fold(r.description).includes(w)),
    );
  }, [rows, section, query]);

  const groups: { name: string; items: PointsRow[] }[] = [];
  for (const r of visible) {
    const last = groups.at(-1);
    if (last && last.name === r.section) last.items.push(r);
    else groups.push({ name: r.section, items: [r] });
  }

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Szukaj naruszenia</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj, np. „prędkości” albo „pieszemu”"
          className="h-12 w-full rounded-2xl bg-white px-4 text-[16px] text-navy-950 ring-1 ring-navy-900/15 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-navy-600"
        />
      </label>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[{ id: "all", short: "Wszystkie" }, ...sections].map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={cn(
              "inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-semibold transition",
              s.id === section
                ? "bg-navy-900 text-white"
                : "bg-white text-navy-900 ring-1 ring-navy-900/15 ring-inset hover:bg-navy-900/5",
            )}
          >
            {s.short}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <p className="text-[15px] text-slate-600">
          Nic nie znaleziono. Spróbuj innego słowa.
        </p>
      )}

      {groups.map((g) => (
        <section key={g.name}>
          <h2 className="text-[18px] font-bold text-navy-950">{g.name}</h2>
          <ul className="mt-3 divide-y divide-navy-900/10 overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
            {g.items.map((r) => {
              const [lead, item] = splitLead(r.description);
              return (
                <li
                  key={r.code}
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
                      kod {r.code}
                      {r.provision && <> · {r.provision}</>}
                    </p>
                  </div>
                  {r.points !== null ? (
                    <span className="shrink-0 text-right">
                      <span className="block font-display text-[22px] leading-none font-extrabold text-navy-950 tabular">
                        {r.points}
                      </span>
                      <span className="text-[12px] text-slate-600">
                        {r.points === 1
                          ? "punkt"
                          : r.points < 5
                            ? "punkty"
                            : "punktów"}
                      </span>
                    </span>
                  ) : (
                    <span className="max-w-[40%] text-right text-[13px] leading-snug text-navy-950">
                      {r.pointsText}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
