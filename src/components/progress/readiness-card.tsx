import Link from "next/link";
import type { Readiness } from "@/lib/learn/readiness";
import { cn } from "@/lib/utils";

const R = 52;
const LEN = 2 * Math.PI * R;

function Gauge({ score, ready }: { score: number; ready: boolean }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className="h-24 w-24 shrink-0 sm:h-32 sm:w-32"
      aria-hidden="true"
    >
      <circle
        cx={64}
        cy={64}
        r={R}
        fill="none"
        stroke="currentColor"
        strokeWidth={11}
        className="text-white/12"
      />
      <circle
        cx={64}
        cy={64}
        r={R}
        fill="none"
        stroke={ready ? "#34d399" : "#e6d023"}
        strokeWidth={11}
        strokeLinecap="round"
        strokeDasharray={`${(LEN * score) / 100} ${LEN}`}
        transform="rotate(-90 64 64)"
      />
      <text
        x={64}
        y={64}
        textAnchor="middle"
        dy="0.1em"
        fontSize={34}
        fontWeight={800}
        fill="#ffffff"
      >
        {score}
      </text>
      <text
        x={64}
        y={86}
        textAnchor="middle"
        fontSize={11}
        fontWeight={600}
        fill="#ffffff"
        opacity={0.65}
      >
        na 100
      </text>
    </svg>
  );
}

function Tick({ done }: { done: boolean }) {
  return (
    <span
      className={cn(
        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
        done ? "bg-emerald-400 text-navy-950" : "ring-1 ring-white/30",
      )}
      aria-hidden="true"
    >
      {done && (
        <svg viewBox="0 0 12 12" className="h-3 w-3">
          <path
            d="M2.5 6.2 L5 8.6 L9.6 3.6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}

/** Exam readiness: score, level and the four criteria behind it, with the next step. */
export function ReadinessCard({
  readiness,
  compact = false,
  own = true,
}: {
  readiness: Readiness;
  compact?: boolean;
  own?: boolean;
}) {
  const { score, level, levelLabel, criteria, next } = readiness;
  const ready = level === "ready";
  const nextHref = next?.section
    ? `/panel/nauka/dzialy/${next.section.id}`
    : "/panel/egzamin";
  const nextText = !next
    ? null
    : next.criterion.id === "bank" || next.criterion.id === "weakest"
      ? next.section
        ? `Najwięcej zyskasz, ćwicząc dział „${next.section.name}”.`
        : "Ćwicz pytania z działów, których jeszcze nie znasz."
      : next.criterion.id === "streak"
        ? "Zdawaj egzaminy próbne, aż zdasz 5 pod rząd."
        : "Zdawaj egzaminy próbne i podciągnij średnią punktów.";

  return (
    <section className="rounded-3xl bg-navy-950 p-5 text-white sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        <div className="flex items-center gap-5">
          <Gauge score={score} ready={ready} />
          <div>
            <p className="text-[13px] font-bold tracking-[0.08em] text-gold-400 uppercase">
              Gotowość do egzaminu
            </p>
            <p className="mt-1 font-display text-[24px] leading-tight font-extrabold sm:text-[28px]">
              {levelLabel}
            </p>
            {nextText && own && (
              <Link
                href={nextHref}
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-gold-400 hover:text-gold-500"
              >
                {nextText} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {!compact && (
        <ul className="mt-6 grid gap-x-8 gap-y-4 border-t border-white/10 pt-5 sm:grid-cols-2">
          {criteria.map((c) => (
            <li key={c.id} className="flex gap-3">
              <Tick done={c.progress >= 1} />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold">{c.title}</p>
                <p className="text-[14px] text-white/70">
                  {c.value}{" "}
                  <span className="text-white/45">· cel: {c.goal}</span>
                </p>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/12">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      c.progress >= 1 ? "bg-emerald-400" : "bg-gold-500",
                    )}
                    style={{ width: `${Math.round(c.progress * 100)}%` }}
                  />
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {compact && (
        <Link
          href="/panel/postepy"
          className="mt-4 inline-block text-[13px] font-semibold text-white/70 hover:text-white"
        >
          Z czego to wynika: Moje postępy →
        </Link>
      )}

      {!compact && (
        <p className="mt-5 text-[12px] leading-relaxed text-white/50">
          To nasz wskaźnik, a nie wynik egzaminu. Liczymy go z opanowanych
          pytań, najsłabszego działu oraz serii i średniej egzaminów próbnych.
          100 pokazujemy dopiero wtedy, gdy wszystkie cztery warunki są
          spełnione.
        </p>
      )}
    </section>
  );
}
