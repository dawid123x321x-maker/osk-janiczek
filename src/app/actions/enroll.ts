"use server";

import { enrollmentSchema, type EnrollState } from "@/lib/enrollment-schema";
import { ipBucket, rateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { createAnonServerClient } from "@/lib/supabase/server";
import { site } from "@/content/site";

const MIN_FILL_MS = 3000;

export async function submitEnrollment(_prev: EnrollState, formData: FormData): Promise<EnrollState> {
  // Basic bot protection: honeypot field and minimal fill time.
  if (formData.get("company")) return { status: "success", firstName: "" };
  const startedAt = Number(formData.get("startedAt"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "Coś poszło nie tak. Spróbuj ponownie za chwilę." };
  }

  const parsed = enrollmentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Sprawdź zaznaczone pola.", fieldErrors };
  }

  const d = parsed.data;
  // Enrollments are written with the server key (direct public inserts are closed in the database).
  const supabase = createAdminClient() ?? createAnonServerClient();

  if (!supabase) {
    if (process.env.NODE_ENV === "production") {
      return {
        status: "error",
        message: `Formularz jest chwilowo niedostępny. Zadzwoń do nas: ${site.phone}.`,
      };
    }
    // Local preview without Supabase: log instead of saving.
    console.info("[enrollment:preview]", { ...d, phone: "***", email: "***" });
    return { status: "success", firstName: d.firstName, preview: true };
  }

  if (await rateLimited(await ipBucket("enroll"), 3, 3600)) {
    return {
      status: "error",
      message: `Z tego urządzenia wysłano już kilka zgłoszeń. Zadzwoń do nas: ${site.phone}, chętnie pomożemy.`,
    };
  }

  const { error } = await supabase.from("enrollments").insert({
    course: d.course,
    transmission: "manual", // the school trains on manual cars only
    preferred_start: d.preferredStart,
    first_name: d.firstName,
    last_name: d.lastName,
    phone: d.phone,
    email: d.email,
    birth_date: d.birthDate,
    has_pkk: d.hasPkk,
    notes: d.notes || null,
    consent_data: true,
    consent_marketing: d.consentMarketing === "on",
  });

  if (error) {
    console.error("[enrollment] insert failed", error.code);
    return {
      status: "error",
      message: `Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: ${site.phone}.`,
    };
  }

  return { status: "success", firstName: d.firstName };
}
