import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";
import { getPlace } from "@/lib/data/places";

export const metadata: Metadata = {
  title: "Mono Lake - Experiencia Ambientalia | FLA",
  description:
    "Mono Lake, en California, es el lago salado hermano de la Laguna Mar Chiquita. Allí el programa se implementa con socios locales y en 2024 recibió el primer intercambio juvenil entre los dos lagos.",
  alternates: {
    canonical: "/mono-lake",
  },
  openGraph: {
    title: "Mono Lake - Experiencia Ambientalia",
    description:
      "El lago salado hermano de Mar Chiquita en California y el primer intercambio juvenil entre lagos salados, en 2024.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/mono-lake",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia y Mono Lake",
      },
    ],
  },
};

const place = getPlace("/mono-lake")!;

export default function MonoLakePage() {
  return <PlacePage es={place.es} en={place.en} />;
}
