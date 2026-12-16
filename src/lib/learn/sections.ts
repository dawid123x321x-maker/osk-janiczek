import data from "@/content/sections.json";

export type Section = { id: string; name: string; count: number };

/** Learning sections of the official question bank (our own grouping by topic). */
export const SECTIONS: Section[] = data;

export function getSection(id: string) {
  return SECTIONS.find((s) => s.id === id);
}
