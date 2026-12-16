import type { ReactNode } from "react";

export function PageTitle({ title, lead, action }: { title: string; lead?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-[28px] leading-tight font-extrabold tracking-[-0.01em] text-navy-950 sm:text-[34px]">
          {title}
        </h1>
        {lead && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">{lead}</p>}
      </div>
      {action}
    </div>
  );
}
