"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const MOVE_MS = 1700;
const GAP_MS = 350;

type Mover = {
  body: SVGGElement;
  path: SVGPathElement;
  length: number;
  start: string;
  fixed: boolean;
};
type Walker = {
  el: SVGGElement;
  from: [number, number];
  to: [number, number];
  start: string;
};
type Step = { order: number; movers: Mover[]; walkers: Walker[] };

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const pair = (s: string): [number, number] => {
  const [x, y] = s.split(" ").map(Number);
  return [x, y];
};

/** Collects the steps of a diagram: vehicles and pedestrians grouped by their order badge. */
function readSteps(root: HTMLElement): Step[] {
  const movers: (Mover & { order: number })[] = [];
  root.querySelectorAll<SVGGElement>("g[data-veh]").forEach((g) => {
    const path = g.querySelector<SVGPathElement>("path[data-anim]");
    const body = g.querySelector<SVGGElement>("g[data-body]");
    if (!path || !body) return;
    movers.push({
      body,
      path,
      length: path.getTotalLength(),
      start: body.getAttribute("transform") ?? "",
      fixed: g.hasAttribute("data-fixed"),
      order: Number(g.dataset.order) || 0,
    });
  });
  const walkers: (Walker & { order: number })[] = [];
  root.querySelectorAll<SVGGElement>("g[data-walk]").forEach((el) => {
    const order = Number(el.dataset.order) || 0;
    if (!order || !el.dataset.to || !el.dataset.from) return;
    walkers.push({
      el,
      from: pair(el.dataset.from),
      to: pair(el.dataset.to),
      start: el.getAttribute("transform") ?? "",
      order,
    });
  });
  const ordered = movers.some((m) => m.order) || walkers.length > 0;
  // Without order badges everybody moves at once; with them, unnumbered vehicles stay put.
  const orders = ordered
    ? [
        ...new Set([
          ...movers.map((m) => m.order),
          ...walkers.map((w) => w.order),
        ]),
      ]
        .filter(Boolean)
        .sort((a, b) => a - b)
    : [0];
  return orders
    .map((order) => ({
      order,
      movers: movers.filter((m) => (ordered ? m.order === order : true)),
      walkers: walkers.filter((w) => w.order === order),
    }))
    .filter((s) => s.movers.length + s.walkers.length > 0);
}

function place(m: Mover, t: number) {
  const p = m.path.getPointAtLength(m.length * t);
  if (m.fixed) {
    const rot = /rotate\(([^)]+)\)/.exec(m.start)?.[1] ?? "0";
    m.body.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${rot})`);
    return;
  }
  const a = m.path.getPointAtLength(Math.max(0, m.length * t - 1));
  const b = m.path.getPointAtLength(Math.min(m.length, m.length * t + 1));
  const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
  m.body.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${deg})`);
}

function walk(w: Walker, t: number) {
  const x = w.from[0] + (w.to[0] - w.from[0]) * t;
  const y = w.from[1] + (w.to[1] - w.from[1]) * t;
  w.el.setAttribute("transform", `translate(${x} ${y})`);
}

/** Plays a situation diagram: vehicles drive their arrows in the order of their numbers. */
export function DiagramPlayer({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const steps = useRef<Step[]>([]);
  const frame = useRef(0);
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (root.current) {
      steps.current = readSteps(root.current);
      setCount(steps.current.length);
    }
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current);
    for (const s of steps.current) {
      s.movers.forEach((m) => m.body.setAttribute("transform", m.start));
      s.walkers.forEach((w) => w.el.setAttribute("transform", w.start));
    }
  }, []);

  const play = useCallback(() => {
    reset();
    const list = steps.current;
    if (!list.length) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const move = reduced ? 1 : MOVE_MS;
    const slot = move + (reduced ? 900 : GAP_MS);
    setState("playing");
    const t0 = performance.now();
    const tick = (now: number) => {
      const elapsed = now - t0;
      const i = Math.min(list.length - 1, Math.floor(elapsed / slot));
      setStep(list[i].order || i + 1);
      list.forEach((s, k) => {
        const t =
          k < i ? 1 : k > i ? 0 : Math.min(1, (elapsed - k * slot) / move);
        if (k > i) return;
        const e = ease(t);
        s.movers.forEach((m) => place(m, e));
        s.walkers.forEach((w) => walk(w, e));
      });
      if (elapsed < list.length * slot)
        frame.current = requestAnimationFrame(tick);
      else setState("done");
    };
    frame.current = requestAnimationFrame(tick);
  }, [reset]);

  const back = () => {
    reset();
    setState("idle");
    setStep(0);
  };

  const label =
    state === "idle"
      ? count > 1
        ? `${count} kroki ruchu`
        : "Zobacz, kto jedzie"
      : state === "playing"
        ? count > 1
          ? `Jedzie numer ${step}`
          : "W ruchu"
        : "Koniec";

  return (
    <div>
      <div ref={root}>{children}</div>
      {count > 0 && (
        <div className="mt-2 flex items-center justify-between gap-3 px-1">
          <span
            className="text-[13px] font-semibold text-navy-700"
            aria-live="polite"
          >
            {label}
          </span>
          <div className="flex gap-2">
            {state !== "idle" && (
              <button
                type="button"
                onClick={back}
                className="rounded-full px-3 py-1.5 text-[13px] font-bold text-navy-800 ring-1 ring-navy-900/15 transition hover:bg-navy-100"
              >
                Od nowa
              </button>
            )}
            <button
              type="button"
              onClick={play}
              disabled={state === "playing"}
              aria-label={`Odtwórz ruch na schemacie: ${title}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3.5 py-1.5 text-[13px] font-bold text-white transition hover:bg-navy-800 disabled:opacity-60"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                <path d="M2.5 1.5 L10 6 L2.5 10.5 Z" fill="currentColor" />
              </svg>
              {state === "done" ? "Jeszcze raz" : "Odtwórz"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
