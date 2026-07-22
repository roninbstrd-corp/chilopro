export type TipoSabiduria = "leyenda" | "libro" | "estudio" | "dato" | "frase" | "idea";

export interface ItemSabiduria {
  id: string;
  tipo: TipoSabiduria;
  titulo: string;
  cuerpo: string;
  fuente?: string;
  autor?: string;
  categorias?: string[];
}

export const SABIDURIA_FITNESS: ItemSabiduria[] = [
  {
    id: "leyenda-arthur-jones",
    tipo: "leyenda",
    titulo: "Arthur Jones · Nautilus",
    cuerpo:
      "Inventor de Nautilus. Decía que una serie al fallo bien hecha vale más que diez series mediocres. Revolucionó el entrenamiento de fuerza en los 70.",
    categorias: ["Pecho", "Espalda", "Brazos"],
  },
  {
    id: "leyenda-labrada",
    tipo: "leyenda",
    titulo: "Lee Labrada",
    cuerpo:
      "Primer hispano en ganar Mr. Olympia (1991). Famoso por combinar estética y simetría con entrenamiento estructurado y disciplina nutricional.",
    categorias: ["Pecho", "Core"],
  },
  {
    id: "libro-beyond-bigger",
    tipo: "libro",
    titulo: "Beyond Bigger Leaner Stronger",
    autor: "Michael Matthews",
    cuerpo:
      "Guía práctica de hipertrofia para intermedios: progresión, volumen semanal y recuperación. Ideal si ya dominas lo básico y quieres periodizar.",
    categorias: ["Piernas", "Espalda"],
  },
  {
    id: "libro-science-muscle",
    tipo: "libro",
    titulo: "The Science of Muscle Hypertrophy",
    autor: "Brad Schoenfeld",
    cuerpo:
      "Recopila evidencia sobre series, reps y frecuencia. Explica por qué el pump y la tensión mecánica importan para crecer músculo.",
    categorias: ["Pecho", "Brazos", "Piernas"],
  },
  {
    id: "estudio-schoenfeld-volumen",
    tipo: "estudio",
    titulo: "Volumen de entrenamiento e hipertrofia",
    fuente: "Schoenfeld et al., 2017",
    cuerpo:
      "Meta-análisis: ~10 series semanales por grupo muscular es un mínimo efectivo; 15–20 suelen ser mejor para avanzados si la recuperación lo permite.",
    categorias: ["Piernas", "Espalda", "Pecho"],
  },
  {
    id: "estudio-descanso",
    tipo: "estudio",
    titulo: "Descanso entre series",
    fuente: "Grgic et al., 2018",
    cuerpo:
      "Para hipertrofia, descansos de 1–2 min en ejercicios multiarticulares y hasta 2–3 min en fuerza pesada suelen optimizar volumen total sin perder estímulo.",
    categorias: ["Piernas", "Pecho"],
  },
  {
    id: "dato-musculo-quema",
    tipo: "dato",
    titulo: "¿El músculo quema grasa en reposo?",
    cuerpo:
      "1 kg de músculo extra quema apenas ~13 kcal/día más en reposo. El verdadero motor metabólico es el entrenamiento regular y la NEAT (actividad diaria).",
  },
  {
    id: "dato-pump",
    tipo: "dato",
    titulo: "El pump no es solo estética",
    cuerpo:
      "La congestión muscular (pump) aumenta la síntesis de proteína vía señales celulares y stretch de la fascia. Por eso Photo Time tiene sentido científico, no solo vanidad.",
    categorias: ["Pecho", "Brazos"],
  },
  {
    id: "dato-core-estabilidad",
    tipo: "dato",
    titulo: "Core ≠ solo abdominales",
    cuerpo:
      "El core incluye transverso, oblicuos, erectores y diafragma. Un core fuerte transfiere fuerza en sentadilla, press y casi todo movimiento compuesto.",
    categorias: ["Core"],
  },
  {
    id: "leyenda-frank-zane",
    tipo: "leyenda",
    titulo: "Frank Zane · El físico de la simetría",
    cuerpo:
      "Tres veces Mr. Olympia (1977–79). Entrenaba con volumen moderado y énfasis en la línea visual del cuerpo — maestro del físico clásico.",
    categorias: ["Core", "Pecho"],
  },
  {
    id: "libro-principios-periodizacion",
    tipo: "libro",
    titulo: "Periodización del entrenamiento de fuerza",
    autor: "Bompa & Haff",
    cuerpo:
      "Clásico académico sobre ciclos de carga. Útil si planeas mesociclos de volumen, intensidad y descarga en tu rutina ChiloPro.",
  },
  {
    id: "estudio-cardio-fuerza",
    tipo: "estudio",
    titulo: "Cardio concurrente y ganancias",
    fuente: "Wilson et al., 2012",
    cuerpo:
      "Cardio excesivo de alta intensidad junto a fuerza puede interferir con hipertrofia. Mezcla LISS o HIIT moderado según tu objetivo y recuperación.",
    categorias: ["Cardio"],
  },
  {
    id: "dato-proteina",
    tipo: "dato",
    titulo: "Ventana anabólica — mitos",
    cuerpo:
      "No necesitas correr a tomar proteína en 30 min. Lo clave es la proteína total del día (~1.6–2.2 g/kg) distribuida en 3–5 comidas.",
  },
  {
    id: "leyenda-tom-platz",
    tipo: "leyenda",
    titulo: "Tom Platz · Piernas de acero",
    cuerpo:
      "Famosa sesión de sentadilla de 23 reps con peso olímpico. Su lección: la mente se rinde antes que el músculo si entrenas con propósito.",
    categorias: ["Piernas"],
  },
  {
    id: "frase-disciplina",
    tipo: "frase",
    titulo: "Disciplina > motivación",
    cuerpo:
      "La motivación te lleva a empezar; la disciplina te mantiene cuando no tienes ganas. Tu rutina en ChiloPro es el puente entre ambas.",
  },
  {
    id: "frase-progreso",
    tipo: "frase",
    titulo: "Progreso, no perfección",
    cuerpo:
      "Un 1% mejor cada sesión supera al atleta que entrena perfecto una vez al mes. El block de notas y el calendario existen para sostener ese 1%.",
  },
  {
    id: "idea-foto-progreso",
    tipo: "idea",
    titulo: "Antes y después local",
    cuerpo:
      "Tus fotos de progreso se guardan solo en tu celular (caché). En la semana 5 ChiloPro compara tu foto del día 1 con la nueva — sin subir nada a servidores.",
  },
  {
    id: "idea-rutina-plan",
    tipo: "idea",
    titulo: "Plan + rutina = sistema",
    cuerpo:
      "Combina el planificador semanal con ejercicios en tu rutina. Ready & Start une todo: voz, música, reps y Photo Time en una sola sesión.",
  },
  {
    id: "dato-gym-on",
    tipo: "dato",
    titulo: "Comunidad y constancia",
    cuerpo:
      "Los usuarios que registran entrenamientos y revisan gimnasios cercanos tienen más probabilidad de mantener hábito a 12 semanas. Gym On y Comunidad están para eso.",
  },
  {
    id: "frase-descanso",
    tipo: "frase",
    titulo: "Descanso es entrenamiento",
    cuerpo:
      "El músculo crece en recuperación. Si tu plan marca descanso, respétalo — mañana entrenas mejor que hoy forzado.",
    categorias: ["Cardio"],
  },
];

const ICONOS: Record<TipoSabiduria, string> = {
  leyenda: "🏛️",
  libro: "📚",
  estudio: "🔬",
  dato: "💡",
  frase: "💬",
  idea: "✨",
};

const ETIQUETAS: Record<TipoSabiduria, string> = {
  leyenda: "Leyenda del fitness",
  libro: "Libro recomendado",
  estudio: "Estudio científico",
  dato: "Dato curioso",
  frase: "Frase fit",
  idea: "Idea ChiloPro",
};

export function iconoSabiduria(tipo: TipoSabiduria) {
  return ICONOS[tipo];
}

export function etiquetaSabiduria(tipo: TipoSabiduria) {
  return ETIQUETAS[tipo];
}

export function elegirSabiduriaPostEntreno(categorias: string[]): ItemSabiduria {
  const pool = SABIDURIA_FITNESS.filter(
    (item) =>
      !item.categorias?.length ||
      item.categorias.some((c) => categorias.includes(c))
  );
  const lista = pool.length > 0 ? pool : SABIDURIA_FITNESS;
  const idx = Math.floor(Math.random() * lista.length);
  return lista[idx];
}

export function elegirSabiduriaAleatoria(): ItemSabiduria {
  return SABIDURIA_FITNESS[Math.floor(Math.random() * SABIDURIA_FITNESS.length)];
}

export function elegirSabiduriaExtra(excluirId: string): ItemSabiduria | null {
  const rest = SABIDURIA_FITNESS.filter((i) => i.id !== excluirId);
  if (rest.length === 0) return null;
  return rest[Math.floor(Math.random() * rest.length)];
}
