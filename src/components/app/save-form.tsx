"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/field";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

/** Generic admin form: fields as children, one save button, inline result message. */
export function SaveForm({
  action,
  children,
  submitLabel = "Zapisz",
  className,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  return (
    <form action={formAction} className={className ?? "space-y-5"}>
      {children}
      <FormMessage state={state} />
      <Button type="submit" variant="navy" disabled={pending}>
        {pending ? "Zapisuję…" : submitLabel}
      </Button>
    </form>
  );
}
