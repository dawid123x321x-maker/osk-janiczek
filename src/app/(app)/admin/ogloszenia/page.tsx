import { deleteAnnouncement, setAnnouncementPublished } from "@/app/actions/admin";
import { AnnouncementForm } from "@/components/app/announcement-form";
import { PageTitle } from "@/components/app/page-title";
import { audienceOptions, formatDate } from "@/lib/admin/labels";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

type Row = { id: string; title: string; body: string | null; audience: string; published: boolean; expires_on: string | null; created_at: string };

export default async function AnnouncementsPage() {
  await requireAdmin();
  const supabase = (await createSessionClient())!;
  const { data } = await supabase.from("announcements").select("*").order("created_at", { ascending: false }).limit(100);
  const rows = (data ?? []) as Row[];
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-8">
      <PageTitle title="Ogłoszenia" lead="Krótkie komunikaty, np. o nowym kursie albo zmianie godzin. Pokazują się na stronie głównej, w panelu kursanta albo w obu miejscach." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <AnnouncementForm />
        <section>
          <h2 className="mb-4 text-[18px] font-bold text-navy-950">Opublikowane i ukryte</h2>
          {rows.length === 0 ? (
            <p className="rounded-3xl bg-white p-8 text-center text-slate-600 ring-1 ring-navy-900/10">Nie ma jeszcze ogłoszeń.</p>
          ) : (
            <ul className="space-y-3">
              {rows.map((a) => {
                const expired = a.expires_on !== null && a.expires_on < today;
                const state = !a.published ? "Ukryte" : expired ? "Wygasło" : "Widoczne";
                return (
                  <li key={a.id} className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-[16px] font-bold text-navy-950">{a.title}</h3>
                      <span className={state === "Widoczne" ? "text-[13px] font-semibold text-emerald-800" : "text-[13px] font-semibold text-slate-600"}>{state}</span>
                    </div>
                    {a.body && <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-slate-600">{a.body}</p>}
                    <p className="mt-3 text-[13px] text-slate-600">
                      {audienceOptions.find((o) => o.value === a.audience)?.label}. Dodane {formatDate(a.created_at)}
                      {a.expires_on && `, widoczne do ${formatDate(a.expires_on)}`}.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <form action={setAnnouncementPublished}>
                        <input type="hidden" name="id" value={a.id} />
                        <input type="hidden" name="published" value={String(!a.published)} />
                        <button className="h-9 rounded-full px-4 text-[14px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5">
                          {a.published ? "Ukryj" : "Pokaż ponownie"}
                        </button>
                      </form>
                      <form action={deleteAnnouncement}>
                        <input type="hidden" name="id" value={a.id} />
                        <button className="h-9 rounded-full px-4 text-[14px] font-semibold text-red-800 hover:bg-red-50">Usuń</button>
                      </form>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
