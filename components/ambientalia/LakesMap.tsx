"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { AMBIENTALIA_LAKES } from "@/lib/data/ambientalia-lakes";

interface LakesMapProps {
  locale: "es" | "en";
  activeLakeId: string;
  onSelectLake: (id: string) => void;
  labels: { viewAll: string; zoomIn: string; zoomOut: string };
}

const LAKE_FILL = "#006a57";
const LAKE_ACTIVE_RING = "#006a57";

// Dirección del nombre de cada lago para que los seis nombres queden siempre
// visibles sin pisarse entre sí en la vista inicial.
type LabelDirection = "left" | "right" | "top" | "bottom";
const LAKE_LABEL_DIRECTION: Record<string, LabelDirection> = {
  "laguna-mar-chiquita": "left",
  "laguna-de-los-pozuelos": "left",
  "laguna-melincue": "bottom",
  "mono-lake": "bottom",
  "great-salt-lake": "right",
  "lake-abert": "left",
};

export default function LakesMap({
  locale,
  activeLakeId,
  onSelectLake,
  labels,
}: LakesMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const ringRef = useRef<L.CircleMarker | null>(null);
  const fitAllRef = useRef<(() => void) | null>(null);
  const onSelectRef = useRef(onSelectLake);

  useEffect(() => {
    onSelectRef.current = onSelectLake;
  }, [onSelectLake]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isTouchMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    const map = L.map(container, {
      center: [3, -90],
      zoom: 3,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: false,
      dragging: !isTouchMobile,
      touchZoom: true,
      doubleClickZoom: true,
      boxZoom: false,
      keyboard: true,
      minZoom: 2,
      maxZoom: 12,
      zoomSnap: 0.5,
    });
    mapRef.current = map;

    map
      .getContainer()
      .setAttribute(
        "aria-label",
        locale === "en"
          ? "Map of the six saline lakes"
          : "Mapa de los seis lagos salados",
      );

    // Tiles claros de Esri (sin API key) con atribución visible.
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 16,
        attribution:
          "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community",
      },
    ).addTo(map);
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 16 },
    ).addTo(map);

    const markers = markersRef.current;
    markers.clear();

    // Anillo fino para señalar el lago elegido, sin cambiar el punto verde de 18 px.
    const ring = L.circleMarker([-30.7, -62.6], {
      radius: 13,
      weight: 2,
      color: LAKE_ACTIVE_RING,
      fill: false,
      interactive: false,
      className: "amb-lake-ring",
    }).addTo(map);
    ringRef.current = ring;

    for (const lake of AMBIENTALIA_LAKES) {
      const marker = L.circleMarker([lake.lat, lake.lng], {
        radius: 9,
        weight: 1.5,
        color: "#ffffff",
        fillColor: LAKE_FILL,
        fillOpacity: 1,
        className: "amb-lake-dot",
      });

      const direction: LabelDirection =
        LAKE_LABEL_DIRECTION[lake.id] ?? (lake.lng > -63 ? "left" : "right");
      const offset =
        direction === "left"
          ? L.point(-10, 0)
          : direction === "right"
            ? L.point(10, 0)
            : direction === "bottom"
              ? L.point(0, 10)
              : L.point(0, -10);
      marker.bindTooltip(lake.name, {
        permanent: true,
        direction,
        offset,
        className: "amb-lake-label",
        interactive: false,
      });

      marker.addTo(map);
      markers.set(lake.id, marker);

      const element = marker.getElement();
      if (element) {
        element.setAttribute("tabindex", "0");
        element.setAttribute("role", "button");
        element.setAttribute("aria-label", lake.name);

        element.addEventListener("keydown", (event) => {
          const key = (event as KeyboardEvent).key;
          if (key === "Enter" || key === " ") {
            event.preventDefault();
            onSelectRef.current(lake.id);
          }
        });
      }

      marker.on("click", () => {
        onSelectRef.current(lake.id);
      });
    }

    const bounds = L.latLngBounds(
      AMBIENTALIA_LAKES.map((lake) => [lake.lat, lake.lng] as [number, number]),
    );

    const fitAll = () => {
      map.fitBounds(bounds, { padding: [34, 34], maxZoom: 5 });
    };
    fitAllRef.current = fitAll;
    fitAll();

    map.on("click", () => {
      map.scrollWheelZoom.enable();
    });
    const disableWheelZoom = () => {
      map.scrollWheelZoom.disable();
    };
    container.addEventListener("mouseleave", disableWheelZoom);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      resizeObserver?.disconnect();
      container.removeEventListener("mouseleave", disableWheelZoom);
      markers.clear();
      ringRef.current = null;
      mapRef.current = null;
      fitAllRef.current = null;
      map.remove();
    };
  }, [locale]);

  useEffect(() => {
    const selected = AMBIENTALIA_LAKES.find((lake) => lake.id === activeLakeId);
    if (selected && ringRef.current) {
      ringRef.current.setLatLng([selected.lat, selected.lng]);
      ringRef.current.bringToFront();
    }

    markersRef.current.forEach((marker, id) => {
      const element = marker.getElement();
      if (element) {
        element.setAttribute("aria-pressed", id === activeLakeId ? "true" : "false");
      }
    });
  }, [activeLakeId]);

  return (
    <div className="amb-map-wrap">
      <div ref={containerRef} className="amb-map" />
      <div className="amb-map-controls amb-map-controls--right">
        <button
          type="button"
          className="amb-map-zoom"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label={labels.zoomIn}
        >
          +
        </button>
        <button
          type="button"
          className="amb-map-zoom"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label={labels.zoomOut}
        >
          −
        </button>
        <button
          type="button"
          className="amb-map-all"
          onClick={() => fitAllRef.current?.()}
        >
          {labels.viewAll}
        </button>
      </div>
    </div>
  );
}
