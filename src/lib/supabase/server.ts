import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Anonymous (public) Supabase client for server-side inserts protected by RLS.
 * Returns null when the project is not configured yet (local preview without Supabase).
 */
export function createAnonServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
