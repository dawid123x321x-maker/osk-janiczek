"use client";

import { startTransition, useActionState } from "react";
import { saveExplanation } from "@/app/actions/explanations";
import { buttonClass } from "@/components/ui/button";
import { FormMessage, Input, Label, Textarea } from "@/components/ui/field";

/** Edit one explanation and approve it (or take the approval back). */
export function ExplanationForm({
  id,
  explanation,
  source,
  approved,
}: {
  id: number;
  explanation: string;
  source: string;
  approved: boolean;
}) {
  const [state, action, pending] = useActionState(saveExplanation, {
    status: "idle",
  });
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const submitter = (e.nativeEvent as SubmitEvent)
          .submitter as HTMLButtonElement | null;
        data.set("intent", submitter?.value ?? "save");
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="id" value={id} />
      <div>
        <Label htmlFor={`e-${id}`}>Wyjaśnienie</Label>
        <Textarea
          id={`e-${id}`}
          name="explanation"
          defaultValue={explanation}
          rows={4}
          maxLength={1500}
          required
        />
      </div>
      <div>
        <Label
          htmlFor={`s-${id}`}
          hint="(np. art. 24 ust. 1 ustawy Prawo o ruchu drogowym)"
        >
          Podstawa prawna
        </Label>
        <Input
          id={`s-${id}`}
          name="source"
          defaultValue={source}
          maxLength={300}
        />
      </div>
      <FormMessage state={state} />
      <div className="flex flex-wrap gap-2">
        {approved ? (
          <>
            <button
              type="submit"
              value="save"
              disabled={pending}
              className={buttonClass({ variant: "navy" })}
            >
              Zapisz zmiany
            </button>
            <button
              type="submit"
              value="unapprove"
              disabled={pending}
              className={buttonClass({ variant: "ghost-dark" })}
            >
              Cofnij zatwierdzenie
            </button>
          </>
        ) : (
          <>
            <button
              type="submit"
              value="approve"
              disabled={pending}
              className={buttonClass({ variant: "gold" })}
            >
              Zatwierdź
            </button>
            <button
              type="submit"
              value="save"
              disabled={pending}
              className={buttonClass({ variant: "ghost-dark" })}
            >
              Zapisz bez zatwierdzania
            </button>
          </>
        )}
      </div>
    </form>
  );
}
