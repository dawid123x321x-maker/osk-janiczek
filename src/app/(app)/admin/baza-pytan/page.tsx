import { importQuestions } from "@/app/actions/questions";
import { PageTitle } from "@/components/app/page-title";
import { SaveForm } from "@/components/app/save-form";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

async function stats() {
  const supabase = (await createSessionClient())!;
  const count = async (build: (q: ReturnType<typeof base>) => ReturnType<typeof base>) => (await build(base())).count ?? 0;
  const base = () => supabase.from("questions").select("id", { count: "exact", head: true }).eq("is_active", true);
  const [all, basic, specialist, media, latest] = await Promise.all([
    count((q) => q),
    count((q) => q.eq("scope", "basic")),
    count((q) => q.eq("scope", "specialist")),
    count((q) => q.not("media", "is", null)),
    supabase.from("questions").select("catalog, updated_at").order("updated_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  return { all, basic, specialist, media, catalog: latest.data?.catalog ?? null };
}

export default async function QuestionBankPage() {
  await requireAdmin();
  const s = await stats();

  return (
    <div className="space-y-8">
      <PageTitle
        title="Baza pytań"
        lead="Oficjalne pytania egzaminacyjne kat. B z katalogu Ministerstwa Infrastruktury. Treść i odpowiedzi są przepisane 1:1."
      />
      <dl className="grid gap-4 sm:grid-cols-4">
        {[
          ["Pytań w bazie", s.all],
          ["Podstawowych", s.basic],
          ["Specjalistycznych", s.specialist],
          ["Z filmem lub zdjęciem", s.media],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10">
            <dd className="font-display text-[34px] leading-none font-extrabold text-navy-950 tabular">{value}</dd>
            <dt className="mt-2 text-[14px] text-slate-600">{label}</dt>
          </div>
        ))}
      </dl>
      <SaveForm
        action={async () => {
          "use server";
          return importQuestions();
        }}
        submitLabel={s.all ? "Wczytaj katalog ponownie" : "Wczytaj pytania"}
        pendingLabel="Wczytuję pytania…"
        className="max-w-2xl space-y-4 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8"
      >
        <h2 className="text-[18px] font-semibold text-navy-950">Katalog {s.catalog ?? "072026"}</h2>
        <p className="text-[15px] leading-relaxed text-slate-600">
          Wczytanie trwa kilkanaście sekund. Ponowne wczytanie nadpisuje pytania tym samym tekstem, postępy kursantów zostają.
          Gdy ministerstwo opublikuje nowy katalog, przygotujemy nową wersję pliku i wystarczy kliknąć ten przycisk.
        </p>
      </SaveForm>
    </div>
  );
}
