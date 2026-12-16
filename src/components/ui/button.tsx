import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type Variant = "gold" | "navy" | "ghost-light" | "ghost-dark" | "link";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[inset_0_-2px_0_rgba(15,29,56,0.18)]",
  navy: "bg-navy-800 text-white hover:bg-navy-900",
  "ghost-light": "text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 hover:ring-white/60",
  "ghost-dark": "text-navy-900 ring-1 ring-inset ring-navy-900/20 hover:bg-navy-900/5 hover:ring-navy-900/40",
  link: "text-navy-800 underline-offset-4 hover:underline px-0",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass({
  variant = "gold",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight whitespace-nowrap transition-[background-color,box-shadow,color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass({ variant, size, className })} {...props} />;
}
