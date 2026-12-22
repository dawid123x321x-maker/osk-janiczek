import Link from "next/link";
import { SignImage } from "@/components/learn/sign-image";
import { DiagramPlayer } from "@/components/lessons/diagram-player";
import { ExamFigure } from "@/components/lessons/exam-figure";
import { SituationDiagram } from "@/components/lessons/situation-diagram";
import type { LawRef, LessonBlock } from "@/lib/learn/lesson-types";
import { getSign } from "@/lib/learn/signs";

export function LawChips({ law }: { law: LawRef[] }) {
  if (!law.length) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {law.map((l) => (
        <li key={l.label}>
          {l.href ? (
            <Link
              href={l.href}
              className="inline-flex items-center rounded-full bg-navy-100/60 px-3 py-1.5 text-[13px] font-semibold text-navy-800 hover:bg-navy-100"
            >
              {l.label} →
            </Link>
          ) : (
            <span className="inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-navy-900/10">
              {l.label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Legend({
  priority,
  tram,
  walker,
  officer,
  order,
  emergency,
  hazard,
}: {
  order: boolean;
  emergency: boolean;
  hazard: boolean;
  priority: boolean;
  tram: boolean;
  walker: boolean;
  officer: boolean;
}) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-600">
      <li className="flex items-center gap-1.5">
        <span className="h-3.5 w-2.5 rounded-[3px] bg-gold-500 ring-1 ring-navy-950" />
        Ty
      </li>
      {order && (
        <li className="flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-full bg-navy-950 text-[9px] font-extrabold text-white">
            1
          </span>
          kolejność przejazdu
        </li>
      )}
      {priority && (
        <li className="flex items-center gap-1.5">
          <span className="h-2 w-5 rounded-full bg-gold-500/60" />
          droga z pierwszeństwem
        </li>
      )}
      {walker && (
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#0e7c66]" />
          pieszy
        </li>
      )}
      {officer && (
        <li className="flex items-center gap-1.5">
          <span className="h-1.5 w-3.5 rounded-full bg-[#1d3f8f]" />
          kierujący ruchem (ramiona)
        </li>
      )}
      {tram && (
        <li className="flex items-center gap-1.5">
          <span className="h-3.5 w-2.5 rounded-[3px] bg-[#c8102e]" />
          tramwaj
        </li>
      )}
      {emergency && (
        <li className="flex items-center gap-1.5">
          <span className="relative h-3.5 w-2.5 overflow-hidden rounded-[3px] bg-white ring-1 ring-navy-950">
            <span className="absolute inset-x-0 top-1/2 h-1 bg-[#e5322d]" />
          </span>
          pojazd uprzywilejowany
        </li>
      )}
      {hazard && (
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff8a00]" />
          kierunkowskaz lub światła awaryjne
        </li>
      )}
    </ul>
  );
}

type Diagram = Extract<LessonBlock, { kind: "diagram" }>;
type Figure = Extract<LessonBlock, { kind: "figure" }>;
type Drawing = Diagram | Figure;

function DiagramFigure({ b, id }: { b: Drawing; id: string }) {
  if (b.kind === "figure") {
    return (
      <figure className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
        <div className="p-3 pb-0">
          <ExamFigure figure={b.figure} id={id} label={`${b.title}. ${b.text}`} />
        </div>
        <figcaption className="flex flex-1 flex-col gap-3 p-5">
          <p className="font-display text-[17px] font-extrabold text-navy-950">{b.title}</p>
          <p className="flex-1 text-[15px] leading-relaxed text-navy-950">{b.text}</p>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-navy-900/10">
      <div className="p-3 pb-0">
        <DiagramPlayer title={b.title}>
          <SituationDiagram diagram={b.diagram} id={id} label={`${b.title}. ${b.text}`} />
        </DiagramPlayer>
      </div>
      <figcaption className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-display text-[17px] font-extrabold text-navy-950">
          {b.title}
        </p>
        <p className="flex-1 text-[15px] leading-relaxed text-navy-950">{b.text}</p>
        <Legend
          priority={Boolean(b.diagram.priority?.length)}
          tram={b.diagram.vehicles.some((v) => v.kind === "tram")}
          walker={Boolean(b.diagram.walkers?.length)}
          officer={Boolean(b.diagram.officer)}
          emergency={b.diagram.vehicles.some((v) => v.kind === "emergency")}
          hazard={b.diagram.vehicles.some((v) => v.hazard)}
          order={
            b.diagram.vehicles.some((v) => v.order) ||
            Boolean(b.diagram.walkers?.some((w) => w.order))
          }
        />
      </figcaption>
    </figure>
  );
}

/** Renders a part of a lesson; consecutive diagrams are laid out side by side. */
export function LessonBlocks({ blocks, id }: { blocks: LessonBlock[]; id: string }) {
  const groups: (LessonBlock | Drawing[])[] = [];
  for (const b of blocks) {
    const last = groups[groups.length - 1];
    if (b.kind === "diagram" || b.kind === "figure") {
      if (Array.isArray(last)) last.push(b);
      else groups.push([b]);
    } else groups.push(b);
  }

  return (
    <div className="space-y-5">
      {groups.map((g, i) => {
        if (Array.isArray(g)) {
          return (
            <div key={i} className="grid gap-4 sm:grid-cols-2">
              {g.map((b, k) => (
                <DiagramFigure key={k} b={b} id={`${id}-${i}-${k}`} />
              ))}
            </div>
          );
        }
        switch (g.kind) {
          case "text":
            return (
              <p key={i} className="max-w-[68ch] text-[17px] leading-relaxed text-navy-950">
                {g.text}
              </p>
            );
          case "rule":
            return (
              <div
                key={i}
                className="rounded-3xl border-l-4 border-gold-500 bg-white p-5 ring-1 ring-navy-900/10 sm:p-6"
              >
                <p className="font-display text-[18px] leading-snug font-extrabold text-navy-950">
                  {g.title}
                </p>
                <p className="mt-2 text-[16px] leading-relaxed text-navy-950">{g.text}</p>
                <LawChips law={g.law} />
              </div>
            );
          case "signs":
            return (
              <div
                key={i}
                className="flex flex-col gap-4 rounded-3xl bg-navy-950 p-5 text-white sm:flex-row sm:items-center sm:p-6"
              >
                <ul className="flex flex-wrap gap-3 sm:max-w-[60%] sm:shrink-0">
                  {g.codes.map((code) => {
                    const s = getSign(code);
                    return (
                      <li key={code}>
                        <Link
                          href={`/panel/nauka/znaki/${code}`}
                          className="flex w-[68px] flex-col items-center gap-1.5 rounded-2xl bg-white p-2 text-navy-950 transition hover:-translate-y-0.5"
                          title={s ? `${s.code} „${s.name}”` : code}
                        >
                          <SignImage code={code} image={s?.image ?? true} className="w-12" />
                          <span className="text-[12px] font-bold">{code}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-[15px] leading-relaxed text-white/85">{g.text}</p>
              </div>
            );
          case "list":
            return (
              <ul key={i} className="list-disc space-y-1 pl-5 text-[16px] text-navy-950">
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
