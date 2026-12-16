import Link from "next/link";
import { cn } from "@/lib/utils";

export function FilterTabs({ items, current }: { items: { href: string; label: string; value: string; count?: number }[]; current: string }) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((i) => (
        <Link
          key={i.value}
          href={i.href}
          className={cn(
            "inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition",
            i.value === current ? "bg-navy-900 text-white" : "bg-white text-navy-900 ring-1 ring-navy-900/15 ring-inset hover:bg-navy-900/5",
          )}
        >
          {i.label}
          {i.count !== undefined && <span className={cn("tabular", i.value === current ? "text-white/70" : "text-slate-600")}>{i.count}</span>}
        </Link>
      ))}
    </div>
  );
}
