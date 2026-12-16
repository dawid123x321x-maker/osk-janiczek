"use client";

import { startTransition, useActionState, type ReactNode } from "react";
import type { ActionState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/field";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

/** Generic admin form: fields as children, one save button, inline result message. */
export function SaveForm({
  action,
  children,
  submitLabel = "Zapisz",
  pendingLabel = "Zapisuję…",
  className,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  pendingLabel?: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  return (
    <form
      className={className ?? "space-y-5"}
      onSubmit={(e) => {
        // Submit manually so React does not reset the fields to their old default values.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
    >
      {children}
      <FormMessage state={state} />
      <Button type="submit" variant="navy" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}
