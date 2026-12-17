"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { site } from "@/content/site";
import { ipBucket, rateLimited, recordEvent, valueBucket } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/session";

/** Failed sign-ins allowed per device and per account in 15 minutes. */
const MAX_FAILED_LOGINS = 10;
const LOGIN_WINDOW_SECONDS = 15 * 60;

export type FormState = { status: "idle" | "error" | "success"; message?: string };

const loginSchema = z.object({
  email: z.email({ error: "Podaj adres e-mail, na który założyliśmy konto" }),
  password: z.string().min(1, { error: "Wpisz hasło" }),
});

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0].message };

  const supabase = await createSessionClient();
  if (!supabase) return { status: "error", message: `Logowanie jest chwilowo niedostępne. Zadzwoń: ${site.phone}.` };

  const email = parsed.data.email.trim().toLowerCase();
  const buckets = [await ipBucket("login"), valueBucket("login-email", email)];
  const blocked = await Promise.all(
    buckets.map((b) => rateLimited(b, MAX_FAILED_LOGINS, LOGIN_WINDOW_SECONDS, false)),
  );
  if (blocked.some(Boolean)) {
    return {
      status: "error",
      message: `Za dużo nieudanych prób logowania. Spróbuj ponownie za 15 minut albo zadzwoń: ${site.phone}.`,
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password: parsed.data.password });
  if (error || !data.user) {
    await Promise.all(buckets.map(recordEvent));
    return { status: "error", message: "Nieprawidłowy e-mail lub hasło." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active, must_change_password")
    .eq("id", data.user.id)
    .maybeSingle();

  if (!profile || !profile.is_active) {
    await supabase.auth.signOut();
    return {
      status: "error",
      message: `Dostęp do panelu jest wyłączony. Jeśli to pomyłka, zadzwoń do ośrodka: ${site.phone}.`,
    };
  }

  if (profile.must_change_password) redirect("/logowanie/nowe-haslo");
  redirect(profile.role === "admin" ? "/admin" : "/panel");
}

const passwordSchema = z
  .object({
    password: z.string().min(8, { error: "Hasło musi mieć co najmniej 8 znaków" }).max(72),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { error: "Hasła nie są takie same", path: ["confirm"] });

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = passwordSchema.safeParse({ password: formData.get("password"), confirm: formData.get("confirm") });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0].message };

  const supabase = await createSessionClient();
  if (!supabase) return { status: "error", message: "Zmiana hasła jest chwilowo niedostępna." };

  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims?.sub) redirect("/logowanie");

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    const same = error.code === "same_password";
    return {
      status: "error",
      message: same ? "Nowe hasło musi być inne niż tymczasowe." : "Nie udało się zmienić hasła. Spróbuj ponownie.",
    };
  }
  // The flag is cleared with the server key only after a real change.
  const admin = createAdminClient();
  if (admin) await admin.from("profiles").update({ must_change_password: false }).eq("id", claims.claims.sub);
  else await supabase.rpc("mark_password_changed");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", claims.claims.sub).maybeSingle();
  redirect(profile?.role === "admin" ? "/admin" : "/panel");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut();
  redirect("/logowanie");
}
