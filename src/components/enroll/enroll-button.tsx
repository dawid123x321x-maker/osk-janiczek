"use client";

import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons";
import { useEnroll } from "./enroll-context";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EnrollButton({
  children = "Zapisz się na kurs",
  variant = "gold",
  size = "md",
  className,
  withArrow = true,
}: {
  children?: ReactNode;
  variant?: "gold" | "navy" | "ghost-light" | "ghost-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  withArrow?: boolean;
}) {
  const { open } = useEnroll();
  return (
    <button
      type="button"
      onClick={open}
      className={cn("group", buttonClass({ variant, size, className }))}
      aria-haspopup="dialog"
    >
      {children}
      {withArrow && <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}
