"use client";

import { useOffline } from "next/offline";

/**
 * Shown on every page while the connection is down. Next.js (experimental.useOffline) keeps
 * navigations and server actions waiting and repeats them when the connection returns, so nothing
 * has to be clicked again. The exam and
 * the section tests show their own message instead (data-own-offline).
 */
export function OfflineBanner() {
  if (!useOffline()) return null;
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-24 sm:bottom-6 z-[60] mx-auto max-w-[460px] rounded-2xl bg-white px-5 py-3.5 text-navy-950 shadow-[0_12px_40px_rgba(15,29,56,0.28)] ring-1 ring-navy-900/15 [body:has([data-own-offline])_&]:hidden"
    >
      <p className="text-[15px] font-bold">Brak połączenia z internetem</p>
      <p className="mt-0.5 text-[14px] leading-snug text-slate-600">
        Nie odświeżaj strony. Gdy wróci zasięg, dokończymy to, co kliknięto.
      </p>
    </div>
  );
}
