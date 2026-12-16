import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createAnonServerClient } from "@/lib/supabase/server";

export type Announcement = { id: string; title: string; body: string | null; createdAt: string };

/** Published announcements for the public site. RLS hides drafts, expired ones and student-only ones. */
export async function getSiteAnnouncements(): Promise<Announcement[]> {
  "use cache";
  cacheTag("announcements");
  cacheLife("hours");
  const supabase = createAnonServerClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("announcements")
    .select("id, title, body, created_at")
    .in("audience", ["site", "both"])
    .order("created_at", { ascending: false })
    .limit(3);
  return (data ?? []).map((a) => ({ id: a.id, title: a.title, body: a.body, createdAt: a.created_at }));
}
