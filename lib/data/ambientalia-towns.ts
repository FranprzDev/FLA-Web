// 22 localidades del programa en la región de Ansenuza.
// Coordenadas obtenidas de la API oficial Georef (datos.gob.ar):
// https://apis.datos.gob.ar/georef/api/localidades?nombre=<LOCALIDAD>&provincia=<PROVINCIA>
//
// Notas de coincidencia con Georef (2026-12-31):
// - "Miramar de Ansenuza": la localidad censal figura como "Miramar" y su municipio
//   como "Miramar de Ansenuza" (mismo centroide).
// - "Villa Rosario del Saladillo": la localidad censal figura como "Rosario del Saladillo"
//   (departamento Tulumba).
// - "La Puerta": Georef devuelve dos localidades con ese nombre; se usa la del
//   departamento Río Primero, en la región de Ansenuza (la otra está en Colón).
// - "San Guillermo" es la única localidad de Santa Fe; el resto son de Córdoba.

export type AmbientaliaTownProvince = "Córdoba" | "Santa Fe";

export interface AmbientaliaTown {
  name: string;
  province: AmbientaliaTownProvince;
  lat: number;
  lng: number;
}

export const AMBIENTALIA_TOWNS: AmbientaliaTown[] = [
  { name: "Altos de Chipión", province: "Córdoba", lat: -30.957181, lng: -62.338369 },
  { name: "Balnearia", province: "Córdoba", lat: -31.012851, lng: -62.665374 },
  { name: "Brinkmann", province: "Córdoba", lat: -30.86648, lng: -62.043107 },
  { name: "Colonia San Pedro", province: "Córdoba", lat: -30.783091, lng: -61.917929 },
  { name: "Colonia Vignaud", province: "Córdoba", lat: -30.841419, lng: -61.956614 },
  { name: "La Para", province: "Córdoba", lat: -30.894131, lng: -63.001396 },
  { name: "La Paquita", province: "Córdoba", lat: -30.90929, lng: -62.216112 },
  { name: "La Posta", province: "Córdoba", lat: -30.565575, lng: -63.516964 },
  { name: "La Puerta", province: "Córdoba", lat: -30.893343, lng: -63.254825 },
  { name: "La Rinconada", province: "Córdoba", lat: -30.184004, lng: -62.945669 },
  { name: "Las Arrias", province: "Córdoba", lat: -30.381746, lng: -63.5969 },
  { name: "Marull", province: "Córdoba", lat: -30.993865, lng: -62.825338 },
  { name: "Miramar de Ansenuza", province: "Córdoba", lat: -30.915153, lng: -62.67501 },
  { name: "Morteros", province: "Córdoba", lat: -30.710668, lng: -62.007236 },
  { name: "Obispo Trejo", province: "Córdoba", lat: -30.781292, lng: -63.410366 },
  { name: "Porteña", province: "Córdoba", lat: -31.014049, lng: -62.062045 },
  { name: "San Guillermo", province: "Santa Fe", lat: -30.358454, lng: -61.917319 },
  { name: "Sebastián Elcano", province: "Córdoba", lat: -30.160406, lng: -63.59249 },
  { name: "Seeber", province: "Córdoba", lat: -30.925725, lng: -61.974159 },
  { name: "Toro Pujio", province: "Córdoba", lat: -31.108905, lng: -62.987028 },
  { name: "Villa Fontana", province: "Córdoba", lat: -30.893708, lng: -63.117153 },
  { name: "Villa Rosario del Saladillo", province: "Córdoba", lat: -30.431428, lng: -63.473941 },
];
