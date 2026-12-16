import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { requireAdmin } from "@/lib/auth";
import { formatPln, getOffer } from "@/lib/offer";
import { createSessionClient } from "@/lib/supabase/session";

export default async function AdminHome() {
  const user = await requireAdmin();
  const supabase = (await createSessionClient())!;
  const [newEnrollments, activeStudents, offer] = await Promise.all([
    supabase.from("enrollments").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student").eq("is_active", true),
    getOffer(),
  ]);
  const keyMissing = !process.env.SUPABASE_SECRET_KEY;

  const tiles = [
    {
      href: "/admin/zgloszenia?status=new",
      value: String(newEnrollments.count ?? 0),
      label: "nowych zgłoszeń z formularza",
      cta: "Zobacz zgłoszenia",
    },
    {
      href: "/admin/kursanci",
      value: String(activeStudents.count ?? 0),
      label: "kursantów z aktywnym dostępem",
      cta: "Lista kursantów",
    },
    {
      href: "/admin/oferta",
      value: offer.pricePln === null ? "brak" : formatPln(offer.pricePln),
      label: "cena kursu na stronie",
      cta: "Zmień cenę",
    },
  ];

  return (
    <div className="space-y-10">
      <PageTitle title={`Dzień dobry, ${user.firstName || "administratorze"}`} lead="Najważniejsze sprawy w jednym miejscu." />

      {keyMissing && (
        <p className="rounded-2xl bg-gold-100 px-5 py-4 text-[15px] leading-relaxed text-navy-950">
          Zakładanie kont kursantów nie działa, bo w ustawieniach Vercela brakuje klucza SUPABASE_SECRET_KEY. Pozostałe
          funkcje działają normalnie.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {tiles.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 transition hover:ring-navy-900/25"
          >
            <span className="font-display block text-[40px] leading-none font-extrabold text-navy-950 tabular">{t.value}</span>
            <span className="mt-2 block text-[15px] text-slate-600">{t.label}</span>
            <span className="mt-6 block text-[15px] font-semibold text-navy-800 group-hover:underline">{t.cta}</span>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/kursanci/nowy" className="inline-flex h-11 items-center rounded-full bg-navy-800 px-5 text-[15px] font-semibold text-white hover:bg-navy-900">
          Dodaj kursanta
        </Link>
        <Link href="/admin/ogloszenia" className="inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5">
          Dodaj ogłoszenie
        </Link>
      </div>
    </div>
  );
}
