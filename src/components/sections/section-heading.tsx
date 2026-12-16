import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  lead,
  tone = "dark",
  className,
}: {
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2
        className={cn(
          "font-display text-[30px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[44px]",
          tone === "dark" ? "text-navy-950" : "text-white",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 max-w-2xl text-[17px] leading-relaxed", tone === "dark" ? "text-slate-600" : "text-white/70")}>
          {lead}
        </p>
      )}
    </div>
  );
}
