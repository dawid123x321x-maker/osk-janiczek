import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Privileged client for creating student accounts and changing passwords.
 * The secret key lives only in Vercel environment variables (SUPABASE_SECRET_KEY).
 * Call it only after the current user was verified as an admin.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
