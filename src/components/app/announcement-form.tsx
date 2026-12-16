"use client";

import { useActionState, useEffect, useRef } from "react";
import { createAnnouncement, type ActionState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { FormMessage, Input, Label, Select, Textarea } from "@/components/ui/field";
import { audienceOptions } from "@/lib/admin/labels";

export function AnnouncementForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(createAnnouncement, { status: "idle" });
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === "success") ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="space-y-5 rounded-3xl bg-white p-6 ring-1 ring-navy-900/10 sm:p-8">
      <h2 className="text-[18px] font-bold text-navy-950">Nowe ogłoszenie</h2>
      <div>
        <Label htmlFor="title">Tytuł</Label>
        <Input id="title" name="title" maxLength={120} required placeholder="np. Nowy kurs od 12 stycznia" />
      </div>
      <div>
        <Label htmlFor="body" hint="(opcjonalnie)">
          Treść
        </Label>
        <Textarea id="body" name="body" maxLength={2000} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="audience">Gdzie pokazać</Label>
          <Select id="audience" name="audience" defaultValue="both">
            {audienceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="expiresOn" hint="(opcjonalnie)">
            Pokazuj do dnia
          </Label>
          <Input id="expiresOn" name="expiresOn" type="date" />
        </div>
      </div>
      <FormMessage state={state} />
      <Button type="submit" variant="navy" disabled={pending}>
        {pending ? "Publikuję…" : "Opublikuj"}
      </Button>
    </form>
  );
}
