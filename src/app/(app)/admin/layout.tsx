import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/app/admin-nav";
import { AppHeader } from "@/components/app/app-header";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Panel administratora", robots: { index: false } };
export const instant = false;

async function Header() {
  const user = await requireAdmin();
  return <AppHeader user={user} label="Panel administratora" />;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-16 bg-navy-950 sm:h-[72px]" />}>
        <Header />
      </Suspense>
      <AdminNav />
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-5 py-8 sm:px-8 sm:py-12">
        <Suspense fallback={<p className="text-slate-600">Ładowanie…</p>}>{children}</Suspense>
      </main>
    </>
  );
}
