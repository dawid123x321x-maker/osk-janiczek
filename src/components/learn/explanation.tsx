import Link from "next/link";
import type { LearnLink } from "@/lib/learn/links";

/** Approved explanation of a question: text, legal basis and links to our learning material. */
export function Explanation({
  text,
  source,
  links,
}: {
  text: string | null;
  source: string | null;
  links: LearnLink[];
}) {
  return (
    <>
      {text && (
        <p className="mt-2 text-[15px] leading-relaxed text-navy-950">{text}</p>
      )}
      {source && (
        <p className="mt-2 text-[13px] font-medium text-slate-600">
          Podstawa: {source}
        </p>
      )}
      {links.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                target="_blank"
                className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-navy-800 ring-1 ring-navy-900/15 hover:ring-navy-900/35"
              >
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
