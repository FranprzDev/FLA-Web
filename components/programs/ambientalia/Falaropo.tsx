"use client";

interface FalaropoProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function Falaropo({ size = 64, color = "#f2bf27", className, style }: FalaropoProps) {
  return (
    <svg
      viewBox="0 0 200 120"
      width={size}
      height={(size * 120) / 200}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g fill={color}>
        <path d="M143 52c-4-2.2-8.4-3.2-12.8-3l-9 .6-5.2-6.2c-2.6-3-6.2-4.8-10-5.2-4.6-.4-9.2.4-13.4 2.2-5 2.2-9.4 5.6-13 9.8-3 3.4-5.4 7.2-7.2 11.2-1.4 3-3.4 5.6-6 7.6l-5.4 4.2 9.6-1.6c4.6-.8 8.8-2.8 12.2-6l4.2-4 2.2 6.6c1 3 3.2 5.4 6 6.6l9.6 4.2-2.6-6.6c-.8-2-1-4.2-.6-6.4l.8-4 9.4 3.2c3.6 1.2 7.6 1.2 11.2 0l9.4-3 4.4-2.2 8 1.6-3-4 4.2-2-5.2-2-2.6-3.6-4.4-.8z" />
        <path d="M117 46c-1-10.6 1.6-21.2 7.6-30 2.6-3.8 5.8-7.2 9.4-10-1.6 6-2 12.2-1.2 18.4.8 6.8 2.8 13.4 6 19.4-4 2.6-8.4 4.2-13 4.6-3.2.2-6.4-.6-8.8-2.4z" />
        <path d="M109 58c-7 2.6-13.2 7-18 12.8-3 3.6-5.2 7.8-6.6 12.2 5.4-3.4 11.2-6 17.4-7.6 5.4-1.4 11-2 16.6-1.8l-4.6-8.2-4.8-7.4z" opacity="0.85" />
      </g>
      <path d="M143 52l8-2.6" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M143 52l3.4-2.6" stroke={color} strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="139" cy="51" r="1.7" fill="#052a1e" opacity="0.4" />
    </svg>
  );
}
