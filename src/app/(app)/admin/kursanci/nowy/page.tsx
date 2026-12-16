import Link from "next/link";
import { NewStudentForm } from "@/components/app/new-student-form";
import { PageTitle } from "@/components/app/page-title";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

export default async function NewStudentPage({
  searchParams,
}: {
  searchParams: Promise<{ zgloszenie?: string }>;
}) {
  await requireAdmin();
  const { zgloszenie } = await searchParams;
  let prefill = {};
  if (zgloszenie && /^[0-9a-f-]{36}$/i.test(zgloszenie)) {
    const supabase = (await createSessionClient())!;
    const { data } = await supabase
      .from("enrollments")
      .select("id, first_name, last_name, email, phone")
      .eq("id", zgloszenie)
      .maybeSingle();
    if (data)
      prefill = {
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email,
        phone: data.phone,
        enrollmentId: data.id,
      };
  }

  return (
    <div className="space-y-8">
      <Link
        href="/admin/kursanci"
        className="text-[15px] font-semibold text-navy-800 hover:underline"
      >
        Kursanci
      </Link>
      <PageTitle
        title="Nowy kursant"
        lead="System wygeneruje hasło tymczasowe. Przekaż je kursantowi razem z adresem e-mail, a przy pierwszym logowaniu ustawi własne."
      />
      <NewStudentForm prefill={prefill} />
    </div>
  );
}
