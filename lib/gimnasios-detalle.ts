import type { Gimnasio } from "./gimnasios-types";

export interface GimnasioDetalle extends Gimnasio {
  descripcion: string;
  horarios: string;
  telefono: string;
  email: string;
  imagenes: string[];
}

const DETALLE_CURADO: Record<string, Partial<GimnasioDetalle>> = {
  "1": {
    descripcion:
      "El gimnasio más completo de Hermosillo con equipamiento de última generación y entrenadores certificados.",
    horarios:
      "Lunes a Viernes: 6:00 AM - 11:00 PM | Sábados y Domingos: 8:00 AM - 9:00 PM",
    telefono: "+52 662 123 4567",
    email: "contacto@ironforcegym.com",
    imagenes: ["🏋️‍♂️", "💪", "🏃‍♂️"],
  },
  "2": {
    descripcion:
      "El único gimnasio 24/7 en Hermosillo con sauna, nutricionista incluido y las mejores instalaciones.",
    horarios: "Abierto 24/7 los 365 días del año",
    telefono: "+52 662 234 5678",
    email: "info@fitzonepro.com",
    imagenes: ["💪", "🔥", "⭐"],
  },
  "3": {
    descripcion:
      "Especializado en Crossfit y disciplinas funcionales. Zona de yoga y pilates con instructores profesionales.",
    horarios:
      "Lunes a Viernes: 5:30 AM - 10:30 PM | Sábados y Domingos: 7:00 AM - 8:00 PM",
    telefono: "+52 662 345 6789",
    email: "contacto@powerhousefitness.com",
    imagenes: ["🏋️‍♂️", "🧘", "💪"],
  },
  "4": {
    descripcion:
      "El gimnasio más exclusivo de Hermosillo con piscina, entrenadores personales y todas las comodidades premium.",
    horarios: "Lunes a Domingo: 5:00 AM - 12:00 AM",
    telefono: "+52 662 456 7890",
    email: "elite@chiloprogym.com",
    imagenes: ["🏊", "💎", "⭐"],
  },
  "5": {
    descripcion:
      "Especializado en powerlifting y strongman. Equipamiento pesado profesional para atletas serios.",
    horarios:
      "Lunes a Sábado: 6:00 AM - 10:00 PM | Domingos: 9:00 AM - 7:00 PM",
    telefono: "+52 662 567 8901",
    email: "info@musclefactory.com",
    imagenes: ["💪", "🏋️‍♂️", "🔥"],
  },
};

export function gimnasioADetalle(g: Gimnasio): GimnasioDetalle {
  const extra = DETALLE_CURADO[String(g.id)];
  const fuenteLabel =
    g.fuente === "google" ? "Google Maps" : g.fuente === "osm" ? "OpenStreetMap" : "ChiloPro";

  return {
    ...g,
    descripcion:
      extra?.descripcion ??
      `${g.nombre} en ${g.ubicacion}. Información de ubicación y servicios obtenida de ${fuenteLabel}.`,
    horarios: extra?.horarios ?? "Consultar horario directamente con el gimnasio",
    telefono: extra?.telefono ?? "Consultar en el mapa",
    email: extra?.email ?? "—",
    imagenes: extra?.imagenes ?? ["🏋️‍♂️", "💪", "🔥"],
  };
}
