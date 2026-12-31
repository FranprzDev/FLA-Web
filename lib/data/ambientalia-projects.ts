// Proyectos de los estudiantes de Experiencia Ambientalia.
// Esquema pensado para la futura planilla (Google Sheets):
//   name, type, year, location?, descriptionEs, descriptionEn,
//   photoUrl?, photoAltEs?, photoAltEn?, publish
// Solo se muestran los proyectos con publish === true.
// Ordenados del más nuevo al más viejo.

export type AmbientaliaProjectType =
  | "conservacion"
  | "investigacion"
  | "emprendimiento";

export interface AmbientaliaProject {
  name: string;
  type: AmbientaliaProjectType;
  year: number;
  location?: string;
  descriptionEs: string;
  descriptionEn: string;
  photoUrl?: string;
  photoAltEs?: string;
  photoAltEn?: string;
  publish: boolean;
}

// Los proyectos 1 a 4 tienen foto en el documento original de Manuel; como esas
// fotos todavía no están en el repo, se marca la foto pendiente y la tarjeta
// muestra una ilustración de marca hasta que se cargue el `photoUrl` real.
export const PHOTO_PENDING = "/images/ambientalia/foto-pendiente.svg";

export const AMBIENTALIA_PROJECTS: AmbientaliaProject[] = [
  {
    name: "Huellas del Ñandú",
    type: "conservacion",
    year: 2026,
    location: "Las Arrias",
    descriptionEs:
      "Talleres, carteles y un bingo comunitario para frenar la caza del ñandú.",
    descriptionEn:
      "Workshops, signs and a community bingo to stop the hunting of rheas.",
    photoUrl: PHOTO_PENDING,
    photoAltEs: "Huellas del Ñandú (foto pendiente)",
    photoAltEn: "Huellas del Ñandú (photo pending)",
    publish: true,
  },
  {
    name: "El último eslabón",
    type: "investigacion",
    year: 2026,
    location: "Laguna Mar Chiquita",
    descriptionEs: "Un estudio sobre la diversidad de hongos de la laguna.",
    descriptionEn: "A study of the diversity of fungi at the lake.",
    photoUrl: PHOTO_PENDING,
    photoAltEs: "El último eslabón (foto pendiente)",
    photoAltEn: "El último eslabón (photo pending)",
    publish: true,
  },
  {
    name: "Sabores de Ansenuza",
    type: "emprendimiento",
    year: 2026,
    descriptionEs:
      "Bombones artesanales de algarroba y arrope, con frutos de la región.",
    descriptionEn:
      "Handmade chocolates with carob and arrope syrup, using fruits from the region.",
    photoUrl: PHOTO_PENDING,
    photoAltEs: "Sabores de Ansenuza (foto pendiente)",
    photoAltEn: "Sabores de Ansenuza (photo pending)",
    publish: true,
  },
  {
    name: "ICARA",
    type: "investigacion",
    year: 2026,
    location: "Ríos Suquía y Xanaes",
    descriptionEs:
      "Un monitoreo de la calidad del agua de dos ríos cerca de su llegada a la laguna.",
    descriptionEn:
      "Water quality monitoring of two rivers near the point where they reach the lake.",
    photoUrl: PHOTO_PENDING,
    photoAltEs: "ICARA (foto pendiente)",
    photoAltEn: "ICARA (photo pending)",
    publish: true,
  },
  {
    name: "PLASTEC",
    type: "emprendimiento",
    year: 2025,
    location: "Brinkmann",
    descriptionEs:
      "Botellas de plástico descartadas, convertidas en filamento para impresión 3D.",
    descriptionEn:
      "Discarded plastic bottles, turned into filament for 3D printing.",
    publish: true,
  },
  {
    name: "ATLASS",
    type: "investigacion",
    year: 2025,
    descriptionEs:
      "La relación entre las tormentas de sal de la laguna y las consultas médicas en localidades cercanas.",
    descriptionEn:
      "The link between the lake’s salt storms and medical visits in nearby towns.",
    publish: true,
  },
  {
    name: "Arboretum",
    type: "conservacion",
    year: 2024,
    location: "Colonia Vignaud",
    descriptionEs:
      "La creación de una reserva natural urbana, con plantación de especies nativas.",
    descriptionEn:
      "The creation of an urban nature reserve, planted with native species.",
    publish: true,
  },
  {
    name: "Infuansenuza",
    type: "emprendimiento",
    year: 2024,
    location: "La Para",
    descriptionEs:
      "Infusiones de plantas nativas, en envases hechos con materiales reciclados.",
    descriptionEn:
      "Herbal teas made from native plants, in packaging made with recycled materials.",
    publish: true,
  },
  {
    name: "Mesoplásticos desembocando en Ansenuza",
    type: "investigacion",
    year: 2022,
    location: "Río Xanaes",
    descriptionEs:
      "Un estudio de los residuos sólidos que llegan a la laguna por el río.",
    descriptionEn:
      "A study of the solid waste that the river carries to the lake.",
    publish: true,
  },
  {
    name: "Nuestras Manos, Sus Alas",
    type: "conservacion",
    year: 2021,
    location: "Las Arrias",
    descriptionEs:
      "Charlas y juegos con los más chicos para cuidar a las aves silvestres.",
    descriptionEn:
      "Talks and games with young children about caring for wild birds.",
    publish: true,
  },
];
