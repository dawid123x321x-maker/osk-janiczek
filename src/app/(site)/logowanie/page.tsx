import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = { title: "Panel kursanta", robots: { index: false } };

// Placeholder until stage 2 (Supabase Auth, student panel).
export default function LoginPage() {
  return (
    <div className="bg-navy-950 pt-32 pb-28 text-white sm:pt-44">
      <div className="mx-auto max-w-[640px] px-5 sm:px-8">
        <h1 className="font-display text-[36px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[52px]">
          Panel kursanta
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed text-white/70">
          Logowanie do nauki i testów uruchomimy wkrótce. Dane do logowania otrzymasz od ośrodka po zapisie na kurs.
        </p>
        <Link href="/" className={buttonClass({ variant: "ghost-light", className: "mt-10" })}>
          Wróć na stronę główną
        </Link>
      </div>
    </div>
  );
}
