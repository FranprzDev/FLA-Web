import type { Metadata } from "next";
import PlacePage from "@/components/programs/PlacePage";
import { getPlace } from "@/lib/data/places";

export const metadata: Metadata = {
  title: "Tucumán - Experiencia Ambientalia | FLA",
  description:
    "Experiencia Ambientalia en Tucumán: un sitio nuevo en 2026 para estudiantes de San Miguel de Tucumán, con el río Salí y la cuenca Salí-Dulce como ecosistema de trabajo.",
  alternates: {
    canonical: "/tucuman",
  },
  openGraph: {
    title: "Tucumán - Experiencia Ambientalia",
    description:
      "El programa llega a San Miguel de Tucumán: cuatro encuentros para aprender sobre el río Salí y la cuenca Salí-Dulce.",
    type: "article",
    locale: "es_AR",
    url: "https://www.lideresdeansenuza.org/tucuman",
    siteName: "Fundación Líderes de Ansenuza",
    images: [
      {
        url: "/images/programs/exp_ambientalia.webp",
        width: 1200,
        height: 630,
        alt: "Experiencia Ambientalia en Tucumán",
      },
    ],
  },
};

const place = getPlace("/tucuman")!;

export default function TucumanPage() {
  return <PlacePage es={place.es} en={place.en} />;
}
