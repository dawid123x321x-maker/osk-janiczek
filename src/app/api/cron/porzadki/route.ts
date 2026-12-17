import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Daily housekeeping (Vercel Cron, see vercel.json):
 * - deletes enrollments older than 12 months that did not become a student account,
 * - deletes student accounts switched off more than 12 months ago (privacy policy),
 * - keeps the free Supabase project active, so it is never paused for inactivity.
 * Safe to call more often: it only removes what is already past its retention time.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const admin = createAdminClient();
  if (!admin) return Response.json({ error: "not configured" }, { status: 503 });

  const { data: enrollments, error: e1 } = await admin.rpc("delete_stale_enrollments");
  const { data: stale, error: e2 } = await admin.rpc("stale_students");
  let accounts = 0;
  for (const id of (stale ?? []) as string[]) {
    const { error } = await admin.auth.admin.deleteUser(id);
    if (error) console.error("cleanup: delete user failed", error.message);
    else accounts++;
  }
  if (e1 || e2) console.error("cleanup failed", e1?.message ?? e2?.message);
  return Response.json({ ok: !e1 && !e2, enrollments: enrollments ?? 0, accounts });
}
