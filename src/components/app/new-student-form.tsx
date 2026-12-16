"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createStudent, type ActionState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { FormMessage, Input, Label } from "@/components/ui/field";
import { TempPassword } from "./temp-password";

type Prefill = { firstName?: string; lastName?: string; email?: string; phone?: string; enrollmentId?: string };

export function NewStudentForm({ prefill }: { prefill: Prefill }) {
  const [round, setRound] = useState(0);
  // Remounting with a new key clears the form and the previous result.
  return <StudentForm key={round} prefill={round === 0 ? prefill : {}} onNext={() => setRound((r) => r + 1)} />;
}

function StudentForm({ prefill, onNext }: { prefill: Prefill; onNext: () => void }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(createStudent, { status: "idle" });

  if (state.status === "success" && state.password) {
    return (
      <div className="max-w-xl space-y-6">
        <p className="text-[17px] font-semibold text-navy-950">{state.message}</p>
        <TempPassword email={state.email} password={state.password} />
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/kursanci" className="inline-flex h-11 items-center rounded-full bg-navy-800 px-5 text-[15px] font-semibold text-white hover:bg-navy-900">
            Wróć do listy kursantów
          </Link>
          <button type="button" onClick={onNext} className="inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold text-navy-900 ring-1 ring-navy-900/20 ring-inset hover:bg-navy-900/5">
            Dodaj kolejnego
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="max-w-xl space-y-5 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
      <input type="hidden" name="enrollmentId" value={prefill.enrollmentId ?? ""} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName">Imię</Label>
          <Input id="firstName" name="firstName" defaultValue={prefill.firstName} autoComplete="off" required />
        </div>
        <div>
          <Label htmlFor="lastName">Nazwisko</Label>
          <Input id="lastName" name="lastName" defaultValue={prefill.lastName} autoComplete="off" required />
        </div>
      </div>
      <div>
        <Label htmlFor="email" hint="(tym adresem kursant się loguje)">
          E-mail
        </Label>
        <Input id="email" name="email" type="email" defaultValue={prefill.email} autoComplete="off" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone" hint="(opcjonalnie)">
            Telefon
          </Label>
          <Input id="phone" name="phone" type="tel" inputMode="tel" defaultValue={prefill.phone} autoComplete="off" />
        </div>
        <div>
          <Label htmlFor="examDate" hint="(jeśli znana)">
            Egzamin w WORD
          </Label>
          <Input id="examDate" name="examDate" type="date" />
        </div>
      </div>
      <FormMessage state={state} />
      <Button type="submit" variant="navy" size="lg" disabled={pending}>
        {pending ? "Zakładam konto…" : "Załóż konto i pokaż hasło"}
      </Button>
    </form>
  );
}
