import type { Metadata } from "next";
import AnsenuzaPage from "@/components/ambientalia/AnsenuzaPage";
import { AMBIENTALIA_PATHS, ANSENUZA_COPY } from "@/lib/data/ambientalia-content";

const copy = ANSENUZA_COPY.es;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: {
    canonical: AMBIENTALIA_PATHS.es.ansenuza,
    languages: {
      es: AMBIENTALIA_PATHS.es.ansenuza,
      en: AMBIENTALIA_PATHS.en.ansenuza,
    },
  },
  openGraph: {
    title: copy.meta.title,
    description: copy.meta.description,
    url: AMBIENTALIA_PATHS.es.ansenuza,
    locale: "es_AR",
    type: "website",
    siteName: "Fundación Líderes de Ansenuza",
  },
};

export default function AmbientaliaAnsenuzaPage() {
  return <AnsenuzaPage locale="es" />;
}
