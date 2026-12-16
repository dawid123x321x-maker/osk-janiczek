import { cn } from "@/lib/utils";

/**
 * Full OSK logo. The graphic (triangle, car, "OŚRODEK SZKOLENIA KIEROWCÓW", arcs) comes from the
 * vectorised original; the small "PIOTR JANICZEK" line was too damaged by the JPEG source to
 * trace cleanly, so it is set as live type on the original arc.
 */
export function Logo({ className, title = "Ośrodek Szkolenia Kierowców Piotr Janiczek" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="163 178 652 555" role="img" aria-label={title} className={cn("h-auto", className)}>
      <use href="/brand/logo-grafika-bez-nazwiska.svg#logo" />
      <path id="logo-name-arc" d="M247 559 Q489 523 731 559" fill="none" />
      <text
        fill="#E6D023"
        fontSize="33"
        fontWeight="600"
        style={{ fontFamily: "var(--font-archivo), sans-serif", fontStretch: "125%" }}
      >
        <textPath href="#logo-name-arc" startOffset="50%" textAnchor="middle" textLength="472" lengthAdjust="spacing">
          PIOTR JANICZEK
        </textPath>
      </text>
    </svg>
  );
}
