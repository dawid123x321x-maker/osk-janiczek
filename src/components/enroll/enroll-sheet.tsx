"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/icons";
import { EnrollForm } from "./enroll-form";

export function EnrollSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const lastFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([type="hidden"]):not([tabindex="-1"]), select, textarea',
        );
        const visible = Array.from(focusables).filter((el) => el.offsetParent !== null);
        if (!visible.length) return;
        const first = visible[0];
        const last = visible[visible.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      lastFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        data-overlay
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-[3px] [animation:fade-in_.25s_ease-out]"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panelRef}
        data-sheet
        role="dialog"
        aria-modal="true"
        aria-labelledby="enroll-title"
        className="absolute inset-x-0 bottom-0 flex max-h-[94dvh] flex-col rounded-t-[28px] bg-paper shadow-2xl [animation:sheet-in-up_.38s_cubic-bezier(.2,.8,.2,1)] sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[500px] sm:rounded-none sm:rounded-l-[28px] sm:[animation:sheet-in-right_.38s_cubic-bezier(.2,.8,.2,1)]"
      >
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-navy-900/15 sm:hidden" aria-hidden />
        <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-4 pb-1 sm:px-8 sm:pt-8">
          <div>
            <h2 id="enroll-title" className="font-display text-2xl font-bold text-navy-950">
              Zapisz się na kurs
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 grid size-10 place-items-center rounded-full text-navy-900 hover:bg-navy-900/5"
            aria-label="Zamknij formularz"
          >
            <CloseIcon />
          </button>
        </div>
        <EnrollForm onDone={onClose} />
      </div>
    </div>
  );
}
