"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ActionState } from "@/app/actions/admin";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

/** Delete with a second confirming click. Optional redirect after success. */
export function DeleteButton({
  action,
  id,
  label,
  question,
  confirmLabel,
  redirectTo,
}: {
  action: Action;
  id: string;
  label: string;
  question: string;
  confirmLabel: string;
  redirectTo?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState<string>();
  const [pending, start] = useTransition();
  const router = useRouter();

  const run = () =>
    start(async () => {
      const fd = new FormData();
      fd.set("id", id);
      const r = await action({ status: "idle" }, fd);
      if (r.status === "success") {
        if (redirectTo) router.push(redirectTo);
        else router.refresh();
      } else {
        setMessage(r.message);
        setConfirming(false);
      }
    });

  return (
    <div className="space-y-2">
      {confirming ? (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={question}>
          <span className="text-[14px] text-navy-950">{question}</span>
          <button
            type="button"
            disabled={pending}
            onClick={run}
            className="h-9 rounded-full bg-red-700 px-4 text-[14px] font-semibold text-white hover:bg-red-800 disabled:opacity-50"
          >
            {pending ? "Usuwam…" : confirmLabel}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="h-9 rounded-full px-3 text-[14px] font-semibold text-navy-900 hover:bg-navy-900/5"
          >
            Anuluj
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="h-9 rounded-full px-4 text-[14px] font-semibold text-red-700 ring-1 ring-red-700/25 ring-inset hover:bg-red-50"
        >
          {label}
        </button>
      )}
      {message && (
        <p role="alert" className="text-[13px] text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}
