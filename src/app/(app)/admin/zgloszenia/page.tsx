import Link from "next/link";
import { deleteEnrollment, updateEnrollment } from "@/app/actions/admin";
import { DeleteButton } from "@/components/app/delete-button";
import { FilterTabs } from "@/components/app/filter-tabs";
import { PageTitle } from "@/components/app/page-title";
import { SaveForm } from "@/components/app/save-form";
import { Label, Select, Textarea } from "@/components/ui/field";
import { courseLabel, enrollmentStatuses, formatDate, pkkLabel, startLabel, statusLabel } from "@/lib/admin/labels";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

type Enrollment = {
  id: string;
  created_at: string;
  status: string;
  course: string;
  preferred_start: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  birth_date: string;
  has_pkk: string;
  notes: string | null;
  consent_marketing: boolean;
  admin_notes: string | null;
  student_id: string | null;
};

const statusTone: Record<string, string> = {
  new: "bg-gold-500 text-navy-950",
  contacted: "bg-navy-100 text-navy-900",
  enrolled: "bg-emerald-100 text-emerald-900",
  rejected: "bg-slate-100 text-slate-600",
};

export default async function EnrollmentsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const requested = (await searchParams).status;
  const status = enrollmentStatuses.some((s) => s.value === requested) ? requested! : "all";
  const supabase = (await createSessionClient())!;

  let query = supabase.from("enrollments").select("*").order("created_at", { ascending: false }).limit(200);
  if (status !== "all") query = query.eq("status", status);
  const [{ data }, { data: all }] = await Promise.all([query, supabase.from("enrollments").select("status")]);
  const rows = (data ?? []) as Enrollment[];
  const count = (s: string) => (all ?? []).filter((r) => s === "all" || r.status === s).length;

  return (
    <div className="space-y-8">
      <PageTitle
        title="Zgłoszenia"
        lead="Osoby, które wypełniły formularz „Zapisz się na kurs”. Zadzwoń, zmień status i dopisz notatkę. Zgłoszenia starsze niż 12 miesięcy, z których nie powstało konto kursanta, usuwają się same."
      />
      <FilterTabs
        current={status}
        items={[{ value: "all", label: "Wszystkie" }, ...enrollmentStatuses].map((s) => ({
          value: s.value,
          label: s.label,
          href: s.value === "all" ? "/admin/zgloszenia" : `/admin/zgloszenia?status=${s.value}`,
          count: count(s.value),
        }))}
      />

      {rows.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-slate-600 ring-1 ring-navy-900/10">Brak zgłoszeń w tym widoku.</p>
      ) : (
        <ul className="space-y-4">
          {rows.map((e) => (
            <li key={e.id} className="rounded-3xl bg-white p-5 ring-1 ring-navy-900/10 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-[19px] font-bold text-navy-950">
                    {e.first_name} {e.last_name}
                  </h2>
                  <p className="mt-1 text-[14px] text-slate-600">Wysłane {formatDate(e.created_at, true)}</p>
                </div>
                <span className={cn("rounded-full px-3 py-1 text-[13px] font-semibold", statusTone[e.status])}>{statusLabel(e.status)}</span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1fr]">
                <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-[15px]">
                  <dt className="text-slate-600">Telefon</dt>
                  <dd>
                    <a href={`tel:${e.phone.replace(/\s/g, "")}`} className="font-semibold text-navy-800 tabular hover:underline">
                      {e.phone}
                    </a>
                  </dd>
                  <dt className="text-slate-600">E-mail</dt>
                  <dd className="break-all">
                    <a href={`mailto:${e.email}`} className="text-navy-800 hover:underline">
                      {e.email}
                    </a>
                  </dd>
                  <dt className="text-slate-600">Kurs</dt>
                  <dd>{courseLabel[e.course] ?? e.course}</dd>
                  <dt className="text-slate-600">Start</dt>
                  <dd>{startLabel[e.preferred_start] ?? e.preferred_start}</dd>
                  <dt className="text-slate-600">Urodzony</dt>
                  <dd className="tabular">{formatDate(e.birth_date)}</dd>
                  <dt className="text-slate-600">PKK</dt>
                  <dd>{pkkLabel[e.has_pkk] ?? e.has_pkk}</dd>
                  {e.notes && (
                    <>
                      <dt className="text-slate-600">Uwagi</dt>
                      <dd className="whitespace-pre-line">{e.notes}</dd>
                    </>
                  )}
                  <dt className="text-slate-600">Marketing</dt>
                  <dd>{e.consent_marketing ? "zgoda" : "brak zgody"}</dd>
                </dl>

                <div className="space-y-4">
                  <SaveForm action={updateEnrollment}>
                    <input type="hidden" name="id" value={e.id} />
                    <div>
                      <Label htmlFor={`status-${e.id}`}>Status</Label>
                      <Select id={`status-${e.id}`} name="status" defaultValue={e.status}>
                        {enrollmentStatuses.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor={`notes-${e.id}`}>Notatka (widzi tylko ośrodek)</Label>
                      <Textarea id={`notes-${e.id}`} name="adminNotes" defaultValue={e.admin_notes ?? ""} maxLength={2000} className="min-h-20" />
                    </div>
                  </SaveForm>
                  {e.student_id ? (
                    <Link href={`/admin/kursanci/${e.student_id}`} className="inline-block text-[15px] font-semibold text-navy-800 hover:underline">
                      Konto kursanta założone
                    </Link>
                  ) : (
                    <Link
                      href={`/admin/kursanci/nowy?zgloszenie=${e.id}`}
                      className="inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5"
                    >
                      Załóż konto kursanta
                    </Link>
                  )}
                  <DeleteButton
                    action={deleteEnrollment}
                    id={e.id}
                    label="Usuń zgłoszenie"
                    question="Usunąć to zgłoszenie na zawsze?"
                    confirmLabel="Tak, usuń"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
