import Link from "next/link";
import { importExplanations } from "@/app/actions/explanations";
import { ExplanationForm } from "@/components/app/explanation-form";
import { FilterTabs } from "@/components/app/filter-tabs";
import { PageTitle } from "@/components/app/page-title";
import { SaveForm } from "@/components/app/save-form";
import { requireAdmin } from "@/lib/auth";
import { toExam, type Row } from "@/lib/exam/questions";
import { SECTIONS } from "@/lib/learn/sections";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/session";

const PAGE = 10;
const FILTERS = {
  sprawdz: "Do sprawdzenia",
  czeka: "Czeka na zatwierdzenie",
  zatwierdzone: "Zatwierdzone",
} as const;
type Filter = keyof typeof FILTERS;

const label = (c: string) => (c === "T" ? "Tak" : c === "N" ? "Nie" : c);

export default async function ExplanationsPage({
  searchParams,
}: {
  searchParams: Promise<{ f?: string; s?: number; dzial?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const f: Filter = sp.f && sp.f in FILTERS ? (sp.f as Filter) : "sprawdz";
  const page = Math.max(0, Number(sp.s) || 0);
  const section = SECTIONS.some((x) => x.id === sp.dzial)
    ? sp.dzial
    : undefined;
  // The "to check" notes are internal: read with the server key after the admin check above.
  const supabase = createAdminClient() ?? (await createSessionClient())!;

  const base = () =>
    supabase
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true)
      .not("explanation", "is", null);
  const [toCheck, waiting, approved, none] = await Promise.all([
    base()
      .eq("explanation_reviewed", false)
      .not("explanation_note", "is", null),
    base().eq("explanation_reviewed", false),
    base().eq("explanation_reviewed", true),
    supabase
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true)
      .is("explanation", null),
  ]);

  const filters: Record<string, string | boolean> = {
    is_active: true,
    explanation_reviewed: f === "zatwierdzone",
  };
  if (section) filters.section = section;
  const { data, count } = await supabase
    .from("questions")
    .select(
      "id, text, answer_a, answer_b, answer_c, correct, type, scope, points, media, media_kind, section, explanation, explanation_source, explanation_note, explanation_reviewed",
      { count: "exact" },
    )
    .match(filters)
    .not("explanation", "is", null)
    .not(f === "sprawdz" ? "explanation_note" : "id", "is", null)
    .order("id")
    .range(page * PAGE, page * PAGE + PAGE - 1);
  const rows = data as
    | (Row & {
        section: string | null;
        explanation: string | null;
        explanation_source: string | null;
        explanation_note: string | null;
        explanation_reviewed: boolean;
      })[]
    | null;
  const total = count ?? 0;
  const href = (o: { f?: Filter; s?: number; dzial?: string | null }) => {
    const p = new URLSearchParams();
    p.set("f", o.f ?? f);
    const d = o.dzial === null ? undefined : (o.dzial ?? section);
    if (d) p.set("dzial", d);
    if (o.s) p.set("s", String(o.s));
    return `/admin/wyjasnienia?${p}`;
  };

  return (
    <div className="space-y-8">
      <PageTitle
        title="Wyjaśnienia do pytań"
        lead="Kursant widzi wyjaśnienie po odpowiedzi w teście z działu, ale tylko wtedy, gdy jest zatwierdzone. Najpierw przejrzyj pytania z dopiskiem „do sprawdzenia”."
      />
      <FilterTabs
        current={f}
        items={[
          {
            value: "sprawdz",
            label: FILTERS.sprawdz,
            href: href({ f: "sprawdz", s: 0 }),
            count: toCheck.count ?? 0,
          },
          {
            value: "czeka",
            label: FILTERS.czeka,
            href: href({ f: "czeka", s: 0 }),
            count: waiting.count ?? 0,
          },
          {
            value: "zatwierdzone",
            label: FILTERS.zatwierdzone,
            href: href({ f: "zatwierdzone", s: 0 }),
            count: approved.count ?? 0,
          },
        ]}
      />
      <nav
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
        aria-label="Dział"
      >
        <Link
          href={href({ dzial: null, s: 0 })}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${!section ? "bg-navy-950 text-white" : "bg-white text-navy-800 ring-1 ring-navy-900/15"}`}
        >
          Wszystkie działy
        </Link>
        {SECTIONS.map((x) => (
          <Link
            key={x.id}
            href={href({ dzial: x.id, s: 0 })}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${section === x.id ? "bg-navy-950 text-white" : "bg-white text-navy-800 ring-1 ring-navy-900/15"}`}
          >
            {x.name}
          </Link>
        ))}
      </nav>

      {(rows ?? []).length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-slate-600 ring-1 ring-navy-900/10">
          Brak wyjaśnień w tym widoku.
        </p>
      ) : (
        <ul className="space-y-6">
          {(rows ?? []).map((r) => {
            const ex = toExam(r);
            return (
              <li
                key={r.id}
                className="grid gap-5 overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
              >
                <div className="space-y-3 p-5 sm:p-6">
                  {ex.media &&
                    (ex.media.kind === "video" ? (
                      <video
                        src={ex.media.url}
                        poster={ex.media.poster ?? undefined}
                        muted
                        playsInline
                        controls
                        preload="none"
                        className="aspect-video w-full rounded-2xl bg-navy-950 object-contain"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element -- signed R2 link
                      <img
                        src={ex.media.url}
                        alt=""
                        loading="lazy"
                        className="aspect-video w-full rounded-2xl bg-navy-950 object-contain"
                      />
                    ))}
                  <p className="text-[13px] text-slate-500">
                    Nr {r.id},{" "}
                    {SECTIONS.find((x) => x.id === r.section)?.name ??
                      "bez działu"}
                  </p>
                  <p className="text-[16px] leading-snug font-semibold text-navy-950">
                    {r.text}
                  </p>
                  {ex.answers && (
                    <ul className="space-y-1 text-[14px] text-slate-700">
                      {(["A", "B", "C"] as const).map((c) => (
                        <li
                          key={c}
                          className={
                            c === r.correct
                              ? "font-semibold text-emerald-800"
                              : ""
                          }
                        >
                          {c}: {ex.answers![c]}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-[14px] font-semibold text-emerald-800">
                    Poprawna odpowiedź: {label(r.correct)}
                  </p>
                </div>
                <div className="space-y-3 border-t border-navy-900/10 p-5 sm:p-6 lg:border-t-0 lg:border-l">
                  {r.explanation_note && !r.explanation_reviewed && (
                    <p className="rounded-2xl bg-gold-500/15 px-4 py-3 text-[14px] text-navy-950">
                      <span className="font-semibold">Do sprawdzenia: </span>
                      {r.explanation_note}
                    </p>
                  )}
                  <ExplanationForm
                    id={r.id}
                    explanation={r.explanation ?? ""}
                    source={r.explanation_source ?? ""}
                    approved={r.explanation_reviewed}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {total > PAGE && (
        <nav className="flex items-center justify-between text-[15px] font-semibold text-navy-800">
          {page > 0 ? (
            <Link href={href({ s: page - 1 })}>← Poprzednie</Link>
          ) : (
            <span />
          )}
          <span className="text-[14px] font-normal text-slate-600">
            {page * PAGE + 1}–{Math.min(total, page * PAGE + PAGE)} z {total}
          </span>
          {(page + 1) * PAGE < total ? (
            <Link href={href({ s: page + 1 })}>Następne →</Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      <SaveForm
        action={async () => {
          "use server";
          return importExplanations();
        }}
        submitLabel="Wczytaj przygotowane wyjaśnienia"
        pendingLabel="Wczytuję…"
        className="max-w-2xl space-y-4 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8"
      >
        <h2 className="text-[18px] font-semibold text-navy-950">
          Przygotowane wyjaśnienia
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-600">
          Wczytuje wyjaśnienia przygotowane do pytań z oficjalnej bazy.
          Zatwierdzonych i poprawionych przez Ciebie nie nadpisuje. Pytań bez
          wyjaśnienia: {none.count ?? 0}.
        </p>
      </SaveForm>
    </div>
  );
}
