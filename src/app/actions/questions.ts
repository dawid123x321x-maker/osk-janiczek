"use server";

import { revalidatePath } from "next/cache";
import type { ActionState } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/session";

type CatalogQuestion = {
  id: number;
  text: string;
  a: string | null;
  b: string | null;
  c: string | null;
  correct: string;
  type: "yes_no" | "abc";
  scope: "basic" | "specialist";
  points: number;
  media: string;
  section?: string;
  en?: Translation;
  de?: Translation;
  ua?: Translation;
};
type Translation = { text: string | null; a: string | null; b: string | null; c: string | null };

const BATCH = 300;

/** Loads the bundled official catalog into public.questions. Admin only (RLS enforces it too). */
export async function importQuestions(): Promise<ActionState> {
  await requireAdmin();
  const supabase = await createSessionClient();
  if (!supabase) return { status: "error", message: "Brak połączenia z bazą." };

  const { default: data } = (await import("../../../data/questions-b.json")) as unknown as {
    default: { catalog: string; questions: CatalogQuestion[] };
  };
  const now = new Date().toISOString();
  const rows = data.questions.map((q) => ({
    id: q.id,
    catalog: data.catalog,
    text: q.text,
    answer_a: q.a,
    answer_b: q.b,
    answer_c: q.c,
    correct: q.correct,
    type: q.type,
    scope: q.scope,
    points: q.points,
    media: q.media || null,
    section: q.section ?? null,
    translations: Object.fromEntries(
      (["en", "de", "ua"] as const).filter((k) => q[k]?.text).map((k) => [k, q[k]]),
    ),
    is_active: true,
    updated_at: now,
  }));

  for (let i = 0; i < rows.length; i += BATCH) {
    const { error } = await supabase.from("questions").upsert(rows.slice(i, i + BATCH), { onConflict: "id" });
    if (error) {
      console.error("questions import failed", error);
      return { status: "error", message: `Import przerwany po ${i} pytaniach. Spróbuj ponownie, wczytane pytania zostaną nadpisane.` };
    }
  }
  const { error } = await supabase.from("questions").update({ is_active: false }).neq("catalog", data.catalog);
  if (error) console.error("questions deactivate failed", error);
  // Questions that left the catalog also leave the public demo; the pool is topped up.
  const { error: demoError } = await supabase.rpc("refresh_demo_pool");
  if (demoError) console.error("refresh_demo_pool failed", demoError.message);

  revalidatePath("/admin/baza-pytan");
  return { status: "success", message: `Wczytano ${rows.length} pytań z katalogu ${data.catalog}.` };
}
