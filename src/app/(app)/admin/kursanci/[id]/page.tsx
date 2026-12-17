import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteStudent, updateStudent } from "@/app/actions/admin";
import { AccessSwitch } from "@/components/app/access-switch";
import { DeleteButton } from "@/components/app/delete-button";
import { PageTitle } from "@/components/app/page-title";
import { ProgressOverview } from "@/components/progress/progress-overview";
import { ResetPassword } from "@/components/app/reset-password";
import { SaveForm } from "@/components/app/save-form";
import { Input, Label, Textarea } from "@/components/ui/field";
import { formatDate } from "@/lib/admin/labels";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/session";

export default async function StudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = (await createSessionClient())!;
  const { data: s } = await supabase
    .from("profiles")
    .select(
      "id, role, first_name, last_name, email, phone, is_active, exam_date, created_at, must_change_password",
    )
    .eq("id", id)
    .maybeSingle();
  if (!s || s.role !== "student") notFound();
  // Internal notes are not readable with a session (students would see their own); server key only.
  const { data: notes } = (await createAdminClient()
    ?.from("profiles")
    .select("admin_notes")
    .eq("id", id)
    .maybeSingle()) ?? { data: null };
  const name = `${s.first_name ?? ""} ${s.last_name ?? ""}`.trim();

  return (
    <div className="space-y-8">
      <Link
        href="/admin/kursanci"
        className="text-[15px] font-semibold text-navy-800 hover:underline"
      >
        Kursanci
      </Link>
      <PageTitle
        title={name}
        lead={
          <>
            Konto od {formatDate(s.created_at)}.{" "}
            {s.must_change_password
              ? "Kursant jeszcze się nie zalogował."
              : "Kursant ustawił już własne hasło."}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
          <h2 className="text-[18px] font-bold text-navy-950">Dane kursanta</h2>
          <SaveForm action={updateStudent} className="mt-5 space-y-5">
            <input type="hidden" name="id" value={s.id} />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="firstName">Imię</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  defaultValue={s.first_name ?? ""}
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nazwisko</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  defaultValue={s.last_name ?? ""}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email" hint="(login, nie da się zmienić)">
                E-mail
              </Label>
              <Input id="email" defaultValue={s.email ?? ""} disabled />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="phone">Telefon</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  defaultValue={s.phone ?? ""}
                />
              </div>
              <div>
                <Label htmlFor="examDate">Egzamin w WORD</Label>
                <Input
                  id="examDate"
                  name="examDate"
                  type="date"
                  defaultValue={s.exam_date ?? ""}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="adminNotes">Notatki ośrodka</Label>
              <Textarea
                id="adminNotes"
                name="adminNotes"
                defaultValue={notes?.admin_notes ?? ""}
                maxLength={2000}
              />
            </div>
          </SaveForm>
        </section>

        <div className="space-y-6">
          <section className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
            <h2 className="text-[18px] font-bold text-navy-950">
              Dostęp do panelu nauki
            </h2>
            <p className="mt-2 mb-5 text-[15px] leading-relaxed text-slate-600">
              Po wyłączeniu kursant nie zaloguje się, ale jego wyniki zostają.
              Możesz włączyć dostęp ponownie. Konto wyłączone dłużej niż 12
              miesięcy jest usuwane automatycznie.
            </p>
            <AccessSwitch id={s.id} active={s.is_active} name={name} />
          </section>
          <section className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
            <h2 className="mb-3 text-[18px] font-bold text-navy-950">Hasło</h2>
            <ResetPassword id={s.id} email={s.email ?? ""} />
          </section>
          <section className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
            <h2 className="text-[18px] font-bold text-navy-950">Usunięcie konta</h2>
            <p className="mt-2 mb-5 text-[15px] leading-relaxed text-slate-600">
              Na prośbę kursanta (RODO) albo po zakończeniu szkolenia. Usuwa konto, wyniki egzaminów i postępy.
              Tego nie da się cofnąć.
            </p>
            <DeleteButton
              action={deleteStudent}
              id={s.id}
              label="Usuń konto kursanta"
              question={`Na pewno usunąć konto: ${name}?`}
              confirmLabel="Tak, usuń na zawsze"
              redirectTo="/admin/kursanci"
            />
          </section>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-[22px] font-extrabold text-navy-950">
          Postępy w nauce
        </h2>
        <ProgressOverview supabase={supabase} student={s.id} />
      </section>
    </div>
  );
}
