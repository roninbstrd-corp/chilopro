import { todosLosEjercicios } from "./ejercicios-data";
import type { Nivel, EjercicioResumen, EjercicioDetalle, TipoEntrenamiento } from "./ejercicios-types";

export type { Nivel, EjercicioResumen, EjercicioDetalle, TipoEntrenamiento };
export { todosLosEjercicios };

export const CATEGORIAS_EJERCICIOS = [
  "Pecho",
  "Espalda",
  "Hombros",
  "Brazos",
  "Abdomen",
  "Core",
  "Piernas",
  "Glúteos",
  "Cuello",
  "Cardio",
];

export const TIPOS_ENTRENAMIENTO = [
  "Fuerza",
  "Resistencia",
  "Hipertrofia",
  "Core",
  "Movilidad",
  "Cardio",
  "Potencia",
] as const;

const VIDEOS: Record<string, { novato: string; pro: string }> = {
  Pecho: {
    novato: "https://www.youtube.com/embed/4Y2ZdHCOXok",
    pro: "https://www.youtube.com/embed/rT7DgCr-3pg",
  },
  Espalda: {
    novato: "https://www.youtube.com/embed/eGo4IYlbE5g",
    pro: "https://www.youtube.com/embed/nC1aPA1OWW0",
  },
  Piernas: {
    novato: "https://www.youtube.com/embed/Dy28eq2PjcM",
    pro: "https://www.youtube.com/embed/YaXPRqUwItQ",
  },
  Brazos: {
    novato: "https://www.youtube.com/embed/ykJmrZ5v0Oo",
    pro: "https://www.youtube.com/embed/_gsUck-Gibg",
  },
  Core: {
    novato: "https://www.youtube.com/embed/pSHjTRCQxIw",
    pro: "https://www.youtube.com/embed/WyF8R_M1nG0",
  },
  Hombros: {
    novato: "https://www.youtube.com/embed/qEwKCR5JCog",
    pro: "https://www.youtube.com/embed/qEwKCR5JCog",
  },
  Glúteos: {
    novato: "https://www.youtube.com/embed/SEdqd1n0ojk",
    pro: "https://www.youtube.com/embed/SEdqd1n0ojk",
  },
  Cuello: {
    novato: "https://www.youtube.com/embed/2NWD6mF5Yxk",
    pro: "https://www.youtube.com/embed/2NWD6mF5Yxk",
  },
  Abdomen: {
    novato: "https://www.youtube.com/embed/pSHjTRCQxIw",
    pro: "https://www.youtube.com/embed/WyF8R_M1nG0",
  },
  Cardio: {
    novato: "https://www.youtube.com/embed/TU8QYVW0gDU",
    pro: "https://www.youtube.com/embed/qLBqE5kwXgI",
  },
};

const PROGRAMA: Record<Nivel, { series: string; descanso: string }> = {
  Principiante: {
    series: "3 series de 10-15 repeticiones",
    descanso: "60-90 segundos",
  },
  Intermedio: {
    series: "3-4 series de 8-12 repeticiones",
    descanso: "90-120 segundos",
  },
  Avanzado: {
    series: "4 series de 6-10 repeticiones",
    descanso: "2-3 minutos",
  },
};

const DETALLES_EXTRA: Partial<
  Record<number, Partial<EjercicioDetalle>>
> = {
  1: {
    descripcion:
      "El press de banca es uno de los ejercicios fundamentales para desarrollar fuerza y tamaño en el pecho.",
    instrucciones: [
      "Acuéstate en el banco con los pies firmes en el suelo",
      "Agarra la barra con las manos ligeramente más anchas que los hombros",
      "Baja la barra controladamente hasta el pecho",
      "Presiona hacia arriba hasta extender los brazos",
      "Mantén los omóplatos retraídos",
    ],
    tips: [
      "No rebotes la barra en el pecho",
      "Mantén el core activo",
      "Controla la bajada y la subida",
    ],
    variaciones: ["Press inclinado", "Press declinado", "Press con mancuernas"],
    seriesRecomendadas: "3-4 series de 8-12 repeticiones",
    descanso: "2-3 minutos entre series",
  },
  2: {
    descripcion:
      "El ejercicio rey para desarrollar piernas. Trabaja todo el tren inferior y el core.",
    instrucciones: [
      "Párate con los pies al ancho de hombros",
      "Mantén la espalda recta y el pecho arriba",
      "Baja llevando las caderas hacia atrás",
      "Baja hasta muslos paralelos al suelo",
      "Empuja con los talones para subir",
    ],
    tips: [
      "Rodillas alineadas con los dedos",
      "No dejes que las rodillas colapsen hacia adentro",
      "Prioriza profundidad con buena técnica",
    ],
    variaciones: ["Goblet squat", "Sentadilla con salto", "Sentadilla búlgara"],
    seriesRecomendadas: "3-4 series de 12-15 repeticiones",
    descanso: "1-2 minutos entre series",
  },
  3: {
    descripcion:
      "Uno de los mejores ejercicios para espalda y bíceps. Requiere fuerza y buena técnica.",
    instrucciones: [
      "Agarra la barra con palmas hacia afuera",
      "Cuelga con brazos extendidos",
      "Tira hasta que el mentón pase la barra",
      "Baja controladamente",
      "Mantén el core activo",
    ],
    tips: [
      "No balancees el cuerpo",
      "Usa bandas o asistencia si lo necesitas",
      "Aprieta omóplatos al subir",
    ],
    variaciones: ["Dominadas asistidas", "Con peso", "Agarre cerrado"],
    seriesRecomendadas: "3-4 series hasta el fallo",
    descanso: "2-3 minutos entre series",
  },
  4: {
    descripcion:
      "Ejercicio isométrico excelente para fortalecer el core completo.",
    instrucciones: [
      "Apoya antebrazos en el suelo",
      "Codos bajo los hombros",
      "Cuerpo en línea recta",
      "Aprieta core y glúteos",
      "Mantén la posición sin arquear lumbar",
    ],
    tips: [
      "Respira con normalidad",
      "Empieza con plancha de rodillas si hace falta",
      "Progresa con plancha lateral",
    ],
    variaciones: ["Plancha de rodillas", "Plancha lateral", "Plancha con pierna"],
    seriesRecomendadas: "3-4 series de 30-60 segundos",
    descanso: "30-60 segundos entre series",
  },
};

function getVariaciones(e: EjercicioResumen): string[] {
  const similares = todosLosEjercicios.filter(
    (x) =>
      x.id !== e.id &&
      x.categoria === e.categoria &&
      (e.subcategoria ? x.subcategoria === e.subcategoria : true)
  );
  if (similares.length >= 2) {
    return similares.slice(0, 3).map((x) => x.nombre);
  }
  return [
    `${e.nombre} con pausa`,
    `${e.nombre} unilateral`,
    `${e.nombre} tempo lento`,
  ];
}

function getInstrucciones(e: EjercicioResumen): string[] {
  const sub = (e.subcategoria || "").toLowerCase();
  if (sub.includes("tríceps") || sub.includes("triceps")) {
    return [
      `Posición inicial de ${e.nombre}`,
      "Codos estables y pegados al torso",
      "Extiende los brazos contrayendo el tríceps",
      "Regresa controlando sin mover codos",
      "Repite con tensión constante",
    ];
  }
  if (sub.includes("bíceps") || sub.includes("biceps")) {
    return [
      `Agarre firme para ${e.nombre}`,
      "Codos cerca del torso",
      "Flexiona sin impulso de espalda",
      "Aprieta arriba y baja en 2-3 segundos",
      "Mantén muñecas neutras",
    ];
  }
  if (e.categoria === "Cardio") {
    return [
      `Inicia ${e.nombre} con postura estable`,
      "Ritmo constante y respiración controlada",
      "Prioriza técnica sobre velocidad",
      "Ajusta intensidad a tu nivel",
      "Termina con estiramiento ligero",
    ];
  }
  return [
    `Posición inicial correcta para ${e.nombre}`,
    `Activa ${e.musculos.slice(0, 2).join(" y ")}`,
    "Fase concéntrica controlada, sin rebotes",
    "Fase excéntrica lenta y estable",
    "Repite con buena postura y respiración",
  ];
}

export function buildEjercicioDetalle(base: EjercicioResumen): EjercicioDetalle {
  const videos = VIDEOS[base.categoria] || VIDEOS.Brazos;
  const programa = PROGRAMA[base.nivel];
  const extra = DETALLES_EXTRA[base.id] || {};

  return {
    ...base,
    descripcion:
      extra.descripcion ||
      `${base.nombre} es un ejercicio de nivel ${base.nivel.toLowerCase()} para ${base.categoria.toLowerCase()}. Trabaja ${base.musculos.join(", ")}.`,
    videoNovato: extra.videoNovato || videos.novato,
    videoPro: extra.videoPro || videos.pro,
    instrucciones: extra.instrucciones || getInstrucciones(base),
    seriesRecomendadas: extra.seriesRecomendadas || programa.series,
    descanso: extra.descanso || programa.descanso,
    tips: extra.tips || [
      `Calienta ${base.musculos[0].toLowerCase()} antes de empezar`,
      "Prioriza técnica sobre peso",
      base.nivel === "Avanzado"
        ? "Progresa gradualmente para evitar lesiones"
        : "Empieza ligero hasta dominar el movimiento",
    ],
    variaciones: extra.variaciones || getVariaciones(base),
  };
}

export function getEjercicioById(id: number | string): EjercicioDetalle | null {
  const numId = typeof id === "string" ? parseInt(id, 10) : id;
  if (Number.isNaN(numId)) return null;
  const resumen = todosLosEjercicios.find((e) => e.id === numId);
  if (!resumen) return null;
  return buildEjercicioDetalle(resumen as EjercicioResumen);
}
