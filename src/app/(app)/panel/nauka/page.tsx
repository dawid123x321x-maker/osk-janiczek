import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { SignImage } from "@/components/learn/sign-image";
import { FINES } from "@/lib/learn/fines";
import { LESSONS } from "@/lib/learn/lessons";
import { POINTS } from "@/lib/learn/points";
import { SECTIONS } from "@/lib/learn/sections";
import { SIGNS } from "@/lib/learn/signs";

export const metadata: Metadata = { title: "Nauka" };

export default function LearnPage() {
  return (
    <div className="space-y-8">
      <Link
        href="/panel"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Panel
      </Link>
      <PageTitle
        title="Nauka"
        lead="Materiały oparte wyłącznie na obowiązujących przepisach. Kolejne działy dodajemy po kolei."
      />

      <Link
        href="/panel/nauka/dzialy"
        className="group flex items-center gap-5 rounded-3xl bg-navy-950 p-5 text-white transition hover:bg-navy-900 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-500 font-display text-[15px] font-extrabold text-navy-950 sm:size-14">
          {SECTIONS.length}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold">
            Testy z działów
          </span>
          <span className="mt-1 block text-[15px] text-white/70">
            {SECTIONS.reduce((n, s) => n + s.count, 0)} pytań z oficjalnej bazy
            w {SECTIONS.length} działach, z poprawną odpowiedzią od razu
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-gold-400 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>

      <Link
        href="/panel/nauka/lekcje"
        className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-500 font-display text-[15px] font-extrabold text-navy-950 sm:size-14">
          {LESSONS.length}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold text-navy-950">
            Kurs teorii
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            Cały program teorii kategorii B: znaki, pierwszeństwo, manewry,
            pierwsza pomoc i więcej, ze schematami i filmami z egzaminu
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>

      <Link
        href="/panel/nauka/przepisy"
        className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-950 font-display text-[15px] font-extrabold text-gold-400 sm:size-14">
          §
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold text-navy-950">
            Prawo o ruchu drogowym
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            Tekst najważniejszych artykułów, do których odsyłają wyjaśnienia
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>

      <Link
        href="/panel/nauka/znaki"
        className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
      >
        <span className="flex shrink-0 -space-x-3">
          {["A-7", "B-20", "D-1"].map((c) => (
            <SignImage
              key={c}
              code={c}
              image
              className="w-12 rounded-full bg-white p-1 ring-1 ring-navy-900/10 sm:w-14"
            />
          ))}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold text-navy-950">
            Atlas znaków
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            {SIGNS.length} znaków z opisem z rozporządzenia, wyszukiwarka po
            nazwie i symbolu
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>

      <Link
        href="/panel/nauka/mandaty"
        className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-950 font-display text-[15px] font-extrabold text-gold-400 sm:size-14">
          zł
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold text-navy-950">
            Taryfikator mandatów
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            {FINES.length} wykroczeń z kwotą mandatu i przepisem, z wyszukiwarką
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>

      <Link
        href="/panel/nauka/punkty"
        className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-7"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-950 font-display text-[15px] font-extrabold text-gold-400 sm:size-14">
          pkt
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[22px] font-extrabold text-navy-950">
            Punkty karne
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            {POINTS.length} naruszeń z liczbą punktów, wg rozporządzenia z 2026
            r.
          </span>
        </span>
        <span className="ml-auto hidden text-[22px] text-navy-700 transition group-hover:translate-x-1 sm:block">
          →
        </span>
      </Link>
    </div>
  );
}
