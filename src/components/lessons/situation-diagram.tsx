import type {
  Approach,
  Diagram,
  DiagramVehicle,
  DiagramWalker,
  RoadSpot,
  Signal,
} from "@/lib/learn/lesson-types";

/*
 * Top-down sketch of a traffic situation, drawn for the approach from the south (bottom)
 * and rotated for the other arms. Right-hand traffic: you come up the right lane.
 */

const C = 160;
const HALF = 36; // half of the carriageway width
const LANE = 18; // offset of a lane centre from the road axis
const RING = 68; // roundabout: radius of the ring lane centre
const ISLAND = 44;
const RING_OUT = 92;

const ANGLE: Record<Approach, number> = { S: 0, W: 90, N: 180, E: 270 };
const OUTWARD: Record<Approach, [number, number]> = {
  S: [0, 1],
  W: [-1, 0],
  N: [0, -1],
  E: [1, 0],
};

const ASPHALT = "#465063";
const GOLD = "#e6d023";
const NAVY = "#0f1d38";

function rot([x, y]: [number, number], deg: number): [number, number] {
  const r = (deg * Math.PI) / 180;
  const dx = x - C;
  const dy = y - C;
  return [
    C + dx * Math.cos(r) - dy * Math.sin(r),
    C + dx * Math.sin(r) + dy * Math.cos(r),
  ];
}

const polar = (deg: number, r = RING): [number, number] => [
  C + r * Math.cos((deg * Math.PI) / 180),
  C + r * Math.sin((deg * Math.PI) / 180),
];
const pt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** Movement path for a vehicle coming from the south, in local coordinates. */
function crossPath(move: DiagramVehicle["move"], tram: boolean) {
  const x = C + LANE;
  const y0 = tram ? 214 : 230;
  switch (move) {
    case "left":
      return `M${x} ${y0} L${x} ${C + HALF} C${x} ${C} ${C} ${C - LANE} ${C - HALF - 10} ${C - LANE} L40 ${C - LANE}`;
    case "right":
      return `M${x} ${y0} L${x} ${C + HALF} C${x} ${C + LANE + 6} ${C + HALF - 4} ${C + LANE} ${C + HALF + 10} ${C + LANE} L290 ${C + LANE}`;
    case "straight":
      return `M${x} ${y0} L${x} 40`;
    default:
      return null;
  }
}

/** Entry from the south arm onto the ring, a short way round. */
function entryPath() {
  const a = polar(75);
  const b = polar(8);
  return `M${C + LANE} 262 L${pt(a)} A${RING} ${RING} 0 0 0 ${pt(b)}`;
}

/** A vehicle on the ring at `deg` continuing anticlockwise to the north exit, or just ahead. */
function ringPath(deg: number, through: boolean) {
  const from = polar(deg - 16);
  if (!through) {
    const to = polar(deg - 58);
    return `M${pt(from)} A${RING} ${RING} 0 0 0 ${pt(to)}`;
  }
  const to = polar(-75);
  const large = deg - 16 + 75 > 180 ? 1 : 0;
  return `M${pt(from)} A${RING} ${RING} 0 ${large} 0 ${pt(to)} L${C + LANE} 30`;
}

const BLINK = "#ff8a00";

function Blinkers({ side, half }: { side?: "left" | "right"; half: number }) {
  if (!side) return null;
  const x = side === "left" ? -11 : 11;
  return (
    <g fill={BLINK} stroke="#ffffff" strokeWidth={1}>
      <circle cx={x} cy={-half + 3} r={3.6} />
      <circle cx={x} cy={half - 3} r={3.6} />
    </g>
  );
}

function Car({
  you,
  tram,
  truck,
  blink,
}: {
  you?: boolean;
  tram?: boolean;
  truck?: boolean;
  blink?: "left" | "right";
}) {
  if (truck) {
    return (
      <g>
        <rect x={-12} y={-34} width={24} height={14} rx={4} fill="#ffffff" stroke={NAVY} strokeWidth={1.5} />
        <rect x={-9} y={-30} width={18} height={6} rx={2} fill={NAVY} opacity={0.85} />
        <rect x={-13} y={-18} width={26} height={52} rx={3} fill="#d9dee7" stroke={NAVY} strokeWidth={1.5} />
        <Blinkers side={blink} half={34} />
      </g>
    );
  }
  if (tram) {
    return (
      <g>
        <rect x={-11} y={-34} width={22} height={68} rx={6} fill="#c8102e" />
        <rect x={-8} y={-30} width={16} height={9} rx={3} fill="#f4f6fa" opacity={0.85} />
        <rect x={-8} y={-14} width={16} height={36} rx={2} fill="#9b0c23" />
      </g>
    );
  }
  return (
    <g>
      <rect
        x={-10}
        y={-17}
        width={20}
        height={34}
        rx={6}
        fill={you ? GOLD : "#ffffff"}
        stroke={NAVY}
        strokeWidth={1.5}
      />
      <rect x={-7} y={-10} width={14} height={7} rx={2} fill={NAVY} opacity={0.85} />
      <rect x={-7} y={8} width={14} height={4} rx={1.5} fill={NAVY} opacity={0.5} />
      <Blinkers side={blink} half={17} />
    </g>
  );
}

function Badge({ at, n, you }: { at: [number, number]; n: number; you?: boolean }) {
  return (
    <g transform={`translate(${pt(at)})`}>
      <circle r={11} fill={you ? GOLD : NAVY} stroke="#ffffff" strokeWidth={2} />
      <text
        textAnchor="middle"
        dy="0.36em"
        fontSize={13}
        fontWeight={800}
        fill={you ? NAVY : "#ffffff"}
      >
        {n}
      </text>
    </g>
  );
}

function Arrow({ d, you, id }: { d: string; you?: boolean; id: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={you ? GOLD : "#ffffff"}
      strokeWidth={you ? 3.5 : 2.5}
      strokeDasharray={you ? undefined : "7 5"}
      strokeLinecap="round"
      strokeLinejoin="round"
      markerEnd={`url(#${id}-${you ? "you" : "other"})`}
      opacity={0.95}
    />
  );
}


const isRing = (a: DiagramVehicle["at"]): a is { ring: number } =>
  typeof a === "object" && "ring" in a;
const isArm = (a: DiagramVehicle["at"]): a is Approach => typeof a === "string";

const LAMP: Record<"red" | "yellow" | "green", string> = {
  red: "#e5322d",
  yellow: "#f6b400",
  green: "#1fb35a",
};

/** Signal head S-1 (and a lit green arrow S-2 beside it), drawn upright. */
function Lights({
  at,
  signal,
  arrow,
}: {
  at: [number, number];
  signal: Signal;
  arrow?: "left" | "right";
}) {
  const lit = (c: "red" | "yellow" | "green") =>
    signal === c ||
    (signal === "redyellow" && (c === "red" || c === "yellow"));
  return (
    <g transform={`translate(${pt(at)})`}>
      <rect x={-9} y={-23} width={18} height={46} rx={5} fill={NAVY} stroke="#ffffff" strokeWidth={1.5} />
      {(["red", "yellow", "green"] as const).map((c, k) => (
        <circle
          key={c}
          cx={0}
          cy={-13 + k * 13}
          r={5}
          fill={lit(c) ? LAMP[c] : "#2c3850"}
        />
      ))}
      {arrow && (
        <g transform="translate(17 10)">
          <rect x={-8} y={-8} width={16} height={16} rx={4} fill={NAVY} stroke="#ffffff" strokeWidth={1.5} />
          <path
            d={arrow === "right" ? "M-4 0 H3 M0 -3.5 L3.5 0 L0 3.5" : "M4 0 H-3 M0 -3.5 L-3.5 0 L0 3.5"}
            stroke={LAMP.green}
            strokeWidth={2.4}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
}

/** Person directing traffic seen from above: the shoulder line points to the arms that may go. */
function Officer({ open }: { open: "NS" | "WE" }) {
  return (
    <g transform={`translate(${C} ${C}) rotate(${open === "NS" ? 90 : 0})`}>
      <circle r={17} fill="#ffffff" opacity={0.9} />
      <rect x={-12} y={-5} width={24} height={10} rx={5} fill="#1d3f8f" />
      <circle r={5.5} fill="#f4f6fa" stroke={NAVY} strokeWidth={1.5} />
    </g>
  );
}

function Walker({ at, order }: { at: [number, number]; order?: number }) {
  return (
    <g transform={`translate(${pt(at)})`}>
      <circle r={9} fill="#0e7c66" stroke="#ffffff" strokeWidth={2} />
      <circle cy={-1.5} r={3} fill="#ffffff" />
      <path d="M-4 5 Q0 0 4 5" stroke="#ffffff" strokeWidth={2} fill="none" strokeLinecap="round" />
      {order && <Badge at={[14, -12]} n={order} />}
    </g>
  );
}

function Zebra({ x0, x1, y0, y1 }: { x0: number; x1: number; y0: number; y1: number }) {
  const stripes = [];
  for (let x = x0 + 3; x < x1 - 4; x += 9) {
    stripes.push(<rect key={x} x={x} y={y0} width={5} height={y1 - y0} fill="#ffffff" opacity={0.9} />);
  }
  return <g>{stripes}</g>;
}

const CROSS_Y0 = C + HALF + 8;
const CROSS_Y1 = C + HALF + 24;

function walkerPoint(w: DiagramWalker): [number, number] {
  if (typeof w.at === "object") return [w.at.x, w.at.y];
  return rot([C + (w.offset ?? 0) * LANE, (CROSS_Y0 + CROSS_Y1) / 2], ANGLE[w.at]);
}

/** A straight stretch of road seen from above, for overtaking and crossings outside junctions. */
function RoadDiagram({ diagram, id, label }: { diagram: Diagram; id: string; label: string }) {
  const lanes = diagram.lanes ?? ["down", "up"];
  const W = 36;
  const left = C - (lanes.length * W) / 2;
  const laneX = (i: number) => left + W / 2 + i * W;
  const pathFor = (v: DiagramVehicle, spot: RoadSpot) => {
    const up = lanes[spot.lane] === "up";
    const x = laneX(spot.lane);
    const y = spot.y + (up ? -22 : 22);
    if (v.move === "overtake" || v.move === "overtake-right") {
      const xl = laneX(spot.lane + (v.move === "overtake" ? -1 : 1));
      return `M${x} ${y} C${x} ${y - 30} ${xl} ${y - 40} ${xl} ${y - 70} L${xl} ${y - 150} C${xl} ${y - 180} ${x} ${y - 190} ${x} ${y - 220}`;
    }
    if (v.move === "straight") return `M${x} ${y} L${x} ${up ? Math.max(24, y - 200) : Math.min(296, y + 200)}`;
    return null;
  };

  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={label} className="h-auto w-full">
      <Markers id={id} />
      <rect width={320} height={320} rx={18} fill="#e7ebe1" />
      <rect x={left} y={0} width={lanes.length * W} height={320} fill={ASPHALT} />
      {[left + 3, left + lanes.length * W - 3].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={320} stroke="#ffffff" strokeWidth={1.5} opacity={0.7} />
      ))}
      {lanes.slice(1).map((dir, i) => {
        const x = left + (i + 1) * W;
        const axis = dir !== lanes[i];
        if (axis && diagram.solidAxis) {
          return (
            <g key={x}>
              <line x1={x - 2.5} y1={0} x2={x - 2.5} y2={320} stroke="#ffffff" strokeWidth={2} />
              <line x1={x + 2.5} y1={0} x2={x + 2.5} y2={320} stroke="#ffffff" strokeWidth={2} />
            </g>
          );
        }
        return (
          <line
            key={x}
            x1={x}
            y1={0}
            x2={x}
            y2={320}
            stroke="#ffffff"
            strokeWidth={2}
            strokeDasharray={axis ? "16 10" : "10 14"}
            opacity={0.85}
          />
        );
      })}
      {diagram.crossingY !== undefined && (
        <Zebra x0={left} x1={left + lanes.length * W} y0={diagram.crossingY - 9} y1={diagram.crossingY + 9} />
      )}
      {diagram.vehicles.map((v, i) => {
        if (typeof v.at !== "object" || !("lane" in v.at)) return null;
        const d = pathFor(v, v.at);
        return d ? <Arrow key={`a${i}`} d={d} you={v.you} id={id} /> : null;
      })}
      {diagram.vehicles.map((v, i) => {
        if (typeof v.at !== "object" || !("lane" in v.at)) return null;
        const up = lanes[v.at.lane] === "up";
        return (
          <g key={`v${i}`} transform={`translate(${laneX(v.at.lane)} ${v.at.y}) rotate(${up ? 0 : 180})`}>
            <Car you={v.you} truck={v.kind === "truck"} blink={v.blink} />
          </g>
        );
      })}
      {diagram.walkers?.map((w, i) => (
        <Walker key={`w${i}`} at={walkerPoint(w)} order={w.order} />
      ))}
      {diagram.vehicles.map((v, i) => {
        if (!v.order || typeof v.at !== "object" || !("lane" in v.at)) return null;
        const x = laneX(v.at.lane);
        const side = v.at.lane === 0 ? -1 : 1;
        return <Badge key={`b${i}`} at={[x + side * 26, v.at.y + 16]} n={v.order} you={v.you} />;
      })}
    </svg>
  );
}

function Markers({ id }: { id: string }) {
  return (
    <defs>
      {(["you", "other"] as const).map((k) => (
        <marker
          key={k}
          id={`${id}-${k}`}
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth={k === "you" ? 3.2 : 3.6}
          markerHeight={k === "you" ? 3.2 : 3.6}
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill={k === "you" ? GOLD : "#ffffff"} />
        </marker>
      ))}
    </defs>
  );
}

export function SituationDiagram({
  diagram,
  id,
  label,
}: {
  diagram: Diagram;
  id: string;
  label: string;
}) {
  if (diagram.layout === "road") return <RoadDiagram diagram={diagram} id={id} label={label} />;
  const round = diagram.layout === "roundabout";
  const arms: Approach[] = ["S", "W", "N", "E"];
  const signGap = round ? 270 : 224;

  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label={label}
      className="h-auto w-full"
    >
      <Markers id={id} />

      <rect width={320} height={320} rx={18} fill="#e7ebe1" />

      {/* roads */}
      <rect x={C - HALF} y={0} width={HALF * 2} height={320} fill={ASPHALT} />
      <rect x={0} y={C - HALF} width={320} height={HALF * 2} fill={ASPHALT} />
      {round && (
        <>
          <circle cx={C} cy={C} r={RING_OUT} fill={ASPHALT} />
          <circle cx={C} cy={C} r={ISLAND} fill="#cfd8c4" stroke="#ffffff" strokeWidth={2} />
          <circle cx={C} cy={C} r={ISLAND - 12} fill="#bccaae" />
        </>
      )}

      {/* centre lines on the arms */}
      {arms.map((a) => (
        <g key={a} transform={`rotate(${ANGLE[a]} ${C} ${C})`}>
          <line
            x1={C}
            y1={320}
            x2={C}
            y2={round ? C + RING_OUT + 2 : C + HALF + 4}
            stroke="#ffffff"
            strokeWidth={2}
            strokeDasharray="12 10"
            opacity={0.8}
          />
        </g>
      ))}
      {round && (
        <circle
          cx={C}
          cy={C}
          r={RING}
          fill="none"
          stroke="#ffffff"
          strokeWidth={1.5}
          strokeDasharray="8 9"
          opacity={0.45}
        />
      )}

      {/* tram tracks */}
      {diagram.tram === "NS" &&
        [C - LANE, C + LANE].flatMap((x) =>
          [-4, 4].map((o) => (
            <line
              key={`${x}${o}`}
              x1={x + o}
              y1={0}
              x2={x + o}
              y2={320}
              stroke="#aeb6c4"
              strokeWidth={1.5}
            />
          )),
        )}

      {/* zebra crossings */}
      {diagram.crossings?.map((a) => (
        <g key={`z${a}`} transform={`rotate(${ANGLE[a]} ${C} ${C})`}>
          <Zebra x0={C - HALF} x1={C + HALF} y0={CROSS_Y0} y1={CROSS_Y1} />
        </g>
      ))}

      {/* road with priority, like the thick line on plates T-6 */}
      {diagram.priority && diagram.priority.length > 0 && (
        <path
          d={diagram.priority
            .map((a, i) => {
              const end = rot([C, 320], ANGLE[a]);
              return i === 0 ? `M${pt(end)} L${C} ${C}` : `L${pt(end)}`;
            })
            .join(" ")}
          fill="none"
          stroke={GOLD}
          strokeWidth={9}
          strokeLinejoin="round"
          opacity={0.55}
        />
      )}

      {/* give-way and stop lines */}
      {diagram.signs?.map((s) => {
        const yield_ = s.codes.includes("A-7");
        const stop = s.codes.includes("B-20");
        if (!yield_ && !stop) return null;
        const y = round ? C + RING_OUT + 4 : C + HALF + 5;
        return (
          <g key={`l${s.at}`} transform={`rotate(${ANGLE[s.at]} ${C} ${C})`}>
            <line
              x1={C + 2}
              y1={y}
              x2={C + HALF}
              y2={y}
              stroke="#ffffff"
              strokeWidth={stop ? 4 : 3}
              strokeDasharray={stop ? undefined : "4 3"}
            />
          </g>
        );
      })}

      {/* movement arrows */}
      {diagram.vehicles.map((v, i) => {
        let d: string | null = null;
        if (isRing(v.at)) {
          d = ringPath(v.at.ring, Boolean(v.move));
          return <Arrow key={`a${i}`} d={d} you={v.you} id={id} />;
        }
        if (!isArm(v.at)) return null;
        d = round ? (v.move ? entryPath() : null) : crossPath(v.move, v.kind === "tram");
        if (!d) return null;
        return (
          <g key={`a${i}`} transform={`rotate(${ANGLE[v.at]} ${C} ${C})`}>
            <Arrow d={d} you={v.you} id={id} />
          </g>
        );
      })}

      {/* vehicles */}
      {diagram.vehicles.map((v, i) => {
        if (isRing(v.at)) {
          const p = polar(v.at.ring);
          return (
            <g key={`v${i}`} transform={`translate(${pt(p)}) rotate(${v.at.ring})`}>
              <Car you={v.you} blink={v.blink} />
            </g>
          );
        }
        if (!isArm(v.at)) return null;
        const tram = v.kind === "tram";
        const y = round ? 280 : tram ? 256 : 252;
        return (
          <g key={`v${i}`} transform={`rotate(${ANGLE[v.at]} ${C} ${C}) translate(${C + LANE} ${y})`}>
            <Car you={v.you} tram={tram} blink={v.blink} />
          </g>
        );
      })}

      {/* signs, kept upright, stacked away from the junction */}
      {diagram.signs?.map((s) => {
        const [ax, ay] = rot([C + HALF + 20, signGap], ANGLE[s.at]);
        const [ox, oy] = OUTWARD[s.at];
        return s.codes.map((code, k) => (
          <g key={`${s.at}${code}`}>
            <rect
              x={ax - 15 + ox * k * 32}
              y={ay - 15 + oy * k * 32}
              width={30}
              height={30}
              rx={7}
              fill="#ffffff"
              opacity={0.92}
            />
            <image
              href={`/znaki/${code}.svg`}
              x={ax - 12 + ox * k * 32}
              y={ay - 12 + oy * k * 32}
              width={24}
              height={24}
            />
          </g>
        ));
      })}

      {diagram.lights?.map((l) => (
        <Lights
          key={`s${l.at}`}
          at={rot([C + HALF + 16, C + HALF + 30], ANGLE[l.at])}
          signal={l.signal}
          arrow={l.arrow}
        />
      ))}
      {diagram.officer && <Officer open={diagram.officer.open} />}
      {diagram.walkers?.map((w, i) => (
        <Walker key={`w${i}`} at={walkerPoint(w)} order={w.order} />
      ))}

      {/* order of passage */}
      {diagram.vehicles.map((v, i) => {
        if (!v.order) return null;
        let at: [number, number];
        if (isRing(v.at)) at = polar(v.at.ring, RING_OUT + 14);
        else if (!isArm(v.at)) return null;
        else {
          const tram = v.kind === "tram";
          at = rot([C + LANE - 26, round ? 292 : tram ? 286 : 270], ANGLE[v.at]);
        }
        return <Badge key={`b${i}`} at={at} n={v.order} you={v.you} />;
      })}
    </svg>
  );
}
