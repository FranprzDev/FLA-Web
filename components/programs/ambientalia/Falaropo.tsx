"use client";

import { useId } from "react";

interface FalaropoProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const OUTLINE =
  "M62 268C68 254 78 244 92 240C104 236 116 234 126 230C132 232 136 234 140 236C128 215 120 195 118 176C122 120 138 70 152 44L161 38C176 80 196 150 214 205C222 222 228 230 234 238C270 254 310 270 344 282L349 286C320 292 290 298 262 300C220 303 180 304 150 300C128 297 112 294 100 289C88 282 76 275 62 268Z";

const WING =
  "M140 240C128 217 120 195 118 176C122 120 138 70 152 44L161 38C176 80 196 150 214 205C222 222 228 230 234 242C205 250 170 248 140 240Z";

const BELLY =
  "M118 250C170 258 230 268 290 276C320 280 336 284 344 290C320 298 280 304 240 304C190 304 148 294 128 276Z";

const HEAD =
  "M78 262C82 244 96 234 114 234C132 234 142 246 142 262C142 280 128 292 108 292C88 292 76 280 78 262Z";

const CROWN =
  "M84 252C90 240 102 234 116 236C126 238 132 242 135 248C120 240 100 242 88 256Z";

const FACE =
  "M79 266C87 263 95 262 102 264C110 266 117 269 122 272C116 276 107 278 99 276C90 274 82 271 79 266Z";

const BILL = "M100 258.8 4 262.3 100 265.8Z";

const BACK = "#7c4a30";
const CHESTNUT = "#a4552f";
const CREAM = "#f6f1e2";
const WING_DARK = "#50301f";
const DARK = "#2a1a12";

export default function Falaropo({ size = 64, className, style }: FalaropoProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 20 380 310"
      width={size}
      height={(size * 310) / 380}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={OUTLINE} />
        </clipPath>
      </defs>
      <path d={BILL} fill={DARK} />
      <g clipPath={`url(#${clipId})`}>
        <path d={OUTLINE} fill={BACK} />
        <path d={WING} fill={WING_DARK} />
        <path d={BELLY} fill={CREAM} />
        <path d={HEAD} fill={CHESTNUT} />
        <path d={CROWN} fill={DARK} />
        <path d={FACE} fill={CREAM} />
      </g>
      <circle cx="101" cy="254" r="2.8" fill={DARK} />
      <path d="M250 300 200 318" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
      <path d="M262 303 212 322" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}
