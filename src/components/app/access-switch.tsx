"use client";

import { useState, useTransition } from "react";
import { setStudentActive } from "@/app/actions/admin";
import { cn } from "@/lib/utils";

/** Big on/off access switch. Switching off asks for a second click to confirm. */
export function AccessSwitch({
  id,
  active,
  name,
}: {
  id: string;
  active: boolean;
  name: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();
  const [warning, setWarning] = useState<string>();

  const send = (next: boolean) =>
    start(async () => {
      const fd = new FormData();
      fd.set("id", id);
      fd.set("active", String(next));
      const r = await setStudentActive(fd);
      setWarning(r.warning);
      setConfirming(false);
    });

  if (confirming) {
    return (
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={`Wyłączyć dostęp: ${name}?`}
      >
        <span className="text-[14px] text-navy-950">Wyłączyć dostęp?</span>
        <button
          type="button"
          disabled={pending}
          onClick={() => send(false)}
          className="h-9 rounded-full bg-red-700 px-4 text-[14px] font-semibold text-white hover:bg-red-800 disabled:opacity-50"
        >
          {pending ? "Wyłączam…" : "Tak, wyłącz"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="h-9 rounded-full px-3 text-[14px] font-semibold text-navy-900 hover:bg-navy-900/5"
        >
          Anuluj
        </button>
      </div>
    );
  }

  return (
    <span className="inline-flex flex-col gap-1">
      <button
        type="button"
        role="switch"
        aria-checked={active}
        aria-label={`Dostęp do panelu: ${name}`}
        disabled={pending}
        onClick={() => (active ? setConfirming(true) : send(true))}
        className="group inline-flex items-center gap-3 disabled:opacity-60"
      >
        <span
          className={cn(
            "relative h-8 w-14 shrink-0 rounded-full transition-colors",
            active ? "bg-emerald-600" : "bg-slate-300",
          )}
        >
          <span
            className={cn(
              "absolute top-1 left-1 size-6 rounded-full bg-white shadow transition-transform",
              active && "translate-x-6",
            )}
          />
        </span>
        <span
          className={cn(
            "w-20 text-left text-[14px] font-semibold",
            active ? "text-emerald-800" : "text-slate-600",
          )}
        >
          {pending ? "Zapisuję…" : active ? "Aktywny" : "Wyłączony"}
        </span>
      </button>
      {warning && (
        <span role="alert" className="max-w-xs text-[13px] text-red-700">
          {warning}
        </span>
      )}
    </span>
  );
}
