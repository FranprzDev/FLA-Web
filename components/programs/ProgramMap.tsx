import Link from "next/link";
import {
  AMBIENTALIA_SITES,
  AMERICAS_MAP_PATH,
  AMERICAS_MAP_VIEWBOX,
} from "@/lib/data/americas-map";
import type { ProgramColors } from "./types";

interface ProgramMapProps {
  colors: ProgramColors;
}

const labelPosition: Record<"left" | "right", string> = {
  right: "left-[calc(50%+13px)] top-1/2 -translate-y-1/2",
  left: "right-[calc(50%+13px)] top-1/2 -translate-y-1/2",
};

export default function ProgramMap({ colors }: ProgramMapProps) {
  return (
    <section id="mapa-ambientalia" className="py-12 md:py-16" style={{ backgroundColor: `${colors.primary}0d` }}>
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,540px)] md:content-center md:gap-12">
          <div className="order-1 md:col-start-1 md:row-start-1">
            <h2 className="mb-3 text-3xl md:text-4xl font-fla" style={{ color: colors.secondary }}>
              Un mismo proyecto, tres orillas
            </h2>
            <p className="max-w-xl text-base text-gray-600 md:text-lg">
              Ambientalia se lleva adelante en sitios importantes para las aves playeras, sobre
              todo en lagos salados. Elegí un punto del mapa para ver cómo se vive el programa en
              cada lugar.
            </p>
          </div>

          <div className="order-2 w-full max-w-[420px] justify-self-center sm:max-w-[500px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none">
            <div
              className="relative w-full"
              style={{
                aspectRatio: `${AMERICAS_MAP_VIEWBOX.width} / ${AMERICAS_MAP_VIEWBOX.height}`,
              }}
            >
              <svg
                viewBox={`0 0 ${AMERICAS_MAP_VIEWBOX.width} ${AMERICAS_MAP_VIEWBOX.height}`}
                className="h-full w-full"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d={AMERICAS_MAP_PATH}
                  fill={`${colors.secondary}4d`}
                  stroke={colors.primary}
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {AMBIENTALIA_SITES.map((site) => (
                <Link
                  key={site.href}
                  href={site.href}
                  aria-label={`${site.fullName}, ${site.country}: ver la página del sitio`}
                  className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ left: `${site.left}%`, top: `${site.top}%`, outlineColor: colors.primary }}
                >
                  <span
                    className="absolute h-6 w-6 rounded-full opacity-25 transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125 md:h-8 md:w-8"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <span
                    className="relative h-4 w-4 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <span
                    className={`absolute whitespace-nowrap rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-fla shadow md:text-xs ${labelPosition[site.labelSide]}`}
                    style={{ color: colors.primary }}
                  >
                    {site.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <ul className="order-3 space-y-2 md:col-start-1 md:row-start-2">
            {AMBIENTALIA_SITES.map((site) => (
              <li key={site.href}>
                <Link
                  href={site.href}
                  className="flex items-center gap-3 rounded-2xl border bg-white px-4 py-3 transition-colors hover:bg-white/70"
                  style={{ borderColor: `${colors.primary}26` }}
                >
                  <span
                    className="h-2.5 w-2.5 flex-none rounded-full"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <span className="font-fla text-base" style={{ color: colors.primary }}>
                    {site.fullName}
                  </span>
                  <span className="ml-auto text-xs text-gray-500">{site.country}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
