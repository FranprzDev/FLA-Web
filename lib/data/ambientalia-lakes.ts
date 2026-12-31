// Los seis lagos salados de la red de Experiencia Ambientalia.
// Coordenadas exactas de la spec de Manuel Parada (2026-12-30).

export interface AmbientaliaLake {
  id: string;
  name: string;
  placeEs: string;
  placeEn: string;
  coordinatorEs: string;
  coordinatorEn: string;
  lat: number;
  lng: number;
  descriptionEs: string;
  descriptionEn: string;
  photoUrl?: string;
  photoAltEs?: string;
  photoAltEn?: string;
  publish: boolean;
}

export const AMBIENTALIA_LAKES: AmbientaliaLake[] = [
  {
    id: "laguna-mar-chiquita",
    name: "Laguna Mar Chiquita",
    placeEs: "Córdoba, Argentina",
    placeEn: "Córdoba, Argentina",
    coordinatorEs: "Fundación Líderes de Ansenuza",
    coordinatorEn: "Fundación Líderes de Ansenuza",
    lat: -30.7,
    lng: -62.6,
    descriptionEs:
      "Es el lugar donde nació el programa, en 2021. En 2026 se postularon 189 estudiantes y 43 docentes de toda la región.",
    descriptionEn:
      "This is where the program began, in 2021. In 2026, 189 students and 43 teachers from across the region applied.",
    publish: true,
  },
  {
    id: "laguna-de-los-pozuelos",
    name: "Laguna de los Pozuelos",
    placeEs: "Jujuy, Argentina",
    placeEn: "Jujuy, Argentina",
    coordinatorEs: "Administración de Parques Nacionales",
    coordinatorEn: "Administración de Parques Nacionales",
    lat: -22.35,
    lng: -66.0,
    descriptionEs:
      "Está en la Puna, a unos 3.700 metros de altura. Los guardaparques trabajan con 25 estudiantes de la escuela secundaria de Rinconada. En 2026, tres viajaron por primera vez al intercambio.",
    descriptionEn:
      "It lies in the Puna highlands, about 3,700 meters above sea level. Park rangers work with 25 students from the high school in Rinconada. In 2026, three of them traveled to the exchange for the first time.",
    publish: true,
  },
  {
    id: "laguna-melincue",
    name: "Laguna Melincué",
    placeEs: "Santa Fe, Argentina",
    placeEn: "Santa Fe, Argentina",
    coordinatorEs: "Amigos del Humedal",
    coordinatorEn: "Amigos del Humedal",
    lat: -33.7,
    lng: -61.5,
    descriptionEs:
      "Se sumó en 2026, con 25 estudiantes inscriptos. Dos equipos investigaron su laguna y presentaron los resultados en la Feria de Proyectos de Ansenuza.",
    descriptionEn:
      "It joined in 2026, with 25 students enrolled. Two teams studied their lake and presented the results at the Ansenuza Project Fair.",
    publish: true,
  },
  {
    id: "mono-lake",
    name: "Mono Lake",
    placeEs: "California, Estados Unidos",
    placeEn: "California, United States",
    coordinatorEs: "Mono Lake Committee",
    coordinatorEn: "Mono Lake Committee",
    lat: 38.0,
    lng: -119.0,
    descriptionEs:
      "Fue el primer lago de Estados Unidos en sumarse, en 2023. Participan 20 estudiantes de Lee Vining, Mammoth y Bishop. En septiembre de 2026 empezó su cuarta edición.",
    descriptionEn:
      "It was the first lake in the United States to join, in 2023. Twenty students from Lee Vining, Mammoth and Bishop take part. Its fourth edition began in September 2026.",
    publish: true,
  },
  {
    id: "great-salt-lake",
    name: "Great Salt Lake",
    placeEs: "Utah, Estados Unidos",
    placeEn: "Utah, United States",
    coordinatorEs: "West High School y Grow the Flow",
    coordinatorEn: "West High School and Grow the Flow",
    lat: 41.1,
    lng: -112.5,
    descriptionEs:
      "Los estudiantes de West High School organizan su propio club en Salt Lake City. En 2026 participaron 25 y se sumó East High School.",
    descriptionEn:
      "Students at West High School run their own club in Salt Lake City. In 2026, 25 students took part and East High School joined.",
    publish: true,
  },
  {
    id: "lake-abert",
    name: "Lake Abert",
    placeEs: "Oregon, Estados Unidos",
    placeEn: "Oregon, United States",
    coordinatorEs: "Lakeview High School",
    coordinatorEn: "Lakeview High School",
    lat: 42.6,
    lng: -120.2,
    descriptionEs:
      "Empezó sus propias actividades en septiembre de 2026. La primera fue una limpieza de costas con 90 personas.",
    descriptionEn:
      "It began its own activities in September 2026. The first was a shoreline cleanup with 90 people.",
    publish: true,
  },
];
