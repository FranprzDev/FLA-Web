"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { AMBIENTALIA_LAKES } from "@/lib/data/ambientalia-lakes";
import type { AmbientaliaLocale, SalineLakesCopy } from "@/lib/data/ambientalia-content";
import { AmbientaliaMedia } from "./shared";
import { lakeArtVariant } from "./AmbientaliaArt";

const LakesMap = dynamic(() => import("./LakesMap"), {
  ssr: false,
  loading: () => <div className="amb-map-loading" aria-hidden="true" />,
});

interface LakesExplorerProps {
  locale: AmbientaliaLocale;
  copy: SalineLakesCopy["lakes"];
}

export default function LakesExplorer({ locale, copy }: LakesExplorerProps) {
  const [activeLakeId, setActiveLakeId] = useState(AMBIENTALIA_LAKES[0]?.id ?? "");

  const lake = useMemo(
    () => AMBIENTALIA_LAKES.find((item) => item.id === activeLakeId) ?? AMBIENTALIA_LAKES[0],
    [activeLakeId],
  );

  if (!lake) return null;

  const place = locale === "en" ? lake.placeEn : lake.placeEs;
  const description = locale === "en" ? lake.descriptionEn : lake.descriptionEs;
  const coordinator = locale === "en" ? lake.coordinatorEn : lake.coordinatorEs;
  const photoAlt =
    (locale === "en" ? lake.photoAltEn : lake.photoAltEs) ??
    `${copy.photoPending}: ${lake.name}`;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:gap-10">
      <LakesMap
        locale={locale}
        activeLakeId={activeLakeId}
        onSelectLake={setActiveLakeId}
        labels={{ viewAll: copy.viewAll, zoomIn: copy.zoomIn, zoomOut: copy.zoomOut }}
      />

      <article className="amb-lake-card" aria-live="polite">
        <div className="amb-lake-photo">
          <AmbientaliaMedia
            src={lake.photoUrl}
            alt={photoAlt}
            art={lakeArtVariant(lake.id)}
          />
        </div>
        <div className="p-5 md:p-6">
          <h3 className="amb-title amb-lake-name">{lake.name}</h3>
          <div className="mt-2">
            <p className="amb-display text-[18px] leading-tight">{place}</p>
          </div>
          <div className="mt-4">
            <p className="amb-prose">{description}</p>
          </div>
          <div className="amb-lake-coord">
            <p className="amb-lake-coord-label">{copy.coordinatesBy}</p>
            <p className="amb-lake-coord-org">{coordinator}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
