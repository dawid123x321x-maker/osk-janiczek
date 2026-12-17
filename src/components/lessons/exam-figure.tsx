import type { ExamFigure as Figure } from "@/lib/learn/lesson-types";

/*
 * Simple top-down (and one side-view) drawings of practical exam tasks.
 * Distances on the manoeuvring area follow drawing no. 1 of the exam regulation for category B,
 * at 7 px per metre; parking drawings are schematic.
 */

const ASPHALT = "#465063";
const GRASS = "#e7ebe1";
const NAVY = "#0f1d38";
const GOLD = "#e6d023";
const CONE = "#ff8a00";
const PATH = "#f0de4a";
const BACK = "#7fd1ff";

/** Car seen from above, nose pointing up before rotation; 1.8 × 4.2 m at 7 px/m. */
function Car({
  x,
  y,
  angle = 0,
  you = false,
}: {
  x: number;
  y: number;
  angle?: number;
  you?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect
        x={-6.5}
        y={-14.5}
        width={13}
        height={29}
        rx={3.5}
        fill={you ? GOLD : "#ffffff"}
        stroke={NAVY}
        strokeWidth={1.3}
      />
      <rect
        x={-5}
        y={-9}
        width={10}
        height={5}
        rx={1.5}
        fill={NAVY}
        opacity={0.85}
      />
      <rect
        x={-5}
        y={7}
        width={10}
        height={3}
        rx={1}
        fill={NAVY}
        opacity={0.5}
      />
    </g>
  );
}

function Cone({ x, y }: { x: number; y: number }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={3.6}
      fill={CONE}
      stroke="#ffffff"
      strokeWidth={1.2}
    />
  );
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
  light = false,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  light?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={10.5}
      fontWeight={700}
      fill={light ? "#ffffff" : NAVY}
      style={{ fontFamily: "inherit" }}
    >
      {children}
    </text>
  );
}

function Markers({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={`${id}-fwd`}
        viewBox="0 0 10 10"
        refX={6}
        refY={5}
        markerWidth={5}
        markerHeight={5}
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" fill={PATH} />
      </marker>
      <marker
        id={`${id}-back`}
        viewBox="0 0 10 10"
        refX={6}
        refY={5}
        markerWidth={5}
        markerHeight={5}
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" fill={BACK} />
      </marker>
    </defs>
  );
}

const fwd = (id: string) => ({
  fill: "none",
  stroke: PATH,
  strokeWidth: 2.2,
  strokeDasharray: "6 5",
  markerEnd: `url(#${id}-fwd)`,
});
const back = (id: string) => ({
  fill: "none",
  stroke: BACK,
  strokeWidth: 2.2,
  strokeDasharray: "2 4",
  strokeLinecap: "round" as const,
  markerEnd: `url(#${id}-back)`,
});

/** Drawing no. 1: lane 3 m wide, start/stop fields 5 m long, inner radius 6 m. */
function Arc({ id }: { id: string }) {
  const top = 70;
  const w = 21; // 3 m
  const x0 = 18;
  const xs = x0 + 192.5; // 27.5 m of straight lane
  const r = 42; // 6 m
  const cy = top + w + r;
  const inner = xs + r;
  const outer = inner + w;
  const yEnd = cy + 42 + 35; // vertical leg + stop field
  const field = 35; // 5 m
  const lane = `M${x0} ${top} L${xs} ${top} A${r + w} ${r + w} 0 0 1 ${outer} ${cy} L${outer} ${yEnd} L${inner} ${yEnd} L${inner} ${cy} A${r} ${r} 0 0 0 ${xs} ${top + w} L${x0} ${top + w} Z`;
  const mid = top + w / 2;
  const midX = inner + w / 2;
  return (
    <>
      <path d={lane} fill={ASPHALT} stroke="#ffffff" strokeWidth={1.6} />
      <rect
        x={x0}
        y={top}
        width={field}
        height={w}
        fill="#ffffff"
        opacity={0.16}
      />
      <rect
        x={inner}
        y={yEnd - field}
        width={w}
        height={field}
        fill="#ffffff"
        opacity={0.16}
      />
      <line
        x1={x0 + field}
        y1={top}
        x2={x0 + field}
        y2={top + w}
        stroke="#ffffff"
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      <line
        x1={inner}
        y1={yEnd - field}
        x2={outer}
        y2={yEnd - field}
        stroke="#ffffff"
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      {[
        [x0, top],
        [x0, top + w],
        [x0 + field, top],
        [x0 + field, top + w],
        [xs, top],
        [xs, top + w],
        [outer, cy],
        [inner, cy],
        [inner, yEnd - field],
        [outer, yEnd - field],
        [inner, yEnd],
        [outer, yEnd],
      ].map(([x, y]) => (
        <Cone key={`${x}-${y}`} x={x} y={y} />
      ))}
      <path
        d={`M${x0 + 36} ${mid - 3} L${xs} ${mid - 3} A${r + w / 2 + 3} ${r + w / 2 + 3} 0 0 1 ${midX + 3} ${cy} L${midX + 3} ${yEnd - 14}`}
        {...fwd(id)}
      />
      <path
        d={`M${midX - 3} ${yEnd - 24} L${midX - 3} ${cy} A${r + w / 2 - 3} ${r + w / 2 - 3} 0 0 0 ${xs} ${mid + 3} L${x0 + 40} ${mid + 3}`}
        {...back(id)}
      />
      <Car x={x0 + field / 2} y={mid} angle={90} you />
      <Label x={x0} y={top - 10} anchor="start">
        pole zatrzymania 5 m
      </Label>
      <Label x={x0 + 110} y={top + w + 16}>
        pas 3 m, prosta 27,5 m
      </Label>
      <Label x={inner - 6} y={yEnd - 10} anchor="end">
        pole zatrzymania
      </Label>
      <Label x={xs - 10} y={cy + 10} anchor="end">
        promień 6 m
      </Label>
      <g transform="translate(18 262)">
        <line
          x1={0}
          y1={0}
          x2={22}
          y2={0}
          stroke={PATH}
          strokeWidth={2.2}
          strokeDasharray="6 5"
        />
        <Label x={28} y={4} anchor="start">
          do przodu
        </Label>
        <line
          x1={100}
          y1={0}
          x2={122}
          y2={0}
          stroke={BACK}
          strokeWidth={2.2}
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
        <Label x={128} y={4} anchor="start">
          do tyłu
        </Label>
        <Cone x={196} y={0} />
        <Label x={204} y={4} anchor="start">
          pachołek
        </Label>
      </g>
    </>
  );
}

/** Hill start, side view. */
function Hill() {
  return (
    <>
      <path
        d="M0 260 L90 260 L250 150 L320 150 L320 320 L0 320 Z"
        fill={ASPHALT}
      />
      <path
        d="M0 260 L90 260 L250 150 L320 150"
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
      />
      <g transform="translate(170 205) rotate(-34.5)">
        <rect
          x={-46}
          y={-34}
          width={92}
          height={26}
          rx={8}
          fill={GOLD}
          stroke={NAVY}
          strokeWidth={1.6}
        />
        <path
          d="M-26 -34 L-14 -52 L22 -52 L34 -34 Z"
          fill={GOLD}
          stroke={NAVY}
          strokeWidth={1.6}
        />
        <path
          d="M-10 -48 L18 -48 L26 -36 L-20 -36 Z"
          fill={NAVY}
          opacity={0.8}
        />
        <circle cx={-26} cy={-6} r={10} fill={NAVY} />
        <circle cx={26} cy={-6} r={10} fill={NAVY} />
        <circle cx={-26} cy={-6} r={4} fill="#c9ced8" />
        <circle cx={26} cy={-6} r={4} fill="#c9ced8" />
        <line x1={-62} y1={6} x2={-42} y2={6} stroke={BACK} strokeWidth={2.4} />
        <line
          x1={-62}
          y1={0}
          x2={-62}
          y2={12}
          stroke={BACK}
          strokeWidth={2.4}
        />
        <line
          x1={-42}
          y1={0}
          x2={-42}
          y2={12}
          stroke={BACK}
          strokeWidth={2.4}
        />
      </g>
      <Label x={14} y={184} anchor="start">
        najwyżej 0,2 m do tyłu
      </Label>
      <line
        x1={70}
        y1={190}
        x2={108}
        y2={226}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <Label x={316} y={60} anchor="end">
        1. zatrzymanie i hamulec postojowy
      </Label>
      <Label x={316} y={78} anchor="end">
        2. bieg, obroty, sprzęgło do punktu
      </Label>
      <Label x={316} y={96} anchor="end">
        3. zwalniasz hamulec i ruszasz
      </Label>
      <Label x={316} y={114} anchor="end">
        silnik nie może zgasnąć
      </Label>
    </>
  );
}

/** Bays across the top; you drive along the aisle and turn into the empty bay. */
function Perpendicular({ id }: { id: string }) {
  const bayW = 18; // 2.5 m
  const top = 40;
  const depth = 36; // 5 m
  const xs = [
    52,
    52 + bayW,
    52 + 2 * bayW,
    52 + 3 * bayW,
    52 + 4 * bayW,
    52 + 5 * bayW,
    52 + 6 * bayW,
    52 + 7 * bayW,
    52 + 8 * bayW,
    52 + 9 * bayW,
    52 + 10 * bayW,
    52 + 11 * bayW,
  ];
  const empty = 6;
  const ex = xs[empty] + bayW / 2;
  return (
    <>
      <rect x={0} y={top} width={320} height={210} fill={ASPHALT} />
      {xs.concat(xs[xs.length - 1] + bayW).map((x) => (
        <line
          key={x}
          x1={x}
          y1={top}
          x2={x}
          y2={top + depth}
          stroke="#ffffff"
          strokeWidth={1.4}
        />
      ))}
      {xs.map((x, i) =>
        i === empty || i === 2 || i === 9 ? null : (
          <Car key={x} x={x + bayW / 2} y={top + depth / 2} />
        ),
      )}
      <path
        d={`M14 ${top + 130} L${ex - 52} ${top + 130} C${ex - 6} ${top + 130} ${ex} ${top + 96} ${ex} ${top + 30}`}
        {...fwd(id)}
      />
      <Car x={36} y={top + 130} angle={90} you />
      <line
        x1={0}
        y1={top + 158}
        x2={320}
        y2={top + 158}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="10 8"
      />
      <Label x={ex - 10} y={top + depth + 22} anchor="end" light>
        miejsce wskazane przez egzaminatora
      </Label>
      <Label x={10} y={top + 196} anchor="start" light>
        wjazd przodem, wyjazd tyłem, jedna korekta
      </Label>
      <Label x={160} y={top - 12}>
        po zaparkowaniu kierowca i pasażer wysiadają z obu stron
      </Label>
    </>
  );
}

/** Bays at 60 degrees; you enter nose first. */
function Angled({ id }: { id: string }) {
  const top = 40;
  const depth = 46;
  const dx = depth / Math.tan((60 * Math.PI) / 180);
  const step = 22;
  const starts = Array.from({ length: 12 }, (_, i) => 20 + i * step);
  const empty = 6;
  return (
    <>
      <rect x={0} y={top} width={320} height={210} fill={ASPHALT} />
      {starts.map((x) => (
        <line
          key={x}
          x1={x + dx}
          y1={top}
          x2={x}
          y2={top + depth}
          stroke="#ffffff"
          strokeWidth={1.4}
        />
      ))}
      {starts
        .slice(0, -1)
        .map((x, i) =>
          i === empty || i === 3 ? null : (
            <Car
              key={x}
              x={x + step / 2 + dx / 2}
              y={top + depth / 2}
              angle={30}
            />
          ),
        )}
      <path
        d={`M14 ${top + 120} L${starts[empty] - 40} ${top + 120} C${starts[empty] - 10} ${top + 120} ${starts[empty] + 4} ${top + 80} ${starts[empty] + step / 2 + dx / 2 + 4} ${top + 26}`}
        {...fwd(id)}
      />
      <Car x={36} y={top + 120} angle={90} you />
      <line
        x1={0}
        y1={top + 158}
        x2={320}
        y2={top + 158}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="10 8"
      />
      <Label x={10} y={top + 196} anchor="start" light>
        wjazd przodem, wyjazd tyłem, jedna korekta
      </Label>
      <Label x={160} y={top - 12}>
        wjeżdżasz od strony, w którą pochylone są miejsca
      </Label>
    </>
  );
}

/** Parallel parking between two cars at the kerb on the right, reversing in (gap about two car lengths). */
function Parallel({ id }: { id: string }) {
  const kerb = 250;
  const lane = kerb - 13;
  const front = 110; // centre of the parked car ahead
  const rear = front + 29 + 58; // gap of two car lengths
  const gap0 = front + 14.5;
  const gap1 = rear - 14.5;
  return (
    <>
      <rect x={70} y={0} width={180} height={320} fill={ASPHALT} />
      <rect x={kerb} y={0} width={70} height={320} fill="#c9ced8" />
      <line
        x1={kerb}
        y1={0}
        x2={kerb}
        y2={320}
        stroke="#ffffff"
        strokeWidth={2.5}
      />
      <line
        x1={160}
        y1={0}
        x2={160}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <Car x={lane} y={front} />
      <Car x={lane} y={rear} />
      <path
        d={`M${kerb - 38} ${front + 10} C${kerb - 38} ${front + 42} ${lane} ${front + 40} ${lane} ${gap1 - 20}`}
        {...back(id)}
      />
      <Car x={kerb - 38} y={front - 4} you />
      <line
        x1={kerb + 12}
        y1={gap0}
        x2={kerb + 12}
        y2={gap1}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <line
        x1={kerb + 6}
        y1={gap0}
        x2={kerb + 18}
        y2={gap0}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <line
        x1={kerb + 6}
        y1={gap1}
        x2={kerb + 18}
        y2={gap1}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <g transform={`translate(${kerb + 30} ${(gap0 + gap1) / 2}) rotate(90)`}>
        <Label x={0} y={0}>
          ok. 2 długości auta
        </Label>
      </g>
      <Label x={86} y={60} anchor="start" light>
        stajesz obok auta z przodu
      </Label>
      <Label x={86} y={250} anchor="start" light>
        cofasz, potem prostujesz
      </Label>
      <Label x={86} y={266} anchor="start" light>
        bez dotykania krawężnika
      </Label>
    </>
  );
}

/** U-turn using a driveway on the right: past it, reverse in, leave to the left. */
function UTurn({ id }: { id: string }) {
  return (
    <>
      <rect x={0} y={150} width={320} height={80} fill={ASPHALT} />
      <rect x={196} y={70} width={44} height={82} fill="#59637a" />
      <line
        x1={0}
        y1={190}
        x2={320}
        y2={190}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="14 10"
      />
      <rect x={190} y={62} width={56} height={8} fill={NAVY} />
      <Label x={218} y={54}>
        brama, wjazd
      </Label>
      <path d="M20 212 L250 212" {...fwd(id)} />
      <Label x={60} y={244}>
        1. mijasz wjazd i stajesz
      </Label>
      <path d="M262 206 C240 200 218 196 218 150 L218 112" {...back(id)} />
      <Label x={316} y={112} anchor="end">
        2. cofasz
      </Label>
      <Label x={316} y={126} anchor="end">
        do wjazdu
      </Label>
      <path
        d="M212 118 L212 150 C212 170 196 172 150 172 L40 172"
        {...fwd(id)}
      />
      <Label x={100} y={140}>
        3. wyjeżdżasz w lewo
      </Label>
      <Car x={276} y={212} angle={90} you />
    </>
  );
}

export function ExamFigure({
  figure,
  id,
  label,
}: {
  figure: Figure;
  id: string;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label={label}
      className="h-auto w-full"
    >
      <Markers id={id} />
      <rect width={320} height={320} rx={18} fill={GRASS} />
      {figure === "arc" && <Arc id={id} />}
      {figure === "hill" && <Hill />}
      {figure === "park-perpendicular" && <Perpendicular id={id} />}
      {figure === "park-angled" && <Angled id={id} />}
      {figure === "park-parallel" && <Parallel id={id} />}
      {figure === "u-turn" && <UTurn id={id} />}
    </svg>
  );
}
