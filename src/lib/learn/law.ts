import data from "@/content/law-pord.json";

export type Article = { id: string; paras: string[] };

/** Articles 1–66 of Prawo o ruchu drogowym (consolidated text by Kancelaria Sejmu, 2026). */
export const PORD: Article[] = data;
export const PORD_TITLE = "Prawo o ruchu drogowym";
export const PORD_SOURCE =
  "Ustawa z dnia 20 czerwca 1997 r. Prawo o ruchu drogowym, tekst ujednolicony Kancelarii Sejmu (t.j. Dz.U. 2024 poz. 1251 ze zmianami do 2026 r.).";

export function getArticle(id: string) {
  return PORD.find((a) => a.id === id);
}

/** Anchor id of a paragraph: "ust-4a" for "4a. …", the first one is "ust-1". */
export function paraAnchor(p: string, index: number) {
  if (index === 0) return "ust-1";
  const m = p.match(/^(\d+[a-z]?)\.\s/);
  return m ? `ust-${m[1]}` : undefined;
}
