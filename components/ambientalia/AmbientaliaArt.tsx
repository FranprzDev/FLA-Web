import { useId, type ReactNode } from "react";

/**
 * Ilustraciones de marca de Experiencia Ambientalia.
 * Ocupan el lugar de las fotos que todavía no llegaron, con la paleta exacta
 * del programa. Cuando Manuel cargue `photoUrl`, el componente AmbientaliaMedia
 * muestra la foto real y esta ilustración deja de usarse.
 */

export type AmbientaliaArtVariant =
  | "cover-ansenuza"
  | "cover-lakes"
  | "flamingo"
  | "phalarope"
  | "lake-mar-chiquita"
  | "lake-de-los-pozuelos"
  | "lake-melincue"
  | "lake-mono-lake"
  | "lake-great-salt-lake"
  | "lake-abert"
  | "project-huellas"
  | "project-eslabon"
  | "project-sabores"
  | "project-icara"
  | "community-pozuelos"
  | "community-ansenuza"
  | "community-mono"
  | "boat-mar-chiquita"
  | "birdwatch"
  | "forest-walk"
  | "generic";

const LAKE_ART: Record<string, AmbientaliaArtVariant> = {
  "laguna-mar-chiquita": "lake-mar-chiquita",
  "laguna-de-los-pozuelos": "lake-de-los-pozuelos",
  "laguna-melincue": "lake-melincue",
  "mono-lake": "lake-mono-lake",
  "great-salt-lake": "lake-great-salt-lake",
  "lake-abert": "lake-abert",
};

export function lakeArtVariant(id: string): AmbientaliaArtVariant {
  return LAKE_ART[id] ?? "generic";
}

/* Paleta oficial */
const C = {
  green: "#006a57",
  deep: "#004d40",
  gmid: "#005e4d",
  teal: "#44adb7",
  aqua: "#8fd3d8",
  sky: "#e2f2f3",
  yellow: "#ffcc26",
  lime: "#b3d335",
  cream: "#f5f7f0",
  sand: "#efe9d3",
  ink: "#24312d",
  leaf: "#559833",
  mint: "#9fd8c6",
} as const;

type BirdItem = [number, number, number, number?];

function Birds({ items, color = C.deep }: { items: BirdItem[]; color?: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
      {items.map(([x, y, s, o], i) => (
        <path
          key={i}
          d="M0 0 Q 8 -9 16 0 Q 24 -9 32 0"
          transform={`translate(${x} ${y}) scale(${s})`}
          opacity={o ?? 0.6}
        />
      ))}
    </g>
  );
}

function wavePath(w: number, y: number, amp = 8, step = 84) {
  const count = Math.ceil((w + 120) / step) + 1;
  let d = `M -40 ${y} q ${step / 2} -${amp} ${step} 0`;
  for (let i = 0; i < count; i += 1) d += ` t ${step} 0`;
  return d;
}

function SunPath({
  x,
  y,
  halfWidth,
  rows = 6,
  gap = 22,
  opacity = 0.72,
}: {
  x: number;
  y: number;
  halfWidth: number;
  rows?: number;
  gap?: number;
  opacity?: number;
}) {
  const scale = [1, 0.82, 0.66, 0.5, 0.36, 0.24, 0.15];
  const heights = [7, 6, 5, 4.5, 4, 3.5, 3];
  return (
    <g fill={C.yellow}>
      {Array.from({ length: rows }).map((_, i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y + 12 + i * gap}
          rx={halfWidth * (scale[i] ?? 0.15)}
          ry={heights[i] ?? 3}
          opacity={opacity * Math.pow(0.78, i)}
        />
      ))}
    </g>
  );
}

/* ---------- Motivos reutilizables ---------- */

function FlamingoPaths({ body, wing, legs }: { body: string; wing: string; legs: string }) {
  return (
    <>
      <path d="M26 116 L6 124 L28 130 Z" fill={body} />
      <ellipse cx="62" cy="114" rx="38" ry="24" transform="rotate(-8 62 114)" fill={body} />
      <path
        d="M57 134 L52 164 L55 196"
        fill="none"
        stroke={legs}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M69 134 L75 164 L72 196"
        fill="none"
        stroke={legs}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M86 102 C104 84 106 48 88 28 C78 16 60 14 52 26"
        fill="none"
        stroke={body}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx="52" cy="24" r="9" fill={body} />
      <path d="M48 19 C34 19 22 27 16 41 C28 33 40 30 50 32 Z" fill={legs} />
      <path d="M48 102 C62 94 84 96 94 108 C80 118 58 118 44 110 Z" fill={wing} />
      <circle cx="48" cy="22" r="1.9" fill={C.cream} opacity="0.9" />
    </>
  );
}

function Flamingo({
  x,
  y,
  s = 1,
  body = C.green,
  wing = C.teal,
  legs = C.ink,
  opacity = 1,
  reflected = false,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
  wing?: string;
  legs?: string;
  opacity?: number;
  reflected?: boolean;
}) {
  const transform = reflected
    ? `translate(${x} ${y}) scale(${s} ${-s}) translate(-60 -196)`
    : `translate(${x} ${y}) scale(${s}) translate(-60 -196)`;
  return (
    <g transform={transform} opacity={opacity}>
      <FlamingoPaths body={body} wing={wing} legs={legs} />
    </g>
  );
}

function PhalaropePaths({
  body = C.cream,
  wing = C.aqua,
  beak = C.ink,
}: {
  body?: string;
  wing?: string;
  beak?: string;
}) {
  return (
    <>
      <ellipse cx="0" cy="0" rx="28" ry="15" fill={body} />
      <path d="M-22 3 C-4 14 20 13 31 0 C17 13 -7 18 -22 9 Z" fill={wing} />
      <path d="M-16 -4 C-2 -13 14 -11 22 -4 C10 4 -4 4 -16 0 Z" fill={wing} />
      <circle cx="22" cy="-11" r="9" fill={body} />
      <path d="M30 -12 L56 -5" stroke={beak} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="24" cy="-13" r="1.9" fill={beak} />
    </>
  );
}

function Phalarope({
  x,
  y,
  s = 1,
  body = C.cream,
  wing = C.aqua,
  beak = C.ink,
  opacity = 1,
  reflected = false,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
  wing?: string;
  beak?: string;
  opacity?: number;
  reflected?: boolean;
}) {
  const transform = reflected
    ? `translate(${x} ${y}) scale(${s} ${-s})`
    : `translate(${x} ${y}) scale(${s})`;
  return (
    <g transform={transform} opacity={opacity}>
      <PhalaropePaths body={body} wing={wing} beak={beak} />
    </g>
  );
}

function ReedClump({
  x,
  y,
  s = 1,
  color = C.deep,
  flip = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  flip?: boolean;
  opacity?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}
      fill={color}
      opacity={opacity}
    >
      <path
        d="M0 0 C 4 -70 -6 -140 2 -220"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="2" cy="-234" rx="9" ry="28" fill={color} />
      <path d="M0 -50 C -34 -84 -50 -120 -58 -158 C -28 -130 -6 -92 0 -50 Z" />
      <path d="M2 -86 C 30 -118 44 -156 48 -192 C 24 -166 6 -126 2 -86 Z" />
      <path d="M-2 -30 C 26 -52 44 -74 56 -102 C 32 -88 10 -66 -2 -30 Z" opacity="0.85" />
    </g>
  );
}

function Tufa({
  x,
  y,
  s = 1,
  front = C.cream,
  side = C.aqua,
  opacity = 1,
  reflected = false,
}: {
  x: number;
  y: number;
  s?: number;
  front?: string;
  side?: string;
  opacity?: number;
  reflected?: boolean;
}) {
  const transform = reflected
    ? `translate(${x} ${y}) scale(${s} ${-s})`
    : `translate(${x} ${y}) scale(${s})`;
  return (
    <g transform={transform} opacity={opacity}>
      <path
        d="M-16 0 C-20 -30 -12 -52 -18 -82 C-22 -102 -8 -114 0 -114 C10 -114 18 -98 12 -78 C8 -58 20 -30 16 0 Z"
        fill={front}
      />
      <path
        d="M-2 -112 C6 -104 8 -86 2 -68 C-2 -50 6 -22 4 0 L16 0 C20 -30 8 -58 12 -78 C18 -98 10 -112 0 -114 Z"
        fill={side}
      />
    </g>
  );
}

function Boat({
  x,
  y,
  s = 1,
  opacity = 1,
  reflected = false,
}: {
  x: number;
  y: number;
  s?: number;
  opacity?: number;
  reflected?: boolean;
}) {
  const transform = reflected
    ? `translate(${x} ${y}) scale(${s} ${-s})`
    : `translate(${x} ${y}) scale(${s})`;
  return (
    <g transform={transform} opacity={opacity}>
      <path d="M-64 0 Q-50 24 0 24 Q50 24 64 0 Z" fill={C.deep} />
      <path d="M2 -84 L2 -6" stroke={C.deep} strokeWidth="4" />
      <path d="M8 -82 L54 -8 L8 -8 Z" fill={C.cream} />
      <path d="M-4 -70 L-30 -10 L-4 -10 Z" fill={C.lime} />
      <path d="M-56 6 L56 6" stroke={C.teal} strokeWidth="3" opacity="0.6" />
    </g>
  );
}

function Figure({
  x,
  y,
  s = 1,
  color = C.deep,
  arm = "up",
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  arm?: "up" | "down" | "both";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <circle cx="0" cy="-56" r="8.5" />
      <path d="M-11 -44 Q0 -52 11 -44 L13 0 L-13 0 Z" />
      {arm !== "down" ? (
        <>
          <path d="M8 -38 L26 -50" stroke={color} strokeWidth="6" strokeLinecap="round" />
          {arm === "both" ? (
            <path d="M-8 -38 L-26 -50" stroke={color} strokeWidth="6" strokeLinecap="round" />
          ) : null}
        </>
      ) : (
        <path d="M8 -36 L20 -8" stroke={color} strokeWidth="6" strokeLinecap="round" />
      )}
    </g>
  );
}

function Bag({ x, y, s = 1, color = C.yellow }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-17 0 C-22 -22 -8 -32 2 -30 C 13 -32 22 -18 17 0 Z" fill={color} />
      <path d="M-4 -29 C-2 -36 4 -36 6 -29" fill="none" stroke={color} strokeWidth="3" />
    </g>
  );
}

/** Huella de ñandú de tres dedos */
function Footprint({
  x,
  y,
  s = 1,
  rotate = 18,
  opacity = 0.5,
  color = C.deep,
}: {
  x: number;
  y: number;
  s?: number;
  rotate?: number;
  opacity?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} fill={color} opacity={opacity}>
      <ellipse cx="0" cy="-16" rx="4.6" ry="15" />
      <ellipse cx="0" cy="-16" rx="4.4" ry="14" transform="rotate(-30 0 0)" />
      <ellipse cx="0" cy="-16" rx="4.4" ry="14" transform="rotate(30 0 0)" />
      <ellipse cx="0" cy="4" rx="4.6" ry="4" opacity="0.75" />
    </g>
  );
}

function Mushroom({
  x,
  y,
  s = 1,
  cap = C.green,
  stem = C.cream,
  spots = C.cream,
}: {
  x: number;
  y: number;
  s?: number;
  cap?: string;
  stem?: string;
  spots?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-7 -6 L-8 24 L8 24 L7 -6 Z" fill={stem} />
      <path d="M-28 -6 C-28 -36 28 -36 28 -6 Z" fill={cap} />
      <circle cx="-11" cy="-17" r="4.2" fill={spots} opacity="0.9" />
      <circle cx="10" cy="-21" r="3.2" fill={spots} opacity="0.9" />
      <circle cx="4" cy="-11" r="2.2" fill={spots} opacity="0.9" />
      <circle cx="-18" cy="-9" r="2" fill={spots} opacity="0.9" />
    </g>
  );
}

/* ---------- Escena base de horizonte ---------- */

type Ridge = { d: string; fill: string; opacity?: number };

function HorizonScene({
  p,
  w,
  h,
  sky,
  water,
  waterY,
  sun,
  ridges,
  birds,
  waves,
  children,
}: {
  p: string;
  w: number;
  h: number;
  sky: [string, string, string];
  water: [string, string, string?];
  waterY: number;
  sun?: { x: number; y: number; r: number; glowR?: number; glow?: number; ring?: boolean };
  ridges?: Ridge[];
  birds?: BirdItem[];
  waves?: number[];
  children?: ReactNode;
}) {
  const waterH = h - waterY;
  const waveYs = waves ?? [waterY + waterH * 0.28, waterY + waterH * 0.55, waterY + waterH * 0.82];
  return (
    <>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="0.62" stopColor={sky[1]} />
          <stop offset="1" stopColor={sky[2]} />
        </linearGradient>
        <linearGradient id={`${p}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={water[0]} />
          <stop offset="0.52" stopColor={water[1]} />
          <stop offset="1" stopColor={water[2] ?? water[1]} />
        </linearGradient>
        <radialGradient id={`${p}glow`}>
          <stop offset="0" stopColor={C.yellow} stopOpacity="0.85" />
          <stop offset="0.55" stopColor={C.yellow} stopOpacity="0.28" />
          <stop offset="1" stopColor={C.yellow} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${p}below`}>
          <rect y={waterY} width={w} height={waterH} />
        </clipPath>
      </defs>
      <rect width={w} height={h} fill={`url(#${p}sky)`} />
      {sun ? (
        <>
          {(sun.glow ?? 0.55) > 0 ? (
            <circle
              cx={sun.x}
              cy={sun.y}
              r={sun.glowR ?? sun.r * 2.5}
              fill={`url(#${p}glow)`}
              opacity={sun.glow ?? 0.55}
            />
          ) : null}
          <circle cx={sun.x} cy={sun.y} r={sun.r} fill={C.yellow} />
          {sun.ring ? (
            <circle
              cx={sun.x}
              cy={sun.y}
              r={sun.r + 19}
              fill="none"
              stroke={C.yellow}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="2 23"
              opacity={0.55}
            />
          ) : null}
        </>
      ) : null}
      {ridges?.map((ridge, index) => (
        <path key={index} d={ridge.d} fill={ridge.fill} opacity={ridge.opacity ?? 1} />
      ))}
      <rect y={waterY} width={w} height={waterH} fill={`url(#${p}water)`} />
      <g fill="none" stroke="#ffffff" strokeLinecap="round">
        {waveYs.map((y, index) => (
          <path
            key={index}
            d={wavePath(w, y, 7 - index, 78 + index * 22)}
            strokeWidth={3.2 - index * 0.5}
            opacity={0.2 - index * 0.05}
          />
        ))}
      </g>
      {birds ? <Birds items={birds} /> : null}
      {children}
    </>
  );
}

/* ---------- Portadas ---------- */

function CoverAnsenuza({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={1600}
      h={560}
      sky={["#d3ecf0", "#e9f4ec", "#faf3d8"]}
      water={["#5bbec5", "#1c8f93", "#006a57"]}
      waterY={336}
      sun={{ x: 800, y: 286, r: 110, glowR: 340, ring: true }}
      ridges={[
        {
          d: "M0 326 C 130 300 240 268 360 286 C 470 302 540 262 660 274 C 730 280 765 308 800 308 C 850 308 890 282 970 268 C 1090 248 1180 294 1300 282 C 1410 270 1510 292 1600 312 L1600 338 L0 338 Z",
          fill: "#a9dccd",
          opacity: 0.55,
        },
        {
          d: "M0 338 C 170 320 320 326 470 314 C 610 302 700 328 800 326 C 910 324 1010 302 1150 314 C 1300 328 1460 318 1600 328 L1600 342 L0 342 Z",
          fill: C.lime,
          opacity: 0.4,
        },
        {
          d: "M0 340 C 130 332 270 334 380 344 C 260 354 110 352 0 358 Z",
          fill: C.cream,
          opacity: 0.9,
        },
        {
          d: "M1600 342 C 1480 334 1340 338 1240 346 C 1350 354 1490 352 1600 358 Z",
          fill: C.cream,
          opacity: 0.9,
        },
      ]}
      birds={[
        [520, 118, 1.5, 0.5],
        [588, 152, 1.15, 0.45],
        [452, 154, 1.05, 0.45],
        [1180, 140, 1.25, 0.5],
        [1246, 170, 0.95, 0.42],
        [330, 196, 0.95, 0.4],
      ]}
    >
      <SunPath x={800} y={348} halfWidth={122} />
      <g fill="none" stroke={C.green} strokeWidth={2.4} opacity={0.14}>
        <path d="M-20 58 C 110 36 220 96 340 76 C 430 60 486 104 548 92" />
        <path d="M-20 94 C 120 72 230 130 342 110 C 414 98 458 130 500 124" />
      </g>
      <g clipPath={`url(#${p}below)`}>
        {[
          [560, 1.15],
          [668, 0.8],
          [1078, 1.0],
          [1172, 0.7],
        ].map(([x, s]) => (
          <Flamingo
            key={x}
            x={x}
            y={454}
            s={s}
            body={C.deep}
            wing={C.teal}
            legs={C.deep}
            opacity={0.18}
            reflected
          />
        ))}
      </g>
      {[
        [560, 1.15],
        [668, 0.8],
        [1078, 1.0],
        [1172, 0.7],
      ].map(([x, s]) => (
        <Flamingo key={x} x={x} y={454} s={s} body={C.deep} wing={C.teal} legs={C.deep} />
      ))}
      <path d="M0 560 L0 474 C 82 490 172 516 270 560 Z" fill={C.cream} opacity={0.95} />
      <g fill="none" stroke={C.deep} strokeWidth={3.5} strokeLinecap="round" opacity={0.75}>
        <path d="M70 520 C 78 496 82 480 80 462" />
        <path d="M84 520 C 94 500 100 486 106 472" />
        <path d="M120 536 C 126 518 128 504 126 490" />
      </g>
      <ReedClump x={50} y={570} s={1.12} color={C.deep} />
      <ReedClump x={128} y={572} s={0.8} color={C.green} opacity={0.92} />
      <ReedClump x={1550} y={570} s={1.12} color={C.deep} flip />
      <ReedClump x={1472} y={572} s={0.8} color={C.green} flip opacity={0.92} />
    </HorizonScene>
  );
}

function CoverLakes({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={1600}
      h={560}
      sky={["#d1ebef", "#e5f3ea", "#fff0c8"]}
      water={["#5fc0c7", "#1f8f97", "#004d40"]}
      waterY={338}
      sun={{ x: 800, y: 274, r: 106, glowR: 336, ring: true }}
      ridges={[
        {
          d: "M0 338 L 90 292 L 150 318 L 230 250 L 300 300 L 372 228 L 450 296 L 520 268 L 590 322 L 648 318 L 648 342 L 0 342 Z",
          fill: "#a9dccd",
          opacity: 0.55,
        },
        {
          d: "M 952 342 L 1020 318 L 1090 264 L 1160 300 L 1236 222 L 1310 290 L 1384 252 L 1460 304 L 1540 280 L 1600 320 L 1600 342 Z",
          fill: "#a9dccd",
          opacity: 0.55,
        },
        {
          d: "M0 342 C 120 324 260 330 410 334 C 300 342 150 344 0 348 Z",
          fill: C.lime,
          opacity: 0.42,
        },
        {
          d: "M1600 342 C 1480 324 1340 330 1190 334 C 1300 342 1450 344 1600 348 Z",
          fill: C.lime,
          opacity: 0.42,
        },
        {
          d: "M0 342 C 130 334 270 336 380 346 C 260 354 110 354 0 360 Z",
          fill: C.cream,
          opacity: 0.9,
        },
        {
          d: "M1600 346 C 1480 338 1340 340 1240 348 C 1350 356 1490 356 1600 360 Z",
          fill: C.cream,
          opacity: 0.9,
        },
      ]}
      birds={[
        [590, 150, 1.45, 0.66],
        [652, 168, 1.22, 0.62],
        [714, 184, 1.1, 0.58],
        [780, 196, 1.0, 0.55],
        [850, 202, 1.0, 0.55],
        [918, 198, 1.05, 0.55],
        [988, 186, 1.15, 0.58],
        [1052, 168, 1.3, 0.62],
        [1112, 146, 1.45, 0.66],
        [452, 176, 0.95, 0.45],
        [396, 150, 0.85, 0.4],
        [1186, 186, 0.9, 0.42],
      ]}
    >
      <SunPath x={800} y={350} halfWidth={112} />
      <path
        d="M0 500 C 180 460 340 452 500 470 C 360 494 200 520 90 560 L0 560 Z"
        fill={C.cream}
        opacity={0.92}
      />
      <path
        d="M1600 500 C 1450 470 1300 464 1160 478 C 1290 500 1430 524 1520 560 L1600 560 Z"
        fill={C.cream}
        opacity={0.86}
      />
      <g clipPath={`url(#${p}below)`}>
        {[
          [470, 0.72],
          [978, 0.82],
          [1062, 0.62],
        ].map(([x, s]) => (
          <Flamingo
            key={x}
            x={x}
            y={444}
            s={s}
            body={C.deep}
            wing={C.teal}
            legs={C.deep}
            opacity={0.18}
            reflected
          />
        ))}
      </g>
      {[
        [470, 0.72],
        [978, 0.82],
        [1062, 0.62],
      ].map(([x, s]) => (
        <Flamingo key={x} x={x} y={444} s={s} body={C.deep} wing={C.teal} legs={C.deep} />
      ))}
      <ReedClump x={52} y={570} s={1.05} color={C.deep} />
      <ReedClump x={130} y={572} s={0.76} color={C.green} opacity={0.92} />
      <ReedClump x={1548} y={570} s={1.05} color={C.deep} flip />
      <ReedClump x={1470} y={572} s={0.76} color={C.green} flip opacity={0.92} />
      <g fill="none" stroke={C.green} strokeWidth={2.4} opacity={0.12}>
        <path d="M 1600 66 C 1470 44 1360 104 1240 84 C 1150 68 1094 112 1032 100" />
        <path d="M 1600 102 C 1480 80 1370 138 1258 118 C 1186 106 1142 138 1100 132" />
      </g>
    </HorizonScene>
  );
}

/* ---------- Polaroids ---------- */

function FlamingoScene({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#e7f4f4", "#f1f6ea", "#fbf4dc"]}
      water={["#9bd8dc", "#3aa7ac", "#006a57"]}
      waterY={392}
      sun={{ x: 594, y: 170, r: 92, glowR: 240 }}
      ridges={[
        {
          d: "M0 392 C 120 372 240 352 360 366 C 470 378 560 358 660 364 C 720 368 760 380 800 382 L800 404 L0 404 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
        {
          d: "M0 398 C 120 388 240 394 400 386 C 560 378 680 392 800 388 L800 404 L0 404 Z",
          fill: C.lime,
          opacity: 0.42,
        },
      ]}
      birds={[
        [140, 126, 1.35, 0.5],
        [196, 158, 1.0, 0.45],
        [92, 166, 0.9, 0.42],
      ]}
    >
      <SunPath x={594} y={404} halfWidth={78} rows={4} gap={20} opacity={0.6} />
      <Flamingo x={654} y={432} s={0.78} body="#2c998c" wing="#6cc3c0" legs="#2c998c" opacity={0.85} />
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={300} y={488} s={2.05} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.16} />
      </g>
      <g fill="none" stroke="#ffffff">
        <ellipse cx={300} cy={489} rx={98} ry={11} strokeWidth={3} opacity={0.5} />
        <ellipse cx={300} cy={490} rx={146} ry={16} strokeWidth={2.5} opacity={0.24} />
      </g>
      <Flamingo x={300} y={488} s={2.05} body={C.green} wing={C.teal} legs={C.ink} />
      <ReedClump x={738} y={606} s={0.86} color={C.deep} />
      <ReedClump x={790} y={608} s={0.68} color={C.green} opacity={0.92} />
      <ReedClump x={52} y={604} s={0.56} color={C.green} opacity={0.85} />
    </HorizonScene>
  );
}

function PhalaropeScene({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#007a64" />
          <stop offset="0.55" stopColor="#006a57" />
          <stop offset="1" stopColor="#004d40" />
        </linearGradient>
        <radialGradient id={`${p}halo`}>
          <stop offset="0" stopColor={C.teal} stopOpacity="0.55" />
          <stop offset="1" stopColor={C.teal} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${p}half`}>
          <rect x="0" y="330" width="800" height="270" />
        </clipPath>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}bg)`} />
      <circle cx="400" cy="330" r="300" fill={`url(#${p}halo)`} />
      <g fill="none" stroke={C.teal}>
        <circle cx="400" cy="330" r="86" strokeWidth="3" opacity="0.6" />
        <circle cx="400" cy="330" r="142" strokeWidth="3" opacity="0.45" />
        <circle cx="400" cy="330" r="204" strokeWidth="2.6" opacity="0.3" />
        <circle cx="400" cy="330" r="272" strokeWidth="2.4" opacity="0.18" />
      </g>
      <g fill="none" stroke={C.aqua} strokeWidth="3" strokeLinecap="round" opacity="0.55">
        <path d="M 212 356 A 190 54 0 0 1 322 300" />
        <path d="M 592 316 A 190 54 0 0 1 470 372" />
        <path d="M 300 344 A 104 30 0 0 0 400 362" opacity="0.7" />
        <path d="M 502 334 A 104 30 0 0 0 430 308" opacity="0.7" />
      </g>
      <g clipPath={`url(#${p}half)`}>
        <Phalarope x={396} y={326} s={3.4} body={C.cream} wing={C.aqua} reflected opacity={0.18} />
      </g>
      <Phalarope x={396} y={326} s={3.4} body={C.cream} wing={C.aqua} />
      <g fill={C.yellow}>
        <circle cx="628" cy="164" r="6" opacity="0.9" />
        <circle cx="662" cy="196" r="3.5" opacity="0.7" />
        <circle cx="176" cy="430" r="5" opacity="0.8" />
        <circle cx="148" cy="396" r="3" opacity="0.6" />
        <circle cx="640" cy="458" r="4" opacity="0.7" />
      </g>
      <g fill={C.aqua} opacity="0.55">
        <circle cx="236" cy="196" r="4" />
        <circle cx="268" cy="226" r="2.6" />
        <circle cx="556" cy="426" r="3.6" />
        <circle cx="522" cy="452" r="2.4" />
      </g>
    </>
  );
}

/* ---------- Seis lagos ---------- */

function LakeMarChiquita({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#dcf0f2", "#e9f4ea", "#faf2d8"]}
      water={["#8fd3d8", "#3ba7ac", "#006a57"]}
      waterY={380}
      sun={{ x: 580, y: 170, r: 84, glowR: 220 }}
      ridges={[
        {
          d: "M0 380 C 130 362 250 346 380 358 C 500 368 600 352 700 360 C 740 364 780 372 800 376 L800 394 L0 394 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
        {
          d: "M0 386 C 150 378 300 384 470 378 C 620 374 720 384 800 382 L800 394 L0 394 Z",
          fill: C.lime,
          opacity: 0.42,
        },
      ]}
      birds={[
        [96, 112, 1.15, 0.5],
        [144, 140, 0.85, 0.45],
        [620, 86, 1.0, 0.45],
      ]}
    >
      <SunPath x={580} y={392} halfWidth={68} rows={4} gap={20} opacity={0.62} />
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={196} y={458} s={1.05} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.16} />
        <Flamingo x={282} y={442} s={0.7} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.14} />
      </g>
      <Flamingo x={282} y={442} s={0.7} body={C.green} wing={C.teal} legs={C.ink} />
      <Flamingo x={196} y={458} s={1.05} body={C.green} wing={C.teal} legs={C.ink} />
      <ReedClump x={742} y={606} s={0.82} color={C.deep} />
      <ReedClump x={790} y={608} s={0.62} color={C.green} flip opacity={0.92} />
      <path d="M0 600 L0 540 C 70 528 130 536 190 560 L 190 600 Z" fill={C.cream} opacity={0.85} />
    </HorizonScene>
  );
}

function LakePozuelos({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d6edf2", "#e2f2ef", "#f3f1df"]}
      water={["#9fd9dd", "#44adb7", "#0b7a80"]}
      waterY={402}
      sun={{ x: 610, y: 150, r: 66, glowR: 190 }}
      ridges={[
        {
          d: "M0 404 L 60 356 L 120 372 L 190 300 L 250 350 L 320 282 L 390 352 L 450 326 L 520 372 L 600 390 L 800 394 L800 414 L0 414 Z",
          fill: "#8fcfc0",
          opacity: 0.55,
        },
        {
          d: "M0 406 L 90 376 L 160 390 L 230 356 L 300 394 L 370 364 L 440 398 L 520 386 L 600 402 L 800 406 L800 416 L0 416 Z",
          fill: "#3f9c86",
          opacity: 0.55,
        },
        {
          d: "M0 406 C 160 398 320 402 480 398 C 620 394 720 400 800 402 L800 416 L0 416 Z",
          fill: C.lime,
          opacity: 0.45,
        },
      ]}
      birds={[
        [120, 118, 1.2, 0.5],
        [176, 148, 0.9, 0.42],
        [500, 100, 0.95, 0.42],
      ]}
    >
      <SunPath x={610} y={414} halfWidth={58} rows={4} gap={20} opacity={0.6} />
      <g clipPath={`url(#${p}below)`}>
        <Tufa x={192} y={480} s={1.3} front={C.cream} side="#cde6e0" opacity={0.95} />
      </g>
      <Tufa x={192} y={480} s={1.3} front={C.cream} side="#cde6e0" />
      <ReedClump x={52} y={604} s={0.62} color={C.deep} />
      <ReedClump x={752} y={606} s={0.6} color={C.green} flip opacity={0.9} />
    </HorizonScene>
  );
}

function LakeMelincue({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#f7f1da", "#fbeec2", "#ffe9a6"]}
      water={["#a7dde0", "#47adb6", "#0d7f88"]}
      waterY={352}
      sun={{ x: 400, y: 286, r: 100, glowR: 270, glow: 0.6 }}
      ridges={[
        {
          d: "M0 352 C 200 348 420 350 640 348 C 720 347 780 350 800 350 L800 362 L0 362 Z",
          fill: "#a9dccd",
          opacity: 0.55,
        },
        {
          d: "M0 350 C 180 352 360 350 540 352 C 680 354 740 352 800 352 L800 360 L0 360 Z",
          fill: C.lime,
          opacity: 0.5,
        },
      ]}
      birds={[
        [104, 122, 1.25, 0.5],
        [160, 152, 0.9, 0.45],
        [650, 108, 1.1, 0.48],
        [704, 138, 0.8, 0.42],
      ]}
      waves={[386, 446, 520]}
    >
      <g fill="none" stroke={C.cream} strokeWidth="4" strokeLinecap="round" opacity="0.5">
        <path d="M 70 150 C 170 136 280 150 380 138" />
        <path d="M 470 186 C 560 172 650 186 740 172" />
        <path d="M 120 206 C 190 196 250 206 310 198" opacity="0.6" />
      </g>
      <SunPath x={400} y={362} halfWidth={142} rows={6} gap={20} opacity={0.78} />
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={648} y={432} s={0.6} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.14} />
      </g>
      <Flamingo x={648} y={432} s={0.6} body={C.green} wing={C.teal} legs={C.ink} />
      <ReedClump x={54} y={606} s={0.78} color={C.deep} />
      <ReedClump x={104} y={608} s={0.56} color={C.green} opacity={0.9} />
    </HorizonScene>
  );
}

function LakeMono({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#dceff2", "#e9f4ec", "#f8f3db"]}
      water={["#9bd8dd", "#3ba7b0", "#006a57"]}
      waterY={392}
      sun={{ x: 150, y: 152, r: 62, glowR: 180 }}
      ridges={[
        {
          d: "M0 392 C 120 360 240 340 360 356 C 480 372 560 356 660 366 C 730 372 770 384 800 388 L800 406 L0 406 Z",
          fill: C.lime,
          opacity: 0.3,
        },
        {
          d: "M0 398 C 150 380 320 384 480 392 C 620 398 720 396 800 394 L800 406 L0 406 Z",
          fill: C.green,
          opacity: 0.2,
        },
      ]}
      birds={[
        [270, 108, 1.1, 0.5],
        [322, 134, 0.8, 0.44],
        [620, 104, 1.0, 0.46],
      ]}
    >
      <SunPath x={150} y={402} halfWidth={54} rows={4} gap={20} opacity={0.6} />
      <g clipPath={`url(#${p}below)`}>
        <Tufa x={284} y={476} s={1.55} front={C.cream} side="#cde6e0" opacity={0.42} reflected />
        <Tufa x={446} y={482} s={2.15} front={C.cream} side="#cde6e0" opacity={0.42} reflected />
        <Tufa x={536} y={464} s={1.05} front={C.cream} side="#cde6e0" opacity={0.4} reflected />
      </g>
      <Tufa x={536} y={464} s={1.05} front={C.cream} side="#cde6e0" />
      <Tufa x={446} y={482} s={2.15} front={C.cream} side="#cde6e0" />
      <Tufa x={284} y={476} s={1.55} front={C.cream} side="#cde6e0" />
      <g fill="none" stroke="#ffffff">
        <ellipse cx={446} cy={484} rx={72} ry={8} strokeWidth={2.6} opacity={0.5} />
        <ellipse cx={284} cy={478} rx={48} ry={6} strokeWidth={2.4} opacity={0.45} />
      </g>
      <ReedClump x={760} y={606} s={0.62} color={C.deep} flip />
      <ReedClump x={48} y={604} s={0.55} color={C.deep} />
    </HorizonScene>
  );
}

function LakeGreatSalt({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d9eff3", "#e8f4ee", "#faf4dc"]}
      water={["#a5dde0", "#57b9c0", "#2e97a0"]}
      waterY={356}
      sun={{ x: 600, y: 160, r: 74, glowR: 200 }}
      ridges={[
        {
          d: "M0 356 C 180 340 340 336 520 348 C 660 356 740 352 800 354 L800 368 L0 368 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
      ]}
      birds={[
        [120, 118, 1.15, 0.5],
        [174, 148, 0.85, 0.42],
        [672, 100, 1.0, 0.45],
      ]}
      waves={[452, 512, 566]}
    >
      <g fill={C.cream}>
        <path d="M0 356 L 268 356 L 226 398 L 0 410 Z" opacity="0.95" />
        <path d="M 338 356 L 628 356 L 596 392 L 300 396 Z" opacity="0.88" />
        <path d="M 684 356 L 800 356 L 800 402 L 656 398 Z" opacity="0.92" />
      </g>
      <g fill="none" stroke={C.teal} strokeWidth="2.4" opacity="0.45">
        <path d="M 30 378 L 230 378 M 10 392 L 216 392 M 360 374 L 600 374 M 330 386 L 590 386 M 700 380 L 800 380" />
        <path d="M 118 358 L 104 396 M 430 358 L 410 388 M 534 358 L 520 382 M 734 358 L 720 396" />
      </g>
      <SunPath x={600} y={366} halfWidth={64} rows={4} gap={20} opacity={0.6} />
      <g fill={C.yellow} opacity="0.85">
        <circle cx="120" cy="376" r="5" />
        <circle cx="462" cy="372" r="4" />
      </g>
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={430} y={452} s={0.7} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.14} />
      </g>
      <Flamingo x={430} y={452} s={0.7} body={C.green} wing={C.teal} legs={C.ink} />
    </HorizonScene>
  );
}

function LakeAbert({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d9edf1", "#e7f3ea", "#f8f2da"]}
      water={["#9bd8dd", "#3ba7b0", "#006a57"]}
      waterY={384}
      sun={{ x: 220, y: 170, r: 74, glowR: 200 }}
      ridges={[
        {
          d: "M0 384 L 0 322 L 72 322 L 98 342 L 152 342 L 184 312 L 250 312 L 282 348 L 360 348 L 402 332 L 470 332 L 512 362 L 600 362 L 642 346 L 720 346 L 762 368 L 800 368 L 800 398 L 0 398 Z",
          fill: "#7cc4b3",
          opacity: 0.5,
        },
        {
          d: "M0 384 C 140 370 300 376 470 372 C 630 368 730 376 800 374 L800 398 L0 398 Z",
          fill: C.lime,
          opacity: 0.42,
        },
      ]}
      birds={[
        [120, 112, 1.2, 0.5],
        [176, 142, 0.9, 0.44],
        [610, 102, 1.05, 0.46],
      ]}
    >
      <SunPath x={220} y={396} halfWidth={62} rows={4} gap={20} opacity={0.62} />
      <g clipPath={`url(#${p}below)`}>
        <Tufa x={556} y={478} s={1.15} front={C.cream} side="#cde6e0" opacity={0.9} />
      </g>
      <Tufa x={556} y={478} s={1.15} front={C.cream} side="#cde6e0" />
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={410} y={452} s={0.72} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.14} />
      </g>
      <Flamingo x={410} y={452} s={0.72} body={C.green} wing={C.teal} legs={C.ink} />
      <ReedClump x={50} y={606} s={0.82} color={C.deep} />
      <ReedClump x={104} y={608} s={0.58} color={C.green} opacity={0.9} />
      <ReedClump x={758} y={606} s={0.74} color={C.deep} flip />
    </HorizonScene>
  );
}

/* ---------- Proyectos ---------- */

function ProjectHuellas({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6f2c4" />
          <stop offset="0.6" stopColor="#c9e38f" />
          <stop offset="1" stopColor="#9fd274" />
        </linearGradient>
        <radialGradient id={`${p}glow`}>
          <stop offset="0" stopColor={C.yellow} stopOpacity="0.8" />
          <stop offset="1" stopColor={C.yellow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}bg)`} />
      <circle cx="636" cy="128" r="150" fill={`url(#${p}glow)`} opacity="0.7" />
      <circle cx="636" cy="128" r="62" fill={C.yellow} />
      <path
        d="M0 510 C 180 470 400 492 620 470 C 700 462 760 468 800 464 L800 600 L0 600 Z"
        fill={C.green}
      />
      <path
        d="M0 566 C 220 528 470 552 800 524 L800 600 L0 600 Z"
        fill={C.deep}
      />
      <g fill="none" stroke={C.green} strokeWidth="2.6" opacity="0.2">
        <path d="M-10 70 C 110 48 220 108 340 88 C 420 74 470 112 520 104" />
        <path d="M-10 104 C 120 84 230 140 342 120 C 404 110 444 138 480 132" />
      </g>
      {/* Rastro de huellas */}
      <Footprint x={152} y={486} s={1.2} rotate={16} opacity={0.42} />
      <Footprint x={206} y={460} s={1.26} rotate={12} opacity={0.35} />
      <Footprint x={258} y={438} s={1.32} rotate={8} opacity={0.28} />
      <Footprint x={308} y={418} s={1.38} rotate={4} opacity={0.22} />
      {/* Ñandú */}
      <g transform="translate(452 500) scale(2.5)">
        <ellipse cx="0" cy="-30" rx="36" ry="22" fill={C.deep} />
        <path d="M-34 -36 C-44 -44 -48 -34 -40 -28 Z" fill={C.deep} />
        <path d="M-15 -36 C-25 -44 -34 -38 -30 -30 C-24 -34 -20 -34 -15 -36 Z" fill={C.deep} />
        <path
          d="M18 -44 C30 -58 24 -74 30 -84"
          fill="none"
          stroke={C.deep}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx="32" cy="-90" r="8" fill={C.deep} />
        <path d="M38 -92 L52 -88 L39 -86 Z" fill={C.deep} />
        <path d="M-8 -8 L-10 22 M10 -8 L14 22" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M-22 -22 C-8 -32 12 -32 24 -24 C10 -14 -10 -14 -22 -22 Z" fill={C.teal} />
      </g>
      <g fill="none" stroke={C.cream} strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
        <path d="M 620 520 C 630 494 634 476 630 456" />
        <path d="M 636 522 C 648 500 654 484 660 468" />
        <path d="M 690 512 C 696 490 698 474 694 458" />
        <path d="M 706 514 C 716 496 722 480 728 466" />
      </g>
      <Birds
        items={[
          [110, 128, 1.25, 0.5],
          [166, 158, 0.9, 0.44],
          [558, 92, 1.0, 0.42],
        ]}
        color={C.deep}
      />
    </>
  );
}

function ProjectEslabon({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f5f6" />
          <stop offset="0.55" stopColor="#b9e0e4" />
          <stop offset="1" stopColor="#8fd3d8" />
        </linearGradient>
        <radialGradient id={`${p}glow`}>
          <stop offset="0" stopColor={C.teal} stopOpacity="0.35" />
          <stop offset="1" stopColor={C.teal} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}bg)`} />
      <circle cx="400" cy="300" r="320" fill={`url(#${p}glow)`} />
      <circle cx="640" cy="118" r="58" fill={C.yellow} />
      <g fill="none" stroke={C.teal} strokeWidth="3" opacity="0.4">
        <ellipse cx="400" cy="360" rx="330" ry="90" />
        <ellipse cx="400" cy="360" rx="240" ry="64" opacity="0.7" />
        <ellipse cx="400" cy="360" rx="150" ry="40" opacity="0.55" />
      </g>
      <g fill="none" stroke="#ffffff" strokeLinecap="round">
        <path d={wavePath(800, 300, 7, 82)} strokeWidth="3" opacity="0.35" />
        <path d={wavePath(800, 396, 7, 96)} strokeWidth="3" opacity="0.28" />
      </g>
      <path
        d="M0 600 C 170 522 300 508 430 510 C 560 512 690 538 800 600 Z"
        fill={C.green}
      />
      <path d="M0 600 C 220 556 470 552 800 576 L800 600 Z" fill={C.deep} />
      <Mushroom x={288} y={536} s={2.0} cap={C.teal} />
      <Mushroom x={548} y={524} s={2.35} cap={C.green} />
      <Mushroom x={410} y={494} s={3.3} cap={C.green} />
      <g fill={C.yellow}>
        <circle cx="232" cy="300" r="5" opacity="0.9" />
        <circle cx="566" cy="252" r="4" opacity="0.8" />
        <circle cx="486" cy="214" r="3" opacity="0.7" />
        <circle cx="150" cy="352" r="3.5" opacity="0.75" />
      </g>
      <g fill={C.cream} opacity="0.85">
        <circle cx="620" cy="330" r="4" />
        <circle cx="252" cy="222" r="3" />
        <circle cx="704" cy="260" r="3.5" />
      </g>
    </>
  );
}

function ProjectSabores({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0bd" />
          <stop offset="0.6" stopColor="#ffdd6b" />
          <stop offset="1" stopColor="#ffcc26" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}bg)`} />
      <circle cx="120" cy="560" r="260" fill={C.cream} opacity="0.35" />
      <circle cx="700" cy="80" r="170" fill={C.cream} opacity="0.3" />
      {/* Rama de algarroba */}
      <g transform="translate(196 300) scale(2.45)">
        <path d="M-40 -30 C-20 -54 10 -60 44 -44" fill="none" stroke={C.deep} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M0 -6 C16 -34 14 -74 0 -104 C-10 -74 -10 -34 0 -6 Z" fill={C.deep} />
        <path d="M14 -10 C34 -32 40 -64 34 -92 C20 -66 12 -38 14 -10 Z" fill={C.green} />
        <path d="M-28 -22 C-44 -34 -56 -34 -66 -24 C-52 -18 -40 -16 -28 -22 Z" fill={C.green} />
        <path d="M-34 26 C-52 22 -62 12 -60 2 C-48 8 -40 14 -34 26 Z" fill={C.green} />
        <path d="M 26 -82 C 44 -96 58 -96 68 -86 C 54 -80 42 -78 26 -82 Z" fill={C.lime} />
      </g>
      {/* Plato y bombones */}
      <ellipse cx="470" cy="486" rx="244" ry="46" fill={C.cream} opacity="0.92" />
      <ellipse cx="470" cy="486" rx="244" ry="46" fill="none" stroke={C.deep} strokeWidth="3" opacity="0.25" />
      <g>
        <circle cx="452" cy="418" r="62" fill={C.deep} />
        <path d="M 414 404 C 436 380 472 380 492 406" fill="none" stroke={C.cream} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
        <path d="M 424 432 C 446 448 476 448 494 430" fill="none" stroke={C.teal} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
        <circle cx="336" cy="462" r="42" fill={C.green} />
        <path d="M 312 452 C 326 436 350 438 360 458" fill="none" stroke={C.yellow} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="548" cy="464" r="36" fill={C.cream} />
        <path d="M 528 458 C 540 444 558 446 568 462" fill="none" stroke={C.deep} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="588" cy="404" r="22" fill={C.lime} />
      </g>
      <g fill={C.cream} opacity="0.8">
        <circle cx="640" cy="220" r="5" />
        <circle cx="672" cy="250" r="3.4" />
        <circle cx="610" cy="192" r="3" />
      </g>
      <Birds
        items={[
          [110, 118, 1.2, 0.5],
          [166, 148, 0.88, 0.44],
        ]}
        color={C.deep}
      />
    </>
  );
}

function ProjectIcara({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dff2f4" />
          <stop offset="0.6" stopColor="#bfe5e8" />
          <stop offset="1" stopColor="#9ad6dc" />
        </linearGradient>
        <linearGradient id={`${p}lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#44adb7" />
          <stop offset="1" stopColor="#006a57" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}bg)`} />
      <circle cx="128" cy="120" r="64" fill={C.yellow} />
      <circle cx="128" cy="120" r="104" fill={C.yellow} opacity="0.14" />
      {/* Riberas */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M 118 -30 C 230 120 116 224 262 336 C 344 400 366 438 404 478"
          stroke={C.lime}
          strokeWidth="104"
          opacity="0.55"
        />
        <path
          d="M 706 -30 C 560 116 700 240 562 344 C 478 406 448 438 420 478"
          stroke={C.lime}
          strokeWidth="104"
          opacity="0.55"
        />
        <path
          d="M 118 -30 C 230 120 116 224 262 336 C 344 400 366 438 404 478"
          stroke={C.aqua}
          strokeWidth="60"
        />
        <path
          d="M 706 -30 C 560 116 700 240 562 344 C 478 406 448 438 420 478"
          stroke={C.aqua}
          strokeWidth="60"
        />
        <path
          d="M 118 -30 C 230 120 116 224 262 336 C 344 400 366 438 404 478"
          stroke={C.teal}
          strokeWidth="26"
        />
        <path
          d="M 706 -30 C 560 116 700 240 562 344 C 478 406 448 438 420 478"
          stroke={C.teal}
          strokeWidth="26"
        />
      </g>
      <rect y="470" width="800" height="130" fill={`url(#${p}lake)`} />
      <g fill="none" stroke="#ffffff" strokeLinecap="round">
        <path d={wavePath(800, 510, 7, 82)} strokeWidth="3" opacity="0.28" />
        <path d={wavePath(800, 552, 7, 96)} strokeWidth="3" opacity="0.2" />
      </g>
      {/* Medidor de calidad de agua */}
      <g transform="translate(612 220)">
        <circle r="74" fill={C.cream} />
        <circle r="74" fill="none" stroke={C.green} strokeWidth="10" />
        <path d="M 0 -64 A 64 64 0 0 1 55 32" fill="none" stroke={C.teal} strokeWidth="10" strokeLinecap="round" />
        <path
          d="M 0 -34 C 22 -6 26 14 0 28 C -26 14 -22 -6 0 -34 Z"
          fill={C.teal}
        />
        <path d="M 0 -12 C 8 -2 8 6 0 10 C -8 6 -8 -2 0 -12 Z" fill={C.cream} opacity="0.7" />
        <g stroke={C.green} strokeWidth="4" strokeLinecap="round" opacity="0.55">
          <path d="M 0 -46 L 0 -40" />
          <path d="M 42 -22 L 36 -18" />
          <path d="M -42 -22 L -36 -18" />
        </g>
      </g>
      <g fill="none" stroke={C.green} strokeWidth="2.6" opacity="0.22">
        <path d="M 40 420 C 120 400 170 430 240 416" />
        <path d="M 560 130 C 640 112 700 140 770 126" />
      </g>
      <Birds
        items={[
          [320, 100, 1.15, 0.5],
          [376, 128, 0.85, 0.42],
        ]}
        color={C.deep}
      />
    </>
  );
}

/* ---------- Escenas comunitarias + barco + monte ---------- */

function CommunityScene({ p, kind }: { p: string; kind: "pozuelos" | "ansenuza" | "mono" }) {
  if (kind === "pozuelos") {
    return (
      <HorizonScene
        p={p}
        w={800}
        h={600}
        sky={["#d6edf2", "#e3f3ee", "#f4f1de"]}
        water={["#9fd9dd", "#44adb7", "#0b7a80"]}
        waterY={390}
        sun={{ x: 632, y: 140, r: 64, glowR: 186 }}
        ridges={[
          {
            d: "M0 392 L 60 344 L 120 362 L 190 286 L 250 340 L 322 270 L 392 342 L 452 316 L 520 362 L 604 382 L 800 386 L800 404 L0 404 Z",
            fill: "#8fcfc0",
            opacity: 0.55,
          },
          {
            d: "M0 394 L 90 364 L 160 380 L 230 344 L 300 384 L 370 352 L 440 388 L 520 374 L 600 392 L 800 394 L800 406 L0 406 Z",
            fill: "#3f9c86",
            opacity: 0.55,
          },
        ]}
        birds={[
          [110, 118, 1.2, 0.5],
          [166, 148, 0.88, 0.42],
        ]}
      >
        <SunPath x={632} y={402} halfWidth={56} rows={4} gap={20} opacity={0.58} />
        <path
          d="M0 600 L0 468 C 150 450 300 458 436 486 C 566 512 690 494 800 468 L800 600 Z"
          fill={C.cream}
        />
        <path
          d="M0 600 L0 530 C 170 512 320 520 460 542 C 600 562 710 552 800 532 L800 600 Z"
          fill={C.sand}
          opacity="0.85"
        />
        <Figure x={250} y={540} s={1.9} color={C.deep} arm="down" />
        <Bag x={292} y={542} s={1.15} color={C.yellow} />
        <Figure x={344} y={548} s={1.65} color={C.green} arm="up" />
        <Bag x={308} y={552} s={0.9} color={C.teal} />
        <Figure x={430} y={540} s={1.8} color={C.deep} arm="both" />
        <Bag x={472} y={542} s={1.05} color={C.yellow} />
        <ReedClump x={748} y={606} s={0.72} color={C.deep} flip />
      </HorizonScene>
    );
  }
  if (kind === "ansenuza") {
    return (
      <HorizonScene
        p={p}
        w={800}
        h={600}
        sky={["#e2f3f1", "#dcf0dc", "#f2f3d0"]}
        water={["#9bd8dc", "#3aa7ac", "#006a57"]}
        waterY={378}
        sun={{ x: 168, y: 148, r: 78, glowR: 210 }}
        ridges={[
          {
            d: "M0 380 C 130 358 260 340 400 354 C 540 368 650 350 800 360 L800 394 L0 394 Z",
            fill: "#a9dccd",
            opacity: 0.5,
          },
          {
            d: "M0 386 C 150 378 300 384 470 378 C 620 374 720 384 800 382 L800 394 L0 394 Z",
            fill: C.lime,
            opacity: 0.45,
          },
        ]}
        birds={[
          [560, 108, 1.2, 0.5],
          [616, 136, 0.9, 0.44],
          [660, 112, 0.8, 0.4],
        ]}
      >
        <SunPath x={168} y={392} halfWidth={64} rows={4} gap={20} opacity={0.6} />
        <path
          d="M0 600 L0 490 C 170 472 340 484 500 510 C 620 528 720 516 800 496 L800 600 Z"
          fill={C.cream}
        />
        <Figure x={330} y={548} s={1.95} color={C.green} arm="down" />
        <Bag x={374} y={550} s={1.15} color={C.yellow} />
        <Figure x={472} y={552} s={1.7} color={C.deep} arm="up" />
        <Bag x={508} y={554} s={0.95} color={C.teal} />
        <ReedClump x={54} y={606} s={0.88} color={C.deep} />
        <ReedClump x={112} y={608} s={0.62} color={C.green} opacity={0.9} />
        <ReedClump x={754} y={606} s={0.7} color={C.deep} flip />
      </HorizonScene>
    );
  }
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#dceff2", "#e9f4ec", "#f8f3db"]}
      water={["#9bd8dd", "#3ba7b0", "#006a57"]}
      waterY={390}
      sun={{ x: 600, y: 152, r: 70, glowR: 196 }}
      ridges={[
        {
          d: "M0 392 C 120 366 240 348 360 360 C 480 372 560 356 660 366 C 730 372 770 384 800 388 L800 406 L0 406 Z",
          fill: C.lime,
          opacity: 0.3,
        },
        {
          d: "M0 398 C 150 382 320 386 480 392 C 620 398 720 396 800 394 L800 406 L0 406 Z",
          fill: C.green,
          opacity: 0.2,
        },
      ]}
      birds={[
        [120, 110, 1.15, 0.5],
        [176, 138, 0.85, 0.42],
      ]}
    >
      <g clipPath={`url(#${p}below)`}>
        <Tufa x={662} y={468} s={1.2} front={C.cream} side="#cde6e0" opacity={0.4} reflected />
      </g>
      <Tufa x={662} y={468} s={1.2} front={C.cream} side="#cde6e0" />
      <path
        d="M0 600 L0 494 C 160 478 330 488 490 510 C 620 528 720 514 800 498 L800 600 Z"
        fill={C.cream}
      />
      <Figure x={250} y={546} s={1.85} color={C.deep} arm="up" />
      <Bag x={290} y={548} s={1.05} color={C.yellow} />
      <Figure x={364} y={552} s={1.6} color={C.green} arm="down" />
      <Bag x={396} y={554} s={0.9} color={C.teal} />
      <ReedClump x={58} y={606} s={0.78} color={C.deep} />
    </HorizonScene>
  );
}

function BoatScene({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d8eef1", "#e8f4ec", "#fbf3da"]}
      water={["#8fd3d8", "#3ba7b0", "#006a57"]}
      waterY={362}
      sun={{ x: 566, y: 168, r: 84, glowR: 220 }}
      ridges={[
        {
          d: "M0 362 C 130 344 250 330 380 342 C 500 352 600 336 700 344 C 740 348 780 356 800 360 L800 376 L0 376 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
        {
          d: "M0 368 C 150 360 300 366 470 360 C 620 356 720 366 800 364 L800 376 L0 376 Z",
          fill: C.lime,
          opacity: 0.42,
        },
      ]}
      birds={[
        [110, 112, 1.2, 0.5],
        [166, 142, 0.88, 0.44],
        [640, 96, 1.0, 0.45],
      ]}
    >
      <SunPath x={566} y={374} halfWidth={70} rows={4} gap={20} opacity={0.62} />
      <g clipPath={`url(#${p}below)`}>
        <Boat x={334} y={444} s={2.5} reflected opacity={0.18} />
      </g>
      <g fill="none" stroke="#ffffff">
        <ellipse cx={334} cy={458} rx={140} ry={12} strokeWidth={2.8} opacity={0.45} />
        <ellipse cx={334} cy={460} rx={188} ry={17} strokeWidth={2.4} opacity={0.22} />
      </g>
      <Boat x={334} y={444} s={2.5} />
      <ReedClump x={748} y={606} s={0.86} color={C.deep} />
      <ReedClump x={792} y={608} s={0.64} color={C.green} flip opacity={0.92} />
      <ReedClump x={52} y={604} s={0.6} color={C.green} opacity={0.86} />
    </HorizonScene>
  );
}

function BirdwatchScene({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d9eff2", "#e9f4ec", "#fbf4da"]}
      water={["#8fd3d8", "#3ba7ac", "#006a57"]}
      waterY={392}
      sun={{ x: 176, y: 164, r: 82, glowR: 216 }}
      ridges={[
        {
          d: "M0 392 C 130 370 250 350 380 364 C 500 376 600 356 700 364 C 740 368 780 378 800 382 L800 404 L0 404 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
        {
          d: "M0 398 C 150 388 300 394 470 386 C 620 380 720 392 800 388 L800 404 L0 404 Z",
          fill: C.lime,
          opacity: 0.42,
        },
      ]}
      birds={[
        [448, 128, 1.5, 0.65],
        [516, 148, 1.25, 0.6],
        [584, 164, 1.1, 0.56],
        [648, 174, 1.0, 0.52],
        [712, 176, 1.05, 0.52],
        [776, 166, 1.2, 0.56],
        [584, 96, 0.95, 0.42],
        [350, 176, 1.1, 0.5],
        [296, 152, 0.9, 0.44],
      ]}
    >
      <SunPath x={176} y={404} halfWidth={62} rows={4} gap={20} opacity={0.6} />
      <g clipPath={`url(#${p}below)`}>
        <Flamingo x={618} y={452} s={0.95} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.15} />
        <Flamingo x={700} y={442} s={0.62} body={C.green} wing={C.teal} legs={C.ink} reflected opacity={0.13} />
      </g>
      <Flamingo x={700} y={442} s={0.62} body={C.green} wing={C.teal} legs={C.ink} />
      <Flamingo x={618} y={452} s={0.95} body={C.green} wing={C.teal} legs={C.ink} />
      <ReedClump x={54} y={606} s={0.9} color={C.deep} />
      <ReedClump x={118} y={608} s={0.66} color={C.green} opacity={0.9} />
      <ReedClump x={760} y={606} s={0.66} color={C.deep} flip />
    </HorizonScene>
  );
}

function ForestWalkScene({ p }: { p: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6f3ee" />
          <stop offset="0.65" stopColor="#f1f4de" />
          <stop offset="1" stopColor="#fbf2d4" />
        </linearGradient>
        <radialGradient id={`${p}glow`}>
          <stop offset="0" stopColor={C.yellow} stopOpacity="0.8" />
          <stop offset="1" stopColor={C.yellow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${p}sky)`} />
      <circle cx="626" cy="126" r="190" fill={`url(#${p}glow)`} opacity="0.6" />
      <circle cx="626" cy="126" r="66" fill={C.yellow} />
      <Birds
        items={[
          [92, 108, 1.2, 0.5],
          [148, 138, 0.88, 0.44],
          [240, 92, 0.95, 0.42],
        ]}
        color={C.deep}
      />
      <path
        d="M0 420 C 120 380 260 362 400 380 C 540 398 660 378 800 396 L800 600 L0 600 Z"
        fill="#a9dccd"
        opacity="0.55"
      />
      <path
        d="M0 468 C 140 430 300 446 440 466 C 580 486 690 470 800 480 L800 600 L0 600 Z"
        fill="#7cc4a8"
        opacity="0.6"
      />
      {/* Árboles del monte */}
      {[
        [108, 470, 1.25, C.leaf],
        [212, 484, 1.05, "#2f8f6f"],
        [676, 470, 1.2, C.leaf],
        [736, 486, 0.95, "#2f8f6f"],
        [566, 476, 0.85, C.leaf],
      ].map(([x, y, s, fill], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0 L0 70" stroke={C.deep} strokeWidth="7" strokeLinecap="round" />
          <circle cx="0" cy="-28" r="36" fill={fill as string} />
          <circle cx="-28" cy="2" r="26" fill={fill as string} />
          <circle cx="28" cy="2" r="26" fill={fill as string} />
          <circle cx="0" cy="14" r="30" fill={fill as string} />
        </g>
      ))}
      <path
        d="M0 600 L0 520 C 100 500 190 508 250 532 C 330 502 430 514 490 538 C 570 510 690 514 800 532 L800 600 Z"
        fill={C.green}
      />
      <path
        d="M 330 600 C 372 550 446 512 566 478 C 470 508 416 548 392 600 Z"
        fill={C.cream}
        opacity="0.92"
      />
      <path
        d="M0 600 L0 556 C 150 538 300 552 470 572 C 600 586 720 574 800 560 L800 600 Z"
        fill={C.deep}
      />
      <Figure x={452} y={534} s={1.25} color={C.deep} arm="up" />
      <Figure x={492} y={524} s={1.1} color={C.green} arm="down" />
      <g fill="none" stroke={C.cream} strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
        <path d="M 104 548 C 112 526 116 510 112 494" />
        <path d="M 120 550 C 132 530 138 514 144 500" />
        <path d="M 676 552 C 684 530 686 516 682 500" />
      </g>
    </>
  );
}

function GenericScene({ p }: { p: string }) {
  return (
    <HorizonScene
      p={p}
      w={800}
      h={600}
      sky={["#d9eff2", "#e9f4ec", "#faf3d8"]}
      water={["#8fd3d8", "#3ba7ac", "#006a57"]}
      waterY={390}
      sun={{ x: 560, y: 170, r: 80, glowR: 210 }}
      ridges={[
        {
          d: "M0 392 C 140 370 280 350 420 364 C 560 378 680 360 800 370 L800 406 L0 406 Z",
          fill: "#a9dccd",
          opacity: 0.5,
        },
      ]}
      birds={[
        [130, 120, 1.1, 0.5],
        [186, 148, 0.85, 0.42],
      ]}
    >
      <SunPath x={560} y={402} halfWidth={64} rows={4} gap={20} opacity={0.6} />
      <ReedClump x={56} y={606} s={0.82} color={C.deep} />
      <ReedClump x={748} y={606} s={0.78} color={C.deep} flip />
    </HorizonScene>
  );
}

function renderScene(variant: AmbientaliaArtVariant, p: string): ReactNode {
  switch (variant) {
    case "cover-ansenuza":
      return <CoverAnsenuza p={p} />;
    case "cover-lakes":
      return <CoverLakes p={p} />;
    case "flamingo":
      return <FlamingoScene p={p} />;
    case "phalarope":
      return <PhalaropeScene p={p} />;
    case "lake-mar-chiquita":
      return <LakeMarChiquita p={p} />;
    case "lake-de-los-pozuelos":
      return <LakePozuelos p={p} />;
    case "lake-melincue":
      return <LakeMelincue p={p} />;
    case "lake-mono-lake":
      return <LakeMono p={p} />;
    case "lake-great-salt-lake":
      return <LakeGreatSalt p={p} />;
    case "lake-abert":
      return <LakeAbert p={p} />;
    case "project-huellas":
      return <ProjectHuellas p={p} />;
    case "project-eslabon":
      return <ProjectEslabon p={p} />;
    case "project-sabores":
      return <ProjectSabores p={p} />;
    case "project-icara":
      return <ProjectIcara p={p} />;
    case "community-pozuelos":
      return <CommunityScene p={p} kind="pozuelos" />;
    case "community-ansenuza":
      return <CommunityScene p={p} kind="ansenuza" />;
    case "community-mono":
      return <CommunityScene p={p} kind="mono" />;
    case "boat-mar-chiquita":
      return <BoatScene p={p} />;
    case "birdwatch":
      return <BirdwatchScene p={p} />;
    case "forest-walk":
      return <ForestWalkScene p={p} />;
    default:
      return <GenericScene p={p} />;
  }
}

export function isCoverArt(variant: AmbientaliaArtVariant) {
  return variant === "cover-ansenuza" || variant === "cover-lakes";
}

export default function AmbientaliaArt({
  variant,
  label,
  className = "",
}: {
  variant: AmbientaliaArtVariant;
  label: string;
  className?: string;
}) {
  const rawId = useId();
  const p = `amb${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const cover = isCoverArt(variant);

  return (
    <div
      role="img"
      aria-label={label}
      className={`amb-art amb-art--${variant}${cover ? " amb-art--cover" : ""}${className ? ` ${className}` : ""}`}
    >
      <svg
        viewBox={cover ? "0 0 1600 560" : "0 0 800 600"}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        {renderScene(variant, p)}
      </svg>
    </div>
  );
}
