import Link from "next/link";
import { AccessSwitch } from "@/components/app/access-switch";
import { FilterTabs } from "@/components/app/filter-tabs";
import { PageTitle } from "@/components/app/page-title";
import { formatDate } from "@/lib/admin/labels";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

type Student = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  is_active: boolean;
  exam_date: string | null;
  created_at: string;
};

type Progress = {
  user_id: string;
  seen: number;
  mastered: number;
  exams: number;
  passed: number;
  last_score: number | null;
  last_activity: string | null;
};

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ dostep?: string }>;
}) {
  await requireAdmin();
  const requested = (await searchParams).dostep;
  const dostep =
    requested === "wylaczeni" || requested === "wszyscy"
      ? requested
      : "aktywni";
  const supabase = (await createSessionClient())!;
  const [{ data }, { data: progress }] = await Promise.all([
    supabase
      .from("profiles")
      .select(
        "id, first_name, last_name, email, phone, is_active, exam_date, created_at",
      )
      .eq("role", "student")
      .order("last_name", { ascending: true }),
    supabase.rpc("students_progress"),
  ]);
  const prog = new Map(
    ((progress ?? []) as Progress[]).map((p) => [p.user_id, p]),
  );
  const all = (data ?? []) as Student[];
  const rows = all.filter((s) =>
    dostep === "wszyscy"
      ? true
      : dostep === "wylaczeni"
        ? !s.is_active
        : s.is_active,
  );

  return (
    <div className="space-y-8">
      <PageTitle
        title="Kursanci"
        lead="Każdy kursant loguje się do panelu nauki swoim e-mailem. Przełącznikiem włączasz i wyłączasz dostęp, wyniki zostają zapisane."
        action={
          <Link
            href="/admin/kursanci/nowy"
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-navy-800 px-5 text-[15px] font-semibold text-white hover:bg-navy-900"
          >
            Dodaj kursanta
          </Link>
        }
      />
      <FilterTabs
        current={dostep}
        items={[
          {
            value: "aktywni",
            label: "Aktywni",
            href: "/admin/kursanci",
            count: all.filter((s) => s.is_active).length,
          },
          {
            value: "wylaczeni",
            label: "Wyłączeni",
            href: "/admin/kursanci?dostep=wylaczeni",
            count: all.filter((s) => !s.is_active).length,
          },
          {
            value: "wszyscy",
            label: "Wszyscy",
            href: "/admin/kursanci?dostep=wszyscy",
            count: all.length,
          },
        ]}
      />

      {rows.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-slate-600 ring-1 ring-navy-900/10">
          {all.length === 0
            ? "Nie ma jeszcze żadnego kursanta. Dodaj pierwszego przyciskiem powyżej."
            : "Brak kursantów w tym widoku."}
        </p>
      ) : (
        <ul className="divide-y divide-navy-900/10 overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
          {rows.map((s) => (
            <li
              key={s.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:px-7"
            >
              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/kursanci/${s.id}`}
                  className="text-[17px] font-bold text-navy-950 hover:underline"
                >
                  {s.first_name} {s.last_name}
                </Link>
                <p className="mt-1 truncate text-[14px] text-slate-600">
                  {s.email}
                  {s.phone && <span className="tabular">, {s.phone}</span>}
                </p>
                {s.exam_date && (
                  <p className="mt-1 text-[14px] text-slate-600">
                    Egzamin w WORD: {formatDate(s.exam_date)}
                  </p>
                )}
              </div>
              <StudentStats p={prog.get(s.id)} />
              <AccessSwitch
                id={s.id}
                active={s.is_active}
                name={`${s.first_name} ${s.last_name}`}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StudentStats({ p }: { p?: Progress }) {
  if (!p || (!p.seen && !p.exams))
    return (
      <p className="text-[14px] text-slate-500 sm:w-64">
        Jeszcze nie zaczął nauki
      </p>
    );
  return (
    <dl className="grid grid-cols-3 gap-3 text-[13px] sm:w-64">
      <div>
        <dt className="text-slate-500">Pytania</dt>
        <dd className="text-[16px] font-bold text-navy-950 tabular">
          {p.mastered}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Egzaminy</dt>
        <dd className="text-[16px] font-bold text-navy-950 tabular">
          {p.passed}/{p.exams}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Ostatni</dt>
        <dd className="text-[16px] font-bold text-navy-950 tabular">
          {p.last_score ?? "–"}
        </dd>
      </div>
      {p.last_activity && (
        <dd className="col-span-3 text-slate-500">
          Aktywność: {formatDate(p.last_activity)}
        </dd>
      )}
    </dl>
  );
}
