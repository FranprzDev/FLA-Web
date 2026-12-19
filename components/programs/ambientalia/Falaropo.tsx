"use client";

import { useId } from "react";

interface FalaropoProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const OUTLINE =
  "M155.4 40.1C156.7 39.6 158.4 38.4 160.9 39.3C163.4 40.3 165.3 38.2 170.6 46.0C175.8 53.8 186.9 72.5 192.4 86.0C198.0 99.5 201.8 117.2 203.7 127.0C205.5 136.8 201.7 138.0 203.7 144.7C205.6 151.3 211.4 153.3 215.6 167.0C219.7 180.7 225.7 215.1 228.8 227.0C231.9 238.9 226.5 231.8 234.2 238.6C241.9 245.3 257.5 260.4 275.0 267.3C292.5 274.3 328.0 277.7 339.4 280.3C350.9 283.0 343.1 282.0 343.9 283.1C344.6 284.2 356.7 284.4 343.9 286.9C331.1 289.4 293.6 295.1 267.0 298.1C240.4 301.1 204.8 304.3 184.0 305.0C163.2 305.7 154.0 304.4 142.0 302.4C130.0 300.5 120.6 296.6 112.1 293.1C103.6 289.6 99.2 284.7 91.0 281.6C82.8 278.4 67.3 276.3 62.7 274.3C58.0 272.4 61.3 272.6 63.1 270.0C64.9 267.4 70.1 261.9 73.7 258.8C77.3 255.7 75.1 254.3 84.7 251.6C94.2 248.8 122.4 244.2 131.0 242.1C139.6 240.0 135.0 243.3 136.1 238.8C137.2 234.3 140.4 223.8 137.4 215.0C134.4 206.2 121.3 192.8 118.1 186.0C114.9 179.2 117.6 181.0 118.3 174.0C119.0 167.0 116.4 166.0 122.2 144.0C128.1 122.0 147.8 59.4 153.3 42.1C158.9 24.8 154.2 40.6 155.4 40.1Z";

const BODY =
  "M118 234C180 224 250 248 300 266c30 10 46 16 52 22-20 12-60 22-110 22-60 0-104-14-118-40-2-12-4-26-6-36z";

const BELLY =
  "M126 246C170 254 232 268 292 278c24 4 40 8 46 13-16 9-56 15-106 16-50 1-94-13-106-37z";

const HEAD =
  "M100 228c22-2 38 12 40 30 2 18-12 34-30 36-20 2-36-12-38-32-2-20 10-32 28-34z";

const CROWN =
  "M72 252c0-14 12-24 28-24 10 0 18 4 22 10-14-4-34-2-50 14z";

const FACE =
  "M76 260c10-4 20 0 24 10 4 10-2 20-12 22-10 2-20-4-22-14-1-8 3-15 10-18z";

const WING = "#50301f";
const BACK = "#7c4a30";
const CHESTNUT = "#a4552f";
const CREAM = "#f6f1e2";
const DARK = "#2a1a12";

export default function Falaropo({ size = 64, className, style }: FalaropoProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="45 25 320 300"
      width={size}
      height={(size * 300) / 320}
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
      <g clipPath={`url(#${clipId})`}>
        <path d={OUTLINE} fill={WING} />
        <path d={BODY} fill={BACK} />
        <path d={BELLY} fill={CREAM} />
        <path d={HEAD} fill={CHESTNUT} />
        <path d={CROWN} fill={DARK} />
        <path d={FACE} fill={CREAM} />
      </g>
      <path d="M63 272 94 267" stroke={DARK} strokeWidth={4} strokeLinecap="round" />
      <circle cx="103" cy="252" r="3.4" fill={DARK} />
      <path d="M244 302 196 320" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
      <path d="M256 305 208 326" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}
