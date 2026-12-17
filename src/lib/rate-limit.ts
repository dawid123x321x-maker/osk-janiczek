import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

/** Visitor IP as Vercel passes it. Hashed before it is stored anywhere. */
async function clientIp() {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

const hash = (value: string) =>
  createHash("sha256")
    .update(`${value}|${process.env.SUPABASE_SECRET_KEY ?? "osk"}`)
    .digest("hex")
    .slice(0, 32);

/** Bucket key for the current visitor, e.g. "login-ip:3f2a…". */
export async function ipBucket(kind: string) {
  return `${kind}-ip:${hash(await clientIp())}`;
}

export function valueBucket(kind: string, value: string) {
  return `${kind}:${hash(value.trim().toLowerCase())}`;
}

/**
 * True when `bucket` already reached `max` events in `windowSeconds`; otherwise counts one more
 * (unless `record` is false). Fails open: without the server key or before the migration runs,
 * nothing is limited, so a missing setting never blocks real users.
 */
export async function rateLimited(bucket: string, max: number, windowSeconds: number, record = true) {
  const admin = createAdminClient();
  if (!admin) return false;
  const { data, error } = await admin.rpc("rate_limited", {
    p_bucket: bucket,
    p_max: max,
    p_window_seconds: windowSeconds,
    p_record: record,
  });
  if (error) {
    console.error("rate_limited failed", error.message);
    return false;
  }
  return data === true;
}

/** Records one event without a limit (e.g. a failed sign-in). */
export async function recordEvent(bucket: string) {
  await rateLimited(bucket, 1_000_000_000, 60, true);
}
