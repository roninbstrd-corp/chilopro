export interface Gimnasio {
  id: number | string;
  nombre: string;
  ubicacion: string;
  ciudad: string;
  estado: string;
  lat: number;
  lng: number;
  rating: number;
  precio: string;
  chiloScore: number;
  servicios: string[];
  fechaAlta: string;
  miembrosActivos: number;
  visitasMes: number;
  /** chilopro = curado · osm = OpenStreetMap · google = Google Places */
  fuente?: "chilopro" | "osm" | "google";
  mapsUrl?: string;
}

export type ModoOrdenGimnasios = "cercanos" | "nuevos" | "populares" | "transitados";

export type GimnasioConDistancia = Gimnasio & { distanciaKm?: number };
