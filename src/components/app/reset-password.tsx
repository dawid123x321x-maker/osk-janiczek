"use client";

import { useActionState } from "react";
import { resetStudentPassword, type ActionState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/field";
import { TempPassword } from "./temp-password";

export function ResetPassword({ id, email }: { id: string; email: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(resetStudentPassword, { status: "idle" });
  if (state.status === "success" && state.password) return <TempPassword email={email} password={state.password} />;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <p className="text-[15px] leading-relaxed text-slate-600">Kursant zapomniał hasła? Nadaj nowe hasło tymczasowe i przekaż mu je.</p>
      <FormMessage state={state} />
      <Button type="submit" variant="ghost-dark" disabled={pending}>
        {pending ? "Generuję…" : "Nadaj nowe hasło"}
      </Button>
    </form>
  );
}
