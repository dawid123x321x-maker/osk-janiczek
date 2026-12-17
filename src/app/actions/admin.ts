"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { temporaryPassword } from "@/lib/admin/password";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/session";

export type ActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  password?: string;
  email?: string;
};

const missingKey: ActionState = {
  status: "error",
  message:
    "Brakuje klucza do zakładania kont (SUPABASE_SECRET_KEY w ustawieniach Vercela). Napisz do osoby, która konfigurowała stronę.",
};

async function db() {
  const supabase = await createSessionClient();
  if (!supabase) throw new Error("Supabase is not configured");
  return supabase;
}

const firstError = (e: z.ZodError) => e.issues[0]?.message ?? "Sprawdź formularz.";

// Enrollments ------------------------------------------------------------
const enrollmentUpdate = z.object({
  id: z.uuid(),
  status: z.enum(["new", "contacted", "enrolled", "rejected"]),
  adminNotes: z.string().max(2000, { error: "Notatka może mieć do 2000 znaków" }).optional(),
});

export async function updateEnrollment(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = enrollmentUpdate.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: firstError(parsed.error) };
  const { error } = await (await db())
    .from("enrollments")
    .update({ status: parsed.data.status, admin_notes: parsed.data.adminNotes?.trim() || null })
    .eq("id", parsed.data.id);
  if (error) return { status: "error", message: "Nie udało się zapisać. Spróbuj ponownie." };
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Zapisano." };
}

// Students ---------------------------------------------------------------
const phoneRegex = /^(\+?48)?[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/;

const studentFields = {
  firstName: z.string().trim().min(2, { error: "Podaj imię" }).max(60),
  lastName: z.string().trim().min(2, { error: "Podaj nazwisko" }).max(80),
  phone: z.union([z.literal(""), z.string().trim().regex(phoneRegex, { error: "Podaj 9-cyfrowy numer telefonu" })]),
  examDate: z.union([z.literal(""), z.iso.date({ error: "Podaj poprawną datę" })]),
};

const studentSchema = z.object({
  ...studentFields,
  email: z.email({ error: "Podaj poprawny e-mail. Kursant loguje się tym adresem." }),
  enrollmentId: z.union([z.literal(""), z.uuid()]).optional(),
});

export async function createStudent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = studentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: firstError(parsed.error) };
  const admin = createAdminClient();
  if (!admin) return missingKey;

  const d = parsed.data;
  const email = d.email.trim().toLowerCase();
  const password = temporaryPassword();

  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { first_name: d.firstName, last_name: d.lastName },
  });
  if (error || !created.user) {
    const exists = error?.code === "email_exists" || error?.code === "user_already_exists";
    return {
      status: "error",
      message: exists
        ? "Konto z tym adresem e-mail już istnieje. Znajdziesz je na liście kursantów."
        : "Nie udało się założyć konta. Spróbuj ponownie.",
    };
  }

  const { error: profileError } = await admin.from("profiles").insert({
    id: created.user.id,
    role: "student",
    first_name: d.firstName,
    last_name: d.lastName,
    email,
    phone: d.phone || null,
    exam_date: d.examDate || null,
    is_active: true,
    must_change_password: true,
  });
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return { status: "error", message: "Nie udało się założyć konta. Spróbuj ponownie." };
  }

  if (d.enrollmentId) {
    await admin
      .from("enrollments")
      .update({ student_id: created.user.id, status: "enrolled" })
      .eq("id", d.enrollmentId);
  }

  revalidatePath("/admin", "layout");
  return {
    status: "success",
    message: `Konto kursanta ${d.firstName} ${d.lastName} jest gotowe.`,
    password,
    email,
  };
}

export async function setStudentActive(formData: FormData): Promise<{ warning?: string }> {
  const me = await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  const active = formData.get("active") === "true";
  if (id === me.id) return {}; // an admin can't switch themselves off

  const { error } = await (await db())
    .from("profiles")
    .update({ is_active: active, deactivated_at: active ? null : new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error("Could not update access");
  revalidatePath("/admin", "layout");

  // Also block signing in at the auth level, so an old session can't be refreshed.
  const admin = createAdminClient();
  const ban = await admin?.auth.admin.updateUserById(id, { ban_duration: active ? "none" : "876000h" });
  if (!admin || ban?.error) {
    return {
      warning: active
        ? "Dostęp włączony w panelu, ale logowanie może być nadal zablokowane. Sprawdź klucz SUPABASE_SECRET_KEY w Vercelu."
        : "Dane kursanta są już zablokowane, ale logowanie nie zostało wyłączone. Sprawdź klucz SUPABASE_SECRET_KEY w Vercelu.",
    };
  }
  return {};
}

export async function resetStudentPassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = z.uuid().safeParse(formData.get("id"));
  if (!id.success) return { status: "error", message: "Nie znaleziono kursanta." };
  const admin = createAdminClient();
  if (!admin) return missingKey;

  const password = temporaryPassword();
  const { error } = await admin.auth.admin.updateUserById(id.data, { password });
  if (error) return { status: "error", message: "Nie udało się nadać hasła. Spróbuj ponownie." };
  await admin.from("profiles").update({ must_change_password: true }).eq("id", id.data);
  return { status: "success", message: "Nowe hasło tymczasowe:", password };
}

const studentEdit = z.object({
  id: z.uuid(),
  ...studentFields,
  adminNotes: z.string().max(2000, { error: "Notatka może mieć do 2000 znaków" }).optional(),
});

export async function updateStudent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = studentEdit.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: firstError(parsed.error) };
  const d = parsed.data;
  const { error } = await (await db())
    .from("profiles")
    .update({
      first_name: d.firstName,
      last_name: d.lastName,
      phone: d.phone || null,
      exam_date: d.examDate || null,
      admin_notes: d.adminNotes?.trim() || null,
    })
    .eq("id", d.id);
  if (error) return { status: "error", message: "Nie udało się zapisać. Spróbuj ponownie." };
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Zapisano." };
}

/** Deletes a student account with everything in it (exam attempts, progress). Cannot be undone. */
export async function deleteStudent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = z.uuid().safeParse(formData.get("id"));
  if (!id.success || id.data === me.id) return { status: "error", message: "Nie można usunąć tego konta." };
  const admin = createAdminClient();
  if (!admin) return missingKey;
  const { data: profile } = await admin.from("profiles").select("role").eq("id", id.data).maybeSingle();
  if (profile?.role !== "student") return { status: "error", message: "Usuwać można tylko konta kursantów." };
  const { error } = await admin.auth.admin.deleteUser(id.data);
  if (error) return { status: "error", message: "Nie udało się usunąć konta. Spróbuj ponownie." };
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Konto kursanta zostało usunięte." };
}

/** Deletes an enrollment (e.g. on request, or when it is no longer needed). Cannot be undone. */
export async function deleteEnrollment(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = z.uuid().safeParse(formData.get("id"));
  if (!id.success) return { status: "error", message: "Nie znaleziono zgłoszenia." };
  const { error } = await (await db()).from("enrollments").delete().eq("id", id.data);
  if (error) return { status: "error", message: "Nie udało się usunąć zgłoszenia. Spróbuj ponownie." };
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Zgłoszenie usunięte." };
}

// Offer ------------------------------------------------------------------
const offerSchema = z.object({
  price: z.string(),
  instalments: z.string().optional(),
  priceNote: z.string().trim().max(200, { error: "Dopisek może mieć do 200 znaków" }).optional(),
});

export async function saveOffer(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const parsed = offerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: firstError(parsed.error) };
  const d = parsed.data;

  const raw = d.price.replace(/\s|zł|zl/gi, "");
  let price: number | null = null;
  if (raw !== "") {
    if (!/^\d{1,6}$/.test(raw) || Number(raw) > 100000) {
      return { status: "error", message: "Wpisz cenę w pełnych złotych, samą liczbą, np. 3200." };
    }
    price = Number(raw);
  }

  const { error } = await (await db())
    .from("offer")
    .update({
      price_pln: price,
      instalments: d.instalments === "on",
      price_note: d.priceNote || null,
      updated_at: new Date().toISOString(),
      updated_by: me.id,
    })
    .eq("id", 1);
  if (error) return { status: "error", message: "Nie udało się zapisać. Spróbuj ponownie." };
  updateTag("offer");
  return {
    status: "success",
    message: price === null ? "Zapisano. Strona pokazuje „Zapytaj o cenę”." : "Zapisano. Nowa cena jest już na stronie.",
  };
}

// Announcements ----------------------------------------------------------
const announcementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { error: "Tytuł musi mieć co najmniej 3 znaki" })
    .max(120, { error: "Tytuł może mieć do 120 znaków" }),
  body: z.string().trim().max(2000, { error: "Treść może mieć do 2000 znaków" }).optional(),
  audience: z.enum(["both", "site", "students"]),
  expiresOn: z.union([z.literal(""), z.iso.date({ error: "Podaj poprawną datę" })]),
});

export async function createAnnouncement(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const parsed = announcementSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: firstError(parsed.error) };
  const d = parsed.data;
  const { error } = await (await db()).from("announcements").insert({
    title: d.title,
    body: d.body || null,
    audience: d.audience,
    expires_on: d.expiresOn || null,
    created_by: me.id,
  });
  if (error) return { status: "error", message: "Nie udało się dodać ogłoszenia. Spróbuj ponownie." };
  updateTag("announcements");
  return { status: "success", message: "Ogłoszenie opublikowane." };
}

export async function setAnnouncementPublished(formData: FormData) {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  await (await db())
    .from("announcements")
    .update({ published: formData.get("published") === "true" })
    .eq("id", id);
  updateTag("announcements");
}

export async function deleteAnnouncement(formData: FormData) {
  await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  await (await db()).from("announcements").delete().eq("id", id);
  updateTag("announcements");
}
