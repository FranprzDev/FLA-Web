"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { AMBIENTALIA_TOWNS } from "@/lib/data/ambientalia-towns";

const TownsMap = dynamic(() => import("./TownsMap"), {
  ssr: false,
  loading: () => <div className="amb-map-loading" aria-hidden="true" />,
});

interface TownsExplorerProps {
  locale: "es" | "en";
  labels: { viewAll: string; zoomIn: string; zoomOut: string };
}

export default function TownsExplorer({ locale, labels }: TownsExplorerProps) {
  const [hoveredTown, setHoveredTown] = useState<string | null>(null);
  const [pinnedTown, setPinnedTown] = useState<string | null>(null);

  const activeTown = hoveredTown ?? pinnedTown;

  const columns = useMemo(() => {
    const half = Math.ceil(AMBIENTALIA_TOWNS.length / 2);
    return [AMBIENTALIA_TOWNS.slice(0, half), AMBIENTALIA_TOWNS.slice(half)];
  }, []);

  const togglePinned = (name: string) => {
    setPinnedTown((current) => (current === name ? null : name));
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.85fr)] lg:gap-10">
      <TownsMap
        locale={locale}
        activeTown={activeTown}
        onHoverTown={setHoveredTown}
        onPinTown={togglePinned}
        labels={labels}
      />

      <div className="grid grid-cols-2 gap-x-5">
        {columns.map((column, columnIndex) => (
          <ul key={columnIndex} className="m-0 list-none p-0">
            {column.map((town) => {
              const isActive = activeTown === town.name;
              return (
                <li key={town.name}>
                  <button
                    type="button"
                    className="amb-town-btn"
                    data-active={isActive ? "true" : "false"}
                    aria-pressed={pinnedTown === town.name}
                    onMouseEnter={() => setHoveredTown(town.name)}
                    onMouseLeave={() => setHoveredTown(null)}
                    onFocus={() => setHoveredTown(town.name)}
                    onBlur={() => setHoveredTown(null)}
                    onClick={() => togglePinned(town.name)}
                  >
                    {town.name}
                  </button>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
