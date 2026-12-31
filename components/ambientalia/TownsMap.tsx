"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { AMBIENTALIA_TOWNS } from "@/lib/data/ambientalia-towns";

interface TownsMapProps {
  locale: "es" | "en";
  activeTown: string | null;
  onHoverTown: (name: string | null) => void;
  onPinTown: (name: string) => void;
  labels: { viewAll: string; zoomIn: string; zoomOut: string };
}

const TOWN_FILL = "#006a57";
const TOWN_ACTIVE = "#ffcc26";

export default function TownsMap({
  locale,
  activeTown,
  onHoverTown,
  onPinTown,
  labels,
}: TownsMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const fitAllRef = useRef<(() => void) | null>(null);
  const handlersRef = useRef({ onHoverTown, onPinTown });

  useEffect(() => {
    handlersRef.current = { onHoverTown, onPinTown };
  }, [onHoverTown, onPinTown]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isTouchMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    const map = L.map(container, {
      center: [-30.7, -62.6],
      zoom: 7,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: false,
      dragging: !isTouchMobile,
      touchZoom: true,
      doubleClickZoom: true,
      boxZoom: false,
      keyboard: true,
      zoomSnap: 0.5,
      minZoom: 4,
      maxZoom: 15,
    });
    mapRef.current = map;

    map
      .getContainer()
      .setAttribute(
        "aria-label",
        locale === "en"
          ? "Map of the 22 towns around Laguna Mar Chiquita"
          : "Mapa de las 22 localidades alrededor de la laguna Mar Chiquita",
      );

    // Tiles claros de Esri (sin API key) con atribución visible.
    // Solo el mapa base: la capa de referencia agrega nombres de ciudades y
    // recuadros blancos que ensucian los puntos del programa.
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 16,
        attribution:
          "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community",
      },
    ).addTo(map);

    const markers = markersRef.current;
    markers.clear();

    for (const town of AMBIENTALIA_TOWNS) {
      const marker = L.circleMarker([town.lat, town.lng], {
        radius: 7,
        weight: 2.5,
        color: "#ffffff",
        fillColor: TOWN_FILL,
        fillOpacity: 1,
        className: "amb-town-dot",
      });

      marker.bindTooltip(town.name, {
        direction: "auto",
        opacity: 1,
        className: "amb-map-tooltip",
        interactive: false,
      });

      marker.addTo(map);
      markers.set(town.name, marker);

      const element = marker.getElement();
      if (element) {
        element.setAttribute("tabindex", "0");
        element.setAttribute("role", "button");
        element.setAttribute("aria-label", town.name);

        element.addEventListener("mouseenter", () => {
          handlersRef.current.onHoverTown(town.name);
        });
        element.addEventListener("mouseleave", () => {
          handlersRef.current.onHoverTown(null);
        });
        element.addEventListener("focus", () => {
          handlersRef.current.onHoverTown(town.name);
        });
        element.addEventListener("blur", () => {
          handlersRef.current.onHoverTown(null);
        });
        element.addEventListener("keydown", (event) => {
          const key = (event as KeyboardEvent).key;
          if (key === "Enter" || key === " ") {
            event.preventDefault();
            handlersRef.current.onPinTown(town.name);
          }
        });
      }

      marker.on("click", () => {
        handlersRef.current.onPinTown(town.name);
      });
    }

    const bounds = L.latLngBounds(
      AMBIENTALIA_TOWNS.map((town) => [town.lat, town.lng] as [number, number]),
    );

    const fitAll = () => {
      // Los controles van en fila arriba a la izquierda: se deja aire arriba
      // para que ningún punto quede debajo de los botones.
      const isMobile =
        typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
      map.fitBounds(
        bounds,
        isMobile
          ? { paddingTopLeft: [28, 68], paddingBottomRight: [28, 28], maxZoom: 9 }
          : { paddingTopLeft: [28, 68], paddingBottomRight: [28, 14], maxZoom: 9 },
      );
    };
    fitAllRef.current = fitAll;
    fitAll();

    // Scroll wheel zoom only after clicking the map; disabled again on mouse leave.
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
      mapRef.current = null;
      fitAllRef.current = null;
      map.remove();
    };
  }, [locale]);

  useEffect(() => {
    markersRef.current.forEach((marker, name) => {
      const isActive = name === activeTown;
      marker.setStyle({
        fillColor: isActive ? TOWN_ACTIVE : TOWN_FILL,
        color: isActive ? TOWN_FILL : "#ffffff",
        weight: isActive ? 2.8 : 2.5,
      });
      const element = marker.getElement();
      if (element) {
        element.classList.toggle("is-active", isActive);
      }
      if (isActive) {
        marker.openTooltip();
      } else {
        marker.closeTooltip();
      }
    });
  }, [activeTown]);

  return (
    <div className="amb-map-wrap">
      <div ref={containerRef} className="amb-map" />
      <div className="amb-map-controls amb-map-controls--left">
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
