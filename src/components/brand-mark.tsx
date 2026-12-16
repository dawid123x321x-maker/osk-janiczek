import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Compact horizontal lockup: the car emblem from the logo + wordmark. */
export function BrandMark({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={cn("group flex shrink-0 items-center gap-3 whitespace-nowrap", className)} aria-label="Piotr Janiczek Ośrodek Szkolenia Kierowców, strona główna">
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-navy-800 ring-1 ring-white/15">
        <Image src="/favicon.svg" alt="" width={40} height={40} priority />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "font-display block text-[15px] font-extrabold uppercase tracking-wide",
            tone === "light" ? "text-white" : "text-navy-900",
          )}
        >
          Piotr Janiczek
        </span>
        <span
          className={cn(
            "mt-1 block text-[10.5px] font-medium uppercase tracking-[0.22em]",
            tone === "light" ? "text-gold-500" : "text-navy-600",
          )}
        >
          Ośrodek Szkolenia Kierowców
        </span>
      </span>
    </Link>
  );
}
