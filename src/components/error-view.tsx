"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

export type ErrorProps = { error: unknown; retry: () => void };

/** Polish error message with a way forward, shared by every error.tsx. */
export function ErrorView({ error, retry }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
      <h1 className="font-display text-[26px] leading-tight font-extrabold text-navy-950 sm:text-[32px]">
        Nie udało się wczytać strony
      </h1>
      <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-slate-600">
        Sprawdź internet i spróbuj ponownie. Zapisane wcześniej odpowiedzi i wyniki są bezpieczne. Jeśli to się
        powtarza, zadzwoń:{" "}
        <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-navy-900 underline underline-offset-4">
          {site.phone}
        </a>
        .
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className="h-13 rounded-full bg-gold-500 px-7 text-[16px] font-bold text-navy-950 hover:bg-gold-400"
        >
          Spróbuj ponownie
        </button>
        {/* A full page load on purpose: it also recovers from a page left open across a deployment. */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="h-13 rounded-full px-7 text-[16px] font-bold text-navy-950 ring-1 ring-navy-900/20 ring-inset hover:ring-navy-900/40"
        >
          Odśwież stronę
        </button>
      </div>
    </section>
  );
}
