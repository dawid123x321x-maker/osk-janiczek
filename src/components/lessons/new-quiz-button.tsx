"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

/** Draws a new set of test questions: the lesson page picks them at random on every render. */
export function NewQuizButton() {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      onClick={() => start(() => router.refresh())}
      disabled={pending}
      className="flex h-13 items-center justify-center rounded-full px-7 text-[16px] font-bold text-navy-950 ring-1 ring-navy-900/20 hover:ring-navy-900/40 disabled:opacity-60"
    >
      {pending ? "Losuję pytania…" : "Nowy zestaw pytań"}
    </button>
  );
}
