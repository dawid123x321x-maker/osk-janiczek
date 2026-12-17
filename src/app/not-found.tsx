import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Nie ma takiej strony", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-navy-950 px-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-extrabold text-gold-500">404</p>
        <h1 className="font-display mt-4 text-2xl font-bold">Nie ma takiej strony</h1>
        <Link href="/" className="mt-8 inline-block text-white/80 underline underline-offset-4">
          Wróć na stronę główną
        </Link>
      </div>
    </main>
  );
}
