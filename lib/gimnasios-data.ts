import type { Gimnasio, ModoOrdenGimnasios, GimnasioConDistancia } from "./gimnasios-types";

export type { Gimnasio, ModoOrdenGimnasios, GimnasioConDistancia };

export const GIMNASIOS: Gimnasio[] = [
  {
    id: 4,
    nombre: "ChiloPro Elite Gym",
    ubicacion: "Blvd. Kino, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.0529,
    lng: -110.9759,
    rating: 4.9,
    precio: "$650/mes",
    chiloScore: 99,
    servicios: ["Premium", "Personal trainer", "Pool"],
    fechaAlta: "2026-05-12",
    miembrosActivos: 1240,
    visitasMes: 8900,
    fuente: "chilopro",
  },
  {
    id: 9,
    nombre: "Urban Fit Studio",
    ubicacion: "Col. Pitic, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.088,
    lng: -110.958,
    rating: 4.5,
    precio: "$480/mes",
    chiloScore: 91,
    servicios: ["Funcional", "HIIT", "App ChiloPro"],
    fechaAlta: "2026-06-01",
    miembrosActivos: 420,
    visitasMes: 2100,
  },
  {
    id: 2,
    nombre: "FitZone Pro Centro",
    ubicacion: "Av. Rosales, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.0729,
    lng: -110.9459,
    rating: 4.9,
    precio: "$600/mes",
    chiloScore: 98,
    servicios: ["24/7", "Sauna", "Nutricionista"],
    fechaAlta: "2024-11-03",
    miembrosActivos: 2100,
    visitasMes: 12400,
  },
  {
    id: 1,
    nombre: "Iron Force Gym Hermosillo",
    ubicacion: "Blvd. Solidaridad, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.0829,
    lng: -110.9659,
    rating: 4.8,
    precio: "$500/mes",
    chiloScore: 95,
    servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
    fechaAlta: "2023-08-15",
    miembrosActivos: 1850,
    visitasMes: 9800,
  },
  {
    id: 3,
    nombre: "Power House Fitness",
    ubicacion: "Av. Reforma, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.0629,
    lng: -110.9559,
    rating: 4.7,
    precio: "$550/mes",
    chiloScore: 92,
    servicios: ["Crossfit", "Yoga", "Pilates"],
    fechaAlta: "2024-03-20",
    miembrosActivos: 980,
    visitasMes: 5600,
  },
  {
    id: 5,
    nombre: "Muscle Factory",
    ubicacion: "Col. Centenario, Hermosillo, Sonora",
    ciudad: "Hermosillo",
    estado: "Sonora",
    lat: 29.0829,
    lng: -110.9359,
    rating: 4.6,
    precio: "$450/mes",
    chiloScore: 88,
    servicios: ["Powerlifting", "Strongman"],
    fechaAlta: "2022-01-10",
    miembrosActivos: 760,
    visitasMes: 4200,
  },
  {
    id: 10,
    nombre: "Pulse Gym CDMX",
    ubicacion: "Condesa, Ciudad de México",
    ciudad: "Ciudad de México",
    estado: "CDMX",
    lat: 19.4126,
    lng: -99.1732,
    rating: 4.8,
    precio: "$720/mes",
    chiloScore: 96,
    servicios: ["Spinning", "Box", "Cafetería fit"],
    fechaAlta: "2026-04-18",
    miembrosActivos: 1560,
    visitasMes: 11200,
  },
  {
    id: 6,
    nombre: "Iron Force Gym",
    ubicacion: "Roma Norte, Ciudad de México",
    ciudad: "Ciudad de México",
    estado: "CDMX",
    lat: 19.4167,
    lng: -99.16,
    rating: 4.8,
    precio: "$680/mes",
    chiloScore: 95,
    servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
    fechaAlta: "2023-05-22",
    miembrosActivos: 1920,
    visitasMes: 10500,
  },
  {
    id: 7,
    nombre: "FitZone Pro",
    ubicacion: "Providencia, Guadalajara, Jalisco",
    ciudad: "Guadalajara",
    estado: "Jalisco",
    lat: 20.6897,
    lng: -103.3894,
    rating: 4.9,
    precio: "$580/mes",
    chiloScore: 98,
    servicios: ["24/7", "Sauna", "Nutricionista"],
    fechaAlta: "2024-07-08",
    miembrosActivos: 1680,
    visitasMes: 9100,
  },
  {
    id: 11,
    nombre: "Forge Athletics MTY",
    ubicacion: "San Pedro, Monterrey, Nuevo León",
    ciudad: "Monterrey",
    estado: "Nuevo León",
    lat: 25.6515,
    lng: -100.402,
    rating: 4.7,
    precio: "$620/mes",
    chiloScore: 94,
    servicios: ["Crossfit", "Olímpico", "Recovery"],
    fechaAlta: "2026-03-05",
    miembrosActivos: 890,
    visitasMes: 6800,
  },
  {
    id: 8,
    nombre: "Power House Fitness",
    ubicacion: "Valle Oriente, Monterrey, Nuevo León",
    ciudad: "Monterrey",
    estado: "Nuevo León",
    lat: 25.651,
    lng: -100.289,
    rating: 4.7,
    precio: "$550/mes",
    chiloScore: 92,
    servicios: ["Crossfit", "Yoga", "Pilates"],
    fechaAlta: "2023-11-30",
    miembrosActivos: 1120,
    visitasMes: 7400,
  },
];

export function getGimnasioById(id: number | string): Gimnasio | undefined {
  return GIMNASIOS.find((g) => String(g.id) === String(id));
}

export function distanciaKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function ordenarGimnasios(
  lista: Gimnasio[],
  modo: ModoOrdenGimnasios,
  userLat?: number,
  userLng?: number
): (Gimnasio & { distanciaKm?: number })[] {
  const conDist = lista.map((g) => ({
    ...g,
    distanciaKm:
      userLat != null && userLng != null
        ? Math.round(distanciaKm(userLat, userLng, g.lat, g.lng) * 10) / 10
        : undefined,
  }));

  switch (modo) {
    case "cercanos":
      return [...conDist].sort(
        (a, b) => (a.distanciaKm ?? Infinity) - (b.distanciaKm ?? Infinity)
      );
    case "nuevos":
      return [...conDist].sort(
        (a, b) => new Date(b.fechaAlta).getTime() - new Date(a.fechaAlta).getTime()
      );
    case "populares":
      return [...conDist].sort((a, b) => b.miembrosActivos - a.miembrosActivos);
    case "transitados":
      return [...conDist].sort((a, b) => b.visitasMes - a.visitasMes);
    default:
      return conDist;
  }
}

export function esGimnasioNuevo(fechaAlta: string): boolean {
  const diff = Date.now() - new Date(fechaAlta).getTime();
  return diff < 90 * 24 * 60 * 60 * 1000;
}

export function formatearDistancia(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}
