import type { ReactNode } from "react";

export function AuthCard({ title, lead, children, footer }: { title: string; lead: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="bg-navy-950 pt-28 pb-24 sm:pt-40">
      <div className="mx-auto max-w-[460px] px-5">
        <h1 className="font-display text-[34px] leading-[1.05] font-extrabold tracking-[-0.02em] text-white sm:text-[44px]">
          {title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-white/70">{lead}</p>
        <div className="mt-8 rounded-[28px] bg-paper p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-8">{children}</div>
        {footer && <div className="mt-6 text-[15px] leading-relaxed text-white/60">{footer}</div>}
      </div>
    </div>
  );
}
