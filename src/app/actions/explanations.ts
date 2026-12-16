"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ActionState } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

type Prepared = {
  id: number;
  explanation: string;
  source: string;
  status: string;
  note: string;
};

/** Loads data/explanations.json into the questions table. Approved explanations stay untouched. */
export async function importExplanations(): Promise<ActionState> {
  await requireAdmin();
  const supabase = await createSessionClient();
  if (!supabase) return { status: "error", message: "Brak połączenia z bazą." };
  const { default: items } =
    (await import("../../../data/explanations.json")) as unknown as {
      default: Prepared[];
    };
  let total = 0;
  for (let i = 0; i < items.length; i += 400) {
    const batch = items
      .slice(i, i + 400)
      .map(({ id, explanation, source, note }) => ({
        id,
        explanation,
        source,
        note,
      }));
    const { data, error } = await supabase.rpc("import_explanations", {
      items: batch,
    });
    if (error) {
      console.error("import_explanations failed", error.message);
      return {
        status: "error",
        message: `Import przerwany po ${i} wyjaśnieniach. Spróbuj ponownie.`,
      };
    }
    total += (data as number) ?? 0;
  }
  revalidatePath("/admin/wyjasnienia");
  return {
    status: "success",
    message: `Wczytano ${total} wyjaśnień. Zatwierdzonych nie zmieniałem.`,
  };
}

const schema = z.object({
  id: z.coerce.number().int().positive(),
  explanation: z
    .string()
    .trim()
    .min(10, { error: "Wyjaśnienie jest za krótkie" })
    .max(1500, { error: "Wyjaśnienie może mieć do 1500 znaków" }),
  source: z
    .string()
    .trim()
    .max(300, { error: "Podstawa może mieć do 300 znaków" }),
  intent: z.enum(["save", "approve", "unapprove"]),
});

/** Saves an edited explanation; "approve" also makes it visible to students. */
export async function saveExplanation(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Sprawdź formularz.",
    };
  const { id, explanation, source, intent } = parsed.data;
  const supabase = await createSessionClient();
  if (!supabase) return { status: "error", message: "Brak połączenia z bazą." };
  const approved =
    intent === "approve" ? true : intent === "unapprove" ? false : undefined;
  const { error } = await supabase
    .from("questions")
    .update({
      explanation,
      explanation_source: source || null,
      ...(approved === undefined
        ? {}
        : {
            explanation_reviewed: approved,
            explanation_reviewed_at: approved ? new Date().toISOString() : null,
          }),
    })
    .eq("id", id);
  if (error) {
    console.error("save explanation failed", error.message);
    return {
      status: "error",
      message: "Nie udało się zapisać. Spróbuj ponownie.",
    };
  }
  revalidatePath("/admin/wyjasnienia");
  return {
    status: "success",
    message:
      approved === true
        ? "Zatwierdzone. Kursanci widzą to wyjaśnienie."
        : approved === false
          ? "Cofnięto zatwierdzenie."
          : "Zapisano.",
  };
}
