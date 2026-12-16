import "server-only";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/session";

export type Role = "student" | "instructor" | "admin";

export type CurrentUser = {
  id: string;
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
  mustChangePassword: boolean;
};

/** Reads the signed-in user and their profile. Null when signed out or without a profile. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createSessionClient();
  if (!supabase) return null;
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role, first_name, last_name, email, is_active, must_change_password")
    .eq("id", userId)
    .maybeSingle();
  if (!profile) return null;

  return {
    id: profile.id,
    role: profile.role,
    firstName: profile.first_name ?? "",
    lastName: profile.last_name ?? "",
    email: profile.email ?? String(claims.claims.email ?? ""),
    isActive: profile.is_active,
    mustChangePassword: profile.must_change_password,
  };
}

/** Any active user (student, instructor, admin). Inactive or unknown users go back to the login page. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/logowanie");
  if (!user.isActive) redirect("/logowanie?blad=wylaczony");
  if (user.mustChangePassword) redirect("/logowanie/nowe-haslo");
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/panel");
  return user;
}
