"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SignImage } from "@/components/learn/sign-image";
import { cn } from "@/lib/utils";

type Item = { code: string; group: string; name: string; image: boolean };
type Group = { id: string; name: string; short: string };

const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");

export function SignAtlas({
  signs,
  groups,
}: {
  signs: Item[];
  groups: Group[];
}) {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = fold(query.trim());
    return signs.filter(
      (s) =>
        (group === "all" || s.group === group) &&
        (!q ||
          fold(s.name).includes(q) ||
          fold(s.code).includes(q.replace(/\s/g, ""))),
    );
  }, [signs, group, query]);

  const sections = groups
    .map((g) => ({ ...g, items: visible.filter((s) => s.group === g.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Szukaj znaku</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj po nazwie lub symbolu, np. „stop” albo B-20"
          className="h-12 w-full rounded-2xl bg-white px-4 text-[16px] text-navy-950 ring-1 ring-navy-900/15 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-navy-600"
        />
      </label>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[{ id: "all", short: "Wszystkie" }, ...groups].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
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

      {sections.length === 0 && (
        <p className="text-[15px] text-slate-600">
          Nie znaleziono znaku. Spróbuj innego słowa.
        </p>
      )}

      {sections.map((g) => (
        <section key={g.id}>
          <h2 className="text-[18px] font-bold text-navy-950">
            {g.name}{" "}
            <span className="font-medium text-slate-500 tabular">
              {g.items.length}
            </span>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {g.items.map((s) => (
              <li key={s.code}>
                <Link
                  href={`/panel/nauka/znaki/${s.code}`}
                  className="flex h-full flex-col items-center gap-3 rounded-3xl bg-white p-4 text-center ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-5"
                >
                  <SignImage
                    code={s.code}
                    image={s.image}
                    className="w-20 sm:w-24"
                  />
                  <span>
                    <span className="block text-[13px] font-bold text-navy-800 tabular">
                      {s.code}
                    </span>
                    <span className="mt-0.5 block text-[14px] leading-snug text-navy-950">
                      {s.name}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
