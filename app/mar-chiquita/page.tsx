import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";
import { getPlace } from "@/lib/data/places";

export const metadata: Metadata = {
  title: "Laguna de Mar Chiquita - Experiencia Ambientalia | FLA",
  description:
    "El sitio donde nació Experiencia Ambientalia: 21 localidades de la región de Ansenuza, 8 meses de programa y más de 700 estudiantes y docentes capacitados desde 2021.",
  alternates: {
    canonical: "/mar-chiquita",
  },
  openGraph: {
    title: "Laguna de Mar Chiquita - Experiencia Ambientalia",
    description:
      "El sitio donde nació el programa, en la región de Ansenuza: 21 localidades, 8 meses y 62 proyectos comunitarios.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/mar-chiquita",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia en la Laguna Mar Chiquita",
      },
    ],
  },
};

const place = getPlace("/mar-chiquita")!;

export default function MarChiquitaPage() {
  return <PlacePage es={place.es} en={place.en} />;
}
