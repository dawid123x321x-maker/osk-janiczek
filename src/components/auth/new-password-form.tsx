"use client";

import { useActionState } from "react";
import { changePassword, type FormState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { FormMessage, Input, Label } from "@/components/ui/field";

const initial: FormState = { status: "idle" };

export function NewPasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form action={action} className="space-y-5">
      <div>
        <Label htmlFor="password" hint="(min. 8 znaków)">
          Nowe hasło
        </Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <div>
        <Label htmlFor="confirm">Powtórz hasło</Label>
        <Input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <FormMessage state={state} />
      <Button type="submit" variant="navy" size="lg" className="w-full" disabled={pending}>
        {pending ? "Zapisuję…" : "Zapisz hasło"}
      </Button>
    </form>
  );
}
