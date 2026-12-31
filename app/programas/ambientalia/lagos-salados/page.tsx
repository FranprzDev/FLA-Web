import type { Metadata } from "next";
import SalineLakesPage from "@/components/ambientalia/SalineLakesPage";
import { AMBIENTALIA_PATHS, SALINE_LAKES_COPY } from "@/lib/data/ambientalia-content";

const copy = SALINE_LAKES_COPY.es;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: {
    canonical: AMBIENTALIA_PATHS.es.salineLakes,
    languages: {
      es: AMBIENTALIA_PATHS.es.salineLakes,
      en: AMBIENTALIA_PATHS.en.salineLakes,
    },
  },
  openGraph: {
    title: copy.meta.title,
    description: copy.meta.description,
    url: AMBIENTALIA_PATHS.es.salineLakes,
    locale: "es_AR",
    type: "website",
    siteName: "Fundación Líderes de Ansenuza",
  },
};

export default function AmbientaliaLagosSaladosPage() {
  return <SalineLakesPage locale="es" />;
}
