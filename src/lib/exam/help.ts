import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { QuestionHelp } from "@/lib/exam/types";
import { lessonForQuestion } from "@/lib/learn/lesson-questions";
import { learnLinks, type LearnLink } from "@/lib/learn/links";
import { getSection } from "@/lib/learn/sections";

/**
 * Explanations and learning links for the review of a finished exam. Only explanations approved by
 * the instructor leave the database; other questions get links to their topic alone.
 */
export async function reviewHelp(supabase: SupabaseClient, ids: number[]): Promise<Record<number, QuestionHelp>> {
  const [{ data: topics }, { data: approved, error }] = await Promise.all([
    supabase.from("questions").select("id, section").in("id", ids),
    supabase
      .from("questions")
      .select("id, explanation, explanation_source")
      .in("id", ids)
      .eq("explanation_reviewed", true),
  ]);
  if (error) console.error("explanations for the exam review failed", error.message);
  const sectionOf = new Map((topics ?? []).map((q) => [q.id as number, q.section as string | null]));
  const explained = new Map((approved ?? []).map((q) => [q.id as number, q]));

  return Object.fromEntries(
    ids.map((id) => {
      const text = (explained.get(id)?.explanation as string | null | undefined) ?? null;
      const source = text ? ((explained.get(id)?.explanation_source as string | null) ?? null) : null;
      const links: LearnLink[] = text ? learnLinks(text, source) : [];
      const lesson = lessonForQuestion(id);
      const section = getSection(sectionOf.get(id) ?? "");
      if (lesson) links.push({ label: `Lekcja: ${lesson.title}`, href: `/panel/nauka/lekcje/${lesson.slug}` });
      else if (section) links.push({ label: `Test z działu: ${section.name}`, href: `/panel/nauka/dzialy/${section.id}` });
      return [id, { text, source, links }];
    }),
  );
}
