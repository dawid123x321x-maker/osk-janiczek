import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

const control =
  "w-full rounded-2xl border border-navy-900/15 bg-white px-4 text-[16px] text-navy-950 placeholder:text-slate-600/50 focus:border-navy-600 focus:outline-none focus:ring-4 focus:ring-navy-600/10 disabled:bg-slate-50";

export function Label({ htmlFor, children, hint }: { htmlFor: string; children: ReactNode; hint?: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-navy-900">
      {children}
      {hint && <span className="ml-1 font-normal text-slate-600">{hint}</span>}
    </label>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-28 py-3 leading-relaxed", className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(control, "h-12 appearance-none bg-[length:14px] pr-10", className)} {...props} />;
}

export function FormMessage({ state }: { state: { status: string; message?: string } }) {
  if (!state.message) return null;
  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-2xl px-4 py-3 text-[15px]",
        state.status === "error" ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900",
      )}
    >
      {state.message}
    </p>
  );
}
