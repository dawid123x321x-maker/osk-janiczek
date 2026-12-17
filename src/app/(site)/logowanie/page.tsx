import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Logowanie",
  description: `Logowanie do panelu kursanta ${site.shortName}: kurs teorii, testy z działów i egzamin próbny na oficjalnej bazie pytań.`,
  robots: { index: false },
};

const notices: Record<string, string> = {
  wylaczony: `Dostęp do panelu jest wyłączony. Jeśli to pomyłka, zadzwoń do ośrodka: ${site.phone}.`,
};

async function LoginWithNotice({ searchParams }: { searchParams: Promise<{ blad?: string }> }) {
  const { blad } = await searchParams;
  return <LoginForm notice={blad ? notices[blad] : undefined} />;
}

export default function LoginPage({ searchParams }: { searchParams: Promise<{ blad?: string }> }) {
  return (
    <AuthCard
      title="Panel kursanta"
      lead="Zaloguj się, żeby uczyć się teorii i rozwiązywać testy. Dane do logowania dostajesz w ośrodku po zapisie na kurs."
      footer={
        <>
          Nie pamiętasz hasła? Zadzwoń do ośrodka:{" "}
          <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-white underline-offset-4 hover:underline">
            {site.phone}
          </a>
          , nadamy nowe.
          <span className="mt-3 block text-white/60">
            Korzystając z panelu, akceptujesz{" "}
            <Link href="/regulamin" className="underline underline-offset-4 hover:text-white">
              regulamin
            </Link>
            .
          </span>
        </>
      }
    >
      <Suspense fallback={<LoginForm />}>
        <LoginWithNotice searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
