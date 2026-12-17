import type { ExamFigure as Figure } from "@/lib/learn/lesson-types";

/*
 * Simple top-down (and one side-view) drawings of practical exam tasks and of bicycle infrastructure.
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
        d={`M306 ${top + 130} L${ex + 52} ${top + 130} C${ex + 6} ${top + 130} ${ex} ${top + 96} ${ex} ${top + 30}`}
        {...fwd(id)}
      />
      <Car x={284} y={top + 130} angle={-90} you />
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
        miejsce wskazane
      </Label>
      <Label x={ex - 10} y={top + depth + 36} anchor="end" light>
        przez egzaminatora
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
          x1={x - dx}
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
              x={x + step / 2 - dx / 2}
              y={top + depth / 2}
              angle={-30}
            />
          ),
        )}
      <path
        d={`M306 ${top + 120} L${starts[empty] + step + 40} ${top + 120} C${starts[empty] + step + 10} ${top + 120} ${starts[empty] + step - 4} ${top + 80} ${starts[empty] + step / 2 - dx / 2 - 4} ${top + 26}`}
        {...fwd(id)}
      />
      <Car x={284} y={top + 120} angle={-90} you />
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
        miejsca pochylone w kierunku Twojej jazdy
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
        bez najeżdżania na krawężnik
      </Label>
    </>
  );
}

/** U-turn using a driveway on the right of the car: past it, reverse in turning right, leave forwards to the left. */
function UTurn({ id }: { id: string }) {
  return (
    <>
      <rect x={0} y={90} width={320} height={80} fill={ASPHALT} />
      <rect x={146} y={168} width={44} height={82} fill="#59637a" />
      <line
        x1={0}
        y1={130}
        x2={320}
        y2={130}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="14 10"
      />
      <rect x={140} y={250} width={56} height={8} fill={NAVY} />
      <Label x={168} y={274}>
        brama, wjazd
      </Label>
      <path d="M20 152 L214 152" {...fwd(id)} />
      <Label x={20} y={190} anchor="start">
        1. mijasz wjazd
      </Label>
      <Label x={20} y={204} anchor="start">
        i stajesz
      </Label>
      <path d="M226 158 C196 160 168 166 168 196 L168 222" {...back(id)} />
      <Label x={316} y={200} anchor="end">
        2. cofasz do wjazdu,
      </Label>
      <Label x={316} y={214} anchor="end">
        skręcając w prawo
      </Label>
      <path
        d="M162 218 L162 140 C162 112 140 110 110 110 L30 110"
        {...fwd(id)}
      />
      <Label x={160} y={70}>
        3. wyjeżdżasz przodem w lewo
      </Label>
      <Car x={240} y={152} angle={90} you />
    </>
  );
}

const BIKE_LANE = "#a8463b";
const CYCLIST = "#0e7c66";

/** Cyclist seen from above, riding up before rotation. */
function Cyclist({
  x,
  y,
  angle = 0,
}: {
  x: number;
  y: number;
  angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={-1.6} y={-10} width={3.2} height={20} rx={1.6} fill={NAVY} />
      <rect x={-6} y={-6} width={12} height={2.4} rx={1.2} fill={NAVY} />
      <ellipse
        cx={0}
        cy={1}
        rx={5}
        ry={6.5}
        fill={CYCLIST}
        stroke="#ffffff"
        strokeWidth={1}
      />
      <circle
        cx={0}
        cy={-2}
        r={3}
        fill="#f4f6fa"
        stroke={NAVY}
        strokeWidth={0.8}
      />
    </g>
  );
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={8} fill={NAVY} stroke="#ffffff" strokeWidth={1.2} />
      <text
        y={3.6}
        textAnchor="middle"
        fontSize={10}
        fontWeight={800}
        fill="#ffffff"
      >
        {n}
      </text>
    </g>
  );
}

/** Small bicycle symbol (P-23) painted on the surface. */
function BikeMark({
  x,
  y,
  angle = 0,
}: {
  x: number;
  y: number;
  angle?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill="none"
      stroke="#ffffff"
      strokeWidth={1.3}
    >
      <circle cx={-5} cy={0} r={3.4} />
      <circle cx={5} cy={0} r={3.4} />
      <path d="M-5 0 L-1 -4 L4 -4 L5 0 M-1 -4 L1 0 L-5 0" />
    </g>
  );
}

/** Blinking indicator dots on a car at (x, y) facing up, on its right side. */
function Blink({
  x,
  y,
  side = "right",
}: {
  x: number;
  y: number;
  side?: "left" | "right";
}) {
  const dx = side === "right" ? 6.5 : -6.5;
  return (
    <>
      <circle cx={x + dx} cy={y - 13} r={2.4} fill="#ff8a00" />
      <circle cx={x + dx} cy={y + 13} r={2.4} fill="#ff8a00" />
    </>
  );
}

/** Crossing squares (P-11) along both edges of a horizontal band. */
function CrossingSquares({
  x0,
  x1,
  y0,
  y1,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}) {
  const out = [];
  for (let x = x0; x < x1 - 2; x += 8) {
    out.push(
      <rect key={`a${x}`} x={x} y={y0} width={4} height={4} fill="#ffffff" />,
    );
    out.push(
      <rect
        key={`b${x}`}
        x={x}
        y={y1 - 4}
        width={4}
        height={4}
        fill="#ffffff"
      />,
    );
  }
  return <>{out}</>;
}

/** Right turn across a bike lane: the cyclist riding straight on goes first. */
function BikeRightTurn({ id }: { id: string }) {
  return (
    <>
      <rect x={110} y={0} width={100} height={320} fill={ASPHALT} />
      <rect x={228} y={120} width={92} height={70} fill={ASPHALT} />
      <rect x={210} y={0} width={18} height={320} fill={BIKE_LANE} />
      <rect x={210} y={120} width={18} height={70} fill={BIKE_LANE} />
      {[124, 132, 140, 148, 156, 164, 172, 180].map((y) => (
        <g key={y}>
          <rect x={210} y={y} width={3} height={4} fill="#ffffff" />
          <rect x={225} y={y} width={3} height={4} fill="#ffffff" />
        </g>
      ))}
      <line
        x1={160}
        y1={0}
        x2={160}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <line
        x1={210}
        y1={0}
        x2={210}
        y2={120}
        stroke="#ffffff"
        strokeWidth={1.6}
      />
      <line
        x1={210}
        y1={190}
        x2={210}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.6}
      />
      <line
        x1={228}
        y1={155}
        x2={320}
        y2={155}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <BikeMark x={219} y={280} angle={-90} />
      <BikeMark x={219} y={60} angle={-90} />
      <path
        d="M185 232 L185 214 C185 186 200 172 236 172 L300 172"
        {...fwd(id)}
      />
      <Car x={185} y={250} you />
      <Blink x={185} y={250} />
      <Cyclist x={219} y={206} />
      <path d="M219 192 L219 100" {...fwd(id)} />
      <Badge x={240} y={214} n={1} />
      <Badge x={164} y={262} n={2} />
      <Label x={12} y={40} anchor="start">
        rowerzysta jedzie
      </Label>
      <Label x={12} y={54} anchor="start">
        prosto, więc
      </Label>
      <Label x={12} y={68} anchor="start">
        przepuszczasz go
      </Label>
      <Label x={12} y={290} anchor="start">
        prawe lusterko
      </Label>
      <Label x={12} y={304} anchor="start">
        i martwe pole
      </Label>
    </>
  );
}

/** Advanced stop box: cars stop at the line before it, cyclists wait inside. */
function BikeBox() {
  return (
    <>
      <rect x={110} y={0} width={100} height={320} fill={ASPHALT} />
      <rect x={0} y={20} width={320} height={60} fill={ASPHALT} />
      <rect x={210} y={80} width={18} height={240} fill={BIKE_LANE} />
      <line
        x1={160}
        y1={80}
        x2={160}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      {[164, 174, 184, 194, 204].map((x) => (
        <rect key={x} x={x} y={84} width={6} height={18} fill="#ffffff" />
      ))}
      <rect x={160} y={106} width={50} height={40} fill={BIKE_LANE} />
      <BikeMark x={185} y={138} angle={-90} />
      <rect x={160} y={147} width={50} height={5} fill="#ffffff" />
      <Cyclist x={172} y={120} />
      <Cyclist x={198} y={122} />
      <Car x={185} y={178} you />
      <rect x={232} y={98} width={10} height={26} rx={3} fill={NAVY} />
      <circle cx={237} cy={104} r={3.4} fill="#e5322d" />
      <circle cx={237} cy={111} r={3.4} fill="#4b5563" />
      <circle cx={237} cy={118} r={3.4} fill="#4b5563" />
      <Label x={102} y={130} anchor="end">
        śluza dla rowerów
      </Label>
      <line x1={104} y1={127} x2={158} y2={127} stroke={NAVY} strokeWidth={1} />
      <Label x={102} y={154} anchor="end">
        tu stajesz (P-14)
      </Label>
      <line x1={104} y1={151} x2={158} y2={150} stroke={NAVY} strokeWidth={1} />
      <Label x={102} y={96} anchor="end">
        przejście
      </Label>
      <Label x={316} y={300} anchor="end">
        pas dla rowerów
      </Label>
    </>
  );
}

/** One-way street with a contraflow bike lane: cyclists come towards you. */
function BikeContraflow({ id }: { id: string }) {
  return (
    <>
      <rect x={100} y={0} width={120} height={320} fill={ASPHALT} />
      <rect x={100} y={0} width={22} height={320} fill={BIKE_LANE} />
      <line
        x1={122}
        y1={0}
        x2={122}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.6}
      />
      <BikeMark x={111} y={260} angle={90} />
      <BikeMark x={111} y={60} angle={90} />
      <Cyclist x={111} y={130} angle={180} />
      <path d="M111 146 L111 196" {...fwd(id)} />
      <Car x={175} y={250} you />
      <path d="M175 232 L175 120" {...fwd(id)} />
      <g transform="translate(244 236)">
        <line x1={0} y1={0} x2={0} y2={60} stroke={NAVY} strokeWidth={2} />
        <rect
          x={-14}
          y={-28}
          width={28}
          height={28}
          rx={3}
          fill="#1d5bbf"
          stroke="#ffffff"
          strokeWidth={1.5}
        />
        <path
          d="M0 -24 L-7 -14 L-2.5 -14 L-2.5 -4 L2.5 -4 L2.5 -14 L7 -14 Z"
          fill="#ffffff"
        />
        <rect
          x={-14}
          y={2}
          width={28}
          height={16}
          rx={2}
          fill="#ffffff"
          stroke={NAVY}
          strokeWidth={1}
        />
        <text
          y={9}
          textAnchor="middle"
          fontSize={5.2}
          fontWeight={700}
          fill={NAVY}
        >
          Nie dotyczy
        </text>
        <BikeMark x={0} y={14} />
      </g>
      <Label x={94} y={136} anchor="end">
        rowerzysta
      </Label>
      <Label x={94} y={150} anchor="end">
        z przeciwka
      </Label>
      <Label x={316} y={190} anchor="end">
        D-3 z tabliczką
      </Label>
      <Label x={316} y={30} anchor="end">
        dla aut ruch
      </Label>
      <Label x={316} y={44} anchor="end">
        jednokierunkowy
      </Label>
    </>
  );
}

/** Bike crossing: give way to the cyclist on the crossing, no stopping 10 m before it. */
function BikeCrossing({ id }: { id: string }) {
  return (
    <>
      <rect x={110} y={0} width={100} height={320} fill={ASPHALT} />
      <rect x={0} y={130} width={110} height={20} fill={BIKE_LANE} />
      <rect x={210} y={130} width={110} height={20} fill={BIKE_LANE} />
      <rect
        x={110}
        y={130}
        width={100}
        height={20}
        fill={BIKE_LANE}
        opacity={0.85}
      />
      <CrossingSquares x0={112} x1={210} y0={130} y1={150} />
      <line
        x1={160}
        y1={0}
        x2={160}
        y2={128}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <line
        x1={160}
        y1={152}
        x2={160}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <Cyclist x={150} y={140} angle={90} />
      <Badge x={150} y={118} n={1} />
      <Cyclist x={60} y={140} angle={90} />
      <Car x={185} y={250} you />
      <path d="M185 232 L185 168" {...fwd(id)} />
      <line
        x1={226}
        y1={152}
        x2={226}
        y2={222}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <line
        x1={220}
        y1={152}
        x2={232}
        y2={152}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <line
        x1={220}
        y1={222}
        x2={232}
        y2={222}
        stroke={NAVY}
        strokeWidth={1.2}
      />
      <Label x={238} y={184} anchor="start">
        10 m bez
      </Label>
      <Label x={238} y={198} anchor="start">
        zatrzymania
      </Label>
      <Label x={150} y={90}>
        na przejeździe:
      </Label>
      <Label x={150} y={104}>
        przepuszczasz
      </Label>
      <Label x={56} y={172}>
        dojeżdża:
      </Label>
      <Label x={56} y={186}>
        uważaj na niego
      </Label>
    </>
  );
}

/** Bus seen from above, pointing up. */
function Bus({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-8.5}
        y={-38}
        width={17}
        height={76}
        rx={3}
        fill="#2f7d5b"
        stroke={NAVY}
        strokeWidth={1.3}
      />
      <rect x={-6.5} y={-34} width={13} height={6} rx={1.5} fill={NAVY} />
      <rect
        x={-5}
        y={-20}
        width={10}
        height={50}
        rx={1.5}
        fill="#ffffff"
        opacity={0.25}
      />
    </g>
  );
}

/** Bus lane on the right: cars keep to the left lane. */
function BusLane({ id }: { id: string }) {
  return (
    <>
      <rect x={100} y={0} width={130} height={320} fill={ASPHALT} />
      <rect x={165} y={0} width={65} height={320} fill="#7a3f36" />
      <line
        x1={165}
        y1={0}
        x2={165}
        y2={320}
        stroke="#ffffff"
        strokeWidth={2.4}
      />
      {[80, 240].map((y) => (
        <text
          key={y}
          x={197}
          y={y}
          textAnchor="middle"
          fontSize={16}
          fontWeight={800}
          fill="#ffffff"
        >
          BUS
        </text>
      ))}
      <Bus x={197} y={150} />
      <Car x={132} y={250} you />
      <path d="M132 232 L132 120" {...fwd(id)} />
      <Label x={94} y={40} anchor="end">
        Twój pas
      </Label>
      <Label x={236} y={286} anchor="start">
        pas dla
      </Label>
      <Label x={236} y={300} anchor="start">
        autobusów
      </Label>
      <Label x={236} y={40} anchor="start">
        linia ciągła:
      </Label>
      <Label x={236} y={54} anchor="start">
        nie przejeżdżasz
      </Label>
      <line x1={234} y1={50} x2={167} y2={50} stroke={NAVY} strokeWidth={1} />
    </>
  );
}

/** Parked cars with a door opening: pass with room for the door, look back before opening yours. */
function DoorZone({ id }: { id: string }) {
  return (
    <>
      <rect x={70} y={0} width={180} height={320} fill={ASPHALT} />
      <rect x={250} y={0} width={70} height={320} fill="#d9dde4" />
      <rect
        x={213}
        y={-4}
        width={16.5}
        height={328}
        fill="#ffffff"
        fillOpacity={0.1}
        stroke={GOLD}
        strokeWidth={1.4}
        strokeDasharray="5 4"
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
      <Car x={236} y={60} />
      <Car x={236} y={150} />
      <Car x={236} y={240} />
      <line
        x1={229.5}
        y1={139}
        x2={216}
        y2={150}
        stroke="#ffffff"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Car x={192} y={262} you />
      <path d="M192 244 L192 120" {...fwd(id)} />
      <Label x={285} y={130}>
        tu mogą
      </Label>
      <Label x={285} y={144}>
        otworzyć
      </Label>
      <Label x={285} y={158}>
        się drzwi
      </Label>
      <line x1={262} y1={162} x2={222} y2={180} stroke={NAVY} strokeWidth={1} />
      <Label x={115} y={40} light>
        jedziesz
      </Label>
      <Label x={115} y={54} light>
        z odstępem
      </Label>
      <Label x={285} y={300}>
        chodnik
      </Label>
    </>
  );
}

/** Joining a motorway: speed up on the acceleration lane, then change lanes giving way. */
function MotorwayMerge({ id }: { id: string }) {
  return (
    <>
      <rect x={70} y={0} width={110} height={320} fill={ASPHALT} />
      <path
        d="M180 0 L180 320 L222 320 C222 250 214 200 206 170 L196 120 L180 60 Z"
        fill={ASPHALT}
      />
      <path
        d="M222 320 C226 300 250 280 320 270 L320 230 C250 240 214 250 206 170"
        fill={ASPHALT}
      />
      <line
        x1={125}
        y1={0}
        x2={125}
        y2={320}
        stroke="#ffffff"
        strokeWidth={1.4}
        strokeDasharray="12 10"
      />
      <line
        x1={180}
        y1={60}
        x2={180}
        y2={300}
        stroke="#ffffff"
        strokeWidth={1.6}
        strokeDasharray="5 5"
      />
      <Car x={152} y={110} />
      <path d="M152 92 L152 40" {...fwd(id)} />
      <Car x={198} y={235} you />
      <Blink x={198} y={235} side="left" />
      <path d="M198 215 C198 190 190 175 170 150" {...fwd(id)} />
      <Badge x={222} y={210} n={1} />
      <Badge x={140} y={150} n={2} />
      <Label x={316} y={112} anchor="end">
        1. rozpędzasz się
      </Label>
      <Label x={316} y={126} anchor="end">
        na pasie włączania
      </Label>
      <Label x={316} y={34} anchor="end">
        2. zmieniasz pas
      </Label>
      <Label x={316} y={48} anchor="end">
        i ustępujesz
      </Label>
      <Label x={316} y={62} anchor="end">
        jadącym nim
      </Label>
      <Label x={316} y={300} anchor="end">
        łącznica
      </Label>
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
      {figure === "bike-right-turn" && <BikeRightTurn id={id} />}
      {figure === "bike-box" && <BikeBox />}
      {figure === "bike-contraflow" && <BikeContraflow id={id} />}
      {figure === "bike-crossing" && <BikeCrossing id={id} />}
      {figure === "bus-lane" && <BusLane id={id} />}
      {figure === "door-zone" && <DoorZone id={id} />}
      {figure === "motorway-merge" && <MotorwayMerge id={id} />}
    </svg>
  );
}
