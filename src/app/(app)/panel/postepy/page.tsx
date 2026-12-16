import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/app/page-title";
import { ProgressOverview } from "@/components/progress/progress-overview";
import { requireUser } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

export const metadata: Metadata = { title: "Moje postępy" };

export default async function ProgressPage() {
  const user = await requireUser();
  const supabase = (await createSessionClient())!;
  return (
    <div className="space-y-8">
      <Link
        href="/panel"
        className="text-[14px] font-semibold text-navy-700 hover:text-navy-950"
      >
        ← Panel
      </Link>
      <PageTitle
        title="Moje postępy"
        lead="Wyniki egzaminów próbnych i to, jak idzie Ci w każdym dziale. Kliknij dział, żeby od razu go ćwiczyć."
      />
      <ProgressOverview supabase={supabase} student={user.id} own />
    </div>
  );
}
