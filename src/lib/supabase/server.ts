import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

/**
 * Anonymous (public) Supabase client: public reads and the enrollment insert, all behind RLS.
 * Returns null when the project is not configured yet (local preview without Supabase).
 */
export function createAnonServerClient() {
  const env = supabaseEnv();
  if (!env) return null;
  return createClient(env.url, env.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
