import { getArticle } from "@/lib/learn/law";
import { getSign } from "@/lib/learn/signs";

export type LearnLink = { label: string; href: string };

/**
 * Links from an explanation to our learning material: the cited articles of Prawo o ruchu
 * drogowym and every road sign named in the explanation or its legal basis.
 */
export function learnLinks(
  explanation: string,
  source: string | null,
): LearnLink[] {
  const links: LearnLink[] = [];
  const seen = new Set<string>();
  const add = (l: LearnLink) => {
    if (!seen.has(l.href)) {
      seen.add(l.href);
      links.push(l);
    }
  };

  for (const part of (source ?? "").split(";")) {
    if (!/Prawo o ruchu drogowym/.test(part)) continue;
    for (const m of part.matchAll(
      /art\. (\d+[a-z]?)(?: ust\. (\d+[a-z]?))?/g,
    )) {
      if (!getArticle(m[1])) continue;
      add({
        label: `Art. ${m[1]} Prawa o ruchu drogowym`,
        href: `/panel/nauka/przepisy/${m[1]}${m[2] ? `#ust-${m[2]}` : ""}`,
      });
    }
  }
  for (const m of `${explanation} ${source ?? ""}`.matchAll(
    /\b([A-GPT]-\d+[a-z]?)\b/g,
  )) {
    const sign = getSign(m[1]);
    if (sign)
      add({
        label: `Znak ${sign.code} w atlasie`,
        href: `/panel/nauka/znaki/${sign.code}`,
      });
  }
  return links.slice(0, 4);
}
