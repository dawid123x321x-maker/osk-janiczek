import Link from "next/link";
import { formatDate } from "@/lib/admin/labels";
import { ReadinessCard } from "@/components/progress/readiness-card";
import { requireUser } from "@/lib/auth";
import { sectionStats } from "@/lib/learn/practice";
import { computeReadiness } from "@/lib/learn/readiness";
import { SECTIONS } from "@/lib/learn/sections";
import { createSessionClient } from "@/lib/supabase/session";

export default async function StudentHome() {
  const user = await requireUser();
  const supabase = (await createSessionClient())!;
  const [{ data: announcements }, { data: attempts }, stats] = await Promise.all([
    supabase
      .from("announcements")
      .select("id, title, body, created_at")
      .in("audience", ["students", "both"])
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("exam_attempts")
      .select("score, passed")
      .not("finished_at", "is", null)
      .eq("user_id", user.id)
      .order("finished_at", { ascending: false })
      .limit(20),
    sectionStats(supabase, user.id),
  ]);
  const readiness = computeReadiness({
    attempts: (attempts ?? []) as { score: number; passed: boolean }[],
    sections: SECTIONS.map((s) => ({ ...s, mastered: stats.get(s.id)?.mastered ?? 0 })),
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-[30px] leading-tight font-extrabold tracking-[-0.01em] text-navy-950 sm:text-[38px]">
          Cześć, {user.firstName}
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-slate-600">
          Tu uczysz się teorii na oficjalnej bazie pytań. Ćwicz pytania z
          działów, zdawaj egzaminy próbne i sprawdzaj, co jeszcze wymaga
          powtórki.
        </p>
      </div>

      <ReadinessCard readiness={readiness} compact />

      <Link
        href="/panel/egzamin"
        className="group flex items-center justify-between gap-4 rounded-3xl bg-navy-950 p-6 text-white transition hover:bg-navy-900 sm:p-8"
      >
        <span>
          <span className="block font-display text-[24px] font-extrabold">
            Egzamin próbny
          </span>
          <span className="mt-1 block text-[15px] text-white/70">
            32 pytania, 25 minut, liczony jak w WORD
          </span>
        </span>
        <span className="rounded-full bg-gold-500 px-5 py-2.5 text-[15px] font-bold text-navy-950 group-hover:bg-gold-400">
          Zacznij
        </span>
      </Link>

      <Link
        href="/panel/nauka"
        className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-8"
      >
        <span>
          <span className="block font-display text-[24px] font-extrabold text-navy-950">
            Nauka
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            Testy z działów, atlas znaków, mandaty i punkty karne
          </span>
        </span>
        <span className="text-[22px] text-navy-700 transition group-hover:translate-x-1">
          →
        </span>
      </Link>

      <Link
        href="/panel/postepy"
        className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 transition hover:ring-navy-900/30 sm:p-8"
      >
        <span>
          <span className="block font-display text-[24px] font-extrabold text-navy-950">
            Moje postępy
          </span>
          <span className="mt-1 block text-[15px] text-slate-600">
            Wyniki egzaminów próbnych i najsłabsze działy
          </span>
        </span>
        <span className="text-[22px] text-navy-700 transition group-hover:translate-x-1">
          →
        </span>
      </Link>

      {user.role === "admin" && (
        <Link
          href="/admin"
          className="inline-flex h-11 items-center rounded-full bg-navy-800 px-5 text-[15px] font-semibold text-white hover:bg-navy-900"
        >
          Przejdź do panelu administratora
        </Link>
      )}

      <section>
        <h2 className="text-[18px] font-bold text-navy-950">
          Ogłoszenia ośrodka
        </h2>
        {announcements && announcements.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {announcements.map((a) => (
              <li
                key={a.id}
                className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-6"
              >
                <p className="text-[13px] text-slate-600">
                  {formatDate(a.created_at)}
                </p>
                <h3 className="mt-1 text-[17px] font-bold text-navy-950">
                  {a.title}
                </h3>
                {a.body && (
                  <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-slate-600">
                    {a.body}
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[15px] text-slate-600">
            Na razie brak ogłoszeń.
          </p>
        )}
      </section>
    </div>
  );
}
