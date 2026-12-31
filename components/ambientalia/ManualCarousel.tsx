"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronIcon } from "./shared";

interface ManualCarouselProps {
  children: ReactNode;
  previousLabel: string;
  nextLabel: string;
  header: ReactNode;
  dark?: boolean;
  resetKey?: string | number;
  regionLabel: string;
}

/**
 * Carrusel manual: nunca avanza solo.
 * - Flechas redondas de 50 px arriba a la derecha, con aria-label.
 * - Cada clic avanza 2 tarjetas en computadora y 1 en celular.
 * - Desplazamiento táctil nativo y peek de la tarjeta siguiente.
 */
export default function ManualCarousel({
  children,
  previousLabel,
  nextLabel,
  header,
  dark = false,
  resetKey,
  regionLabel,
}: ManualCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frame = useRef<number | null>(null);
  const trackId = useId();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;

    const onScroll = () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(updateArrows);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [updateArrows]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    updateArrows();
  }, [resetKey, updateArrows]);

  const scrollByCards = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const perClick = window.matchMedia("(min-width: 768px)").matches ? 2 : 1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    el.scrollBy({
      left: direction * step * perClick,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className={`amb-carousel${dark ? " amb-carousel--dark" : ""}`}>
      <div className="amb-carousel-head">
        <div className="min-w-0">{header}</div>
        <div className="amb-carousel-arrows">
          <button
            type="button"
            className="amb-carousel-btn"
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            aria-label={previousLabel}
            aria-controls={trackId}
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            className="amb-carousel-btn"
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            aria-label={nextLabel}
            aria-controls={trackId}
          >
            <ChevronIcon direction="right" />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        id={trackId}
        className="amb-carousel-track"
        role="region"
        aria-roledescription="carousel"
        aria-label={regionLabel}
      >
        {children}
      </div>
    </div>
  );
}
