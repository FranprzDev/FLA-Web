"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { AmbientaliaLocale } from "@/lib/data/ambientalia-content";

/**
 * Sincroniza el idioma de i18next (menú, pie de página, resto del sitio) con
 * el idioma de la ruta de Experiencia Ambientalia.
 */
export function useRouteLocale(locale: AmbientaliaLocale) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const current = (i18n.language || "es").split("-")[0];
    if (current !== locale) {
      i18n.changeLanguage(locale);
    }
    document.documentElement.lang = locale === "en" ? "en" : "es";
    document.documentElement.dataset.theme = "ambientalia";

    return () => {
      const path = window.location.pathname;
      const stillAmbientalia =
        path.startsWith("/programas/ambientalia") || path.startsWith("/en/programs/ambientalia");
      if (!stillAmbientalia) {
        delete document.documentElement.dataset.theme;
      }
    };
  }, [i18n, locale]);
}
