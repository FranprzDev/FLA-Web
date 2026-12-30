"use client";

import { useId } from "react";

interface FalaropoProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const VIEWBOX_WIDTH = 240;
const VIEWBOX_HEIGHT = 180;

const BODY =
  "M42 124 C 72 104, 108 94, 146 88 C 158 86, 168 80, 176 76 C 186 72, 194 76, 195 84 C 196 92, 189 98, 180 100 C 166 104, 156 110, 144 119 C 122 133, 84 137, 58 133 C 50 132, 44 129, 42 124 Z";

const BELLY =
  "M60 124 C 92 127, 126 123, 150 113 C 160 109, 170 103, 178 99 C 168 104, 158 110, 144 119 C 122 132, 86 136, 62 132 C 57 131, 56 127, 60 124 Z";

const FAR_WING = "M150 92 C 156 66, 170 44, 190 30 C 186 50, 180 72, 170 94 Z";

const NEAR_WING =
  "M152 91 C 150 66, 136 42, 106 20 C 101 30, 100 48, 103 62 C 107 78, 118 92, 134 99 Z";

const FEATHER = "M142 88 C 132 70, 122 50, 109 32";

const BILL = "M192 81 C 208 79, 223 77, 236 76 C 223 80, 208 86, 191 91 Z";

const LEGS = ["M84 132 C 66 140, 48 148, 28 153", "M96 133 C 80 142, 62 150, 42 157"];

const CREAM = "#f7f4e7";
const INK = "#052a1e";
const GOLD = "#f2bf27";

export default function Falaropo({ size = 64, color = GOLD, className, style }: FalaropoProps) {
  const clipId = useId();
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      width={size}
      height={(size * VIEWBOX_HEIGHT) / VIEWBOX_WIDTH}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <path d={FAR_WING} fill={color} opacity={0.72} />
      <path d={BODY} fill={color} />
      <g clipPath={`url(#${clipId})`}>
        <path d={BELLY} fill={CREAM} />
      </g>
      <path d={NEAR_WING} fill={color} />
      <path d={FEATHER} fill="none" stroke={CREAM} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
      <path d={BILL} fill={CREAM} />
      <circle cx={182} cy={84} r={2.4} fill={INK} />
      {LEGS.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={CREAM}
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}
    </svg>
  );
}
