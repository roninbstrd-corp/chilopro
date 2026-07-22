export type ZonaDDR = "up-left" | "up" | "up-right" | "left" | "center" | "right" | "down-left" | "down" | "down-right";

export interface PasoPose {
  flecha: string;
  texto: string;
  zona: ZonaDDR;
  beat?: number;
}

export interface SecuenciaPose {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  pasos: PasoPose[];
}

export const SECUENCIAS_POSE: SecuenciaPose[] = [
  {
    id: "frontal-biceps",
    nombre: "Frontal · Bíceps",
    emoji: "💪",
    descripcion: "Clásica de fisicoculturismo — muestra brazos y pecho.",
    pasos: [
      { flecha: "↓", texto: "Pies al ancho de hombros — marca el centro", zona: "center", beat: 1 },
      { flecha: "↑", texto: "Pecho arriba, hombros atrás", zona: "up", beat: 2 },
      { flecha: "↔", texto: "Brazos a los lados — codos a 45°", zona: "left", beat: 3 },
      { flecha: "→", texto: "Gira 10° hacia la luz (tu derecha)", zona: "right", beat: 4 },
      { flecha: "↑", texto: "Flexiona bíceps suave — no aprietes la mandíbula", zona: "up", beat: 5 },
      { flecha: "●", texto: "¡Click! Mantén 2 segundos", zona: "center", beat: 6 },
    ],
  },
  {
    id: "lateral-triceps",
    nombre: "Lateral · Tríceps",
    emoji: "🔥",
    descripcion: "Resalta brazos y hombro desde el costado.",
    pasos: [
      { flecha: "→", texto: "Colócate de perfil hacia la cámara", zona: "right", beat: 1 },
      { flecha: "↑", texto: "Brazo cercano flexionado arriba — tríceps al frente", zona: "up-right", beat: 2 },
      { flecha: "↓", texto: "Mano libre en cadera o muslo", zona: "down-left", beat: 3 },
      { flecha: "↑", texto: "Contrae abdomen — postura erguida", zona: "up", beat: 4 },
      { flecha: "●", texto: "Cámara a la altura del pecho", zona: "center", beat: 5 },
    ],
  },
  {
    id: "espalda-lats",
    nombre: "Espalda · Dorsales",
    emoji: "🦅",
    descripcion: "Spread de dorsales — ideal post-jalón o remo.",
    pasos: [
      { flecha: "↓", texto: "De espaldas a la cámara — pies firmes", zona: "center", beat: 1 },
      { flecha: "↔", texto: "Abre codos en V — pulgares en cintura", zona: "left", beat: 2 },
      { flecha: "↑", texto: "Empuja dorsales hacia afuera y abajo", zona: "up", beat: 3 },
      { flecha: "↓", texto: "Ligera inclinación adelante desde caderas", zona: "down", beat: 4 },
      { flecha: "●", texto: "Cámara un poco más alta que tus hombros", zona: "center", beat: 5 },
    ],
  },
  {
    id: "mirror-selfie",
    nombre: "Selfie espejo",
    emoji: "🪞",
    descripcion: "Para gym — celular vertical, cuerpo completo o torso.",
    pasos: [
      { flecha: "→", texto: "Espejo limpio — luz a tu lado izquierdo", zona: "left", beat: 1 },
      { flecha: "↑", texto: "Celular a altura de pecho, ligeramente inclinado", zona: "up", beat: 2 },
      { flecha: "↓", texto: "Un pie adelante — línea más estilizada", zona: "down-right", beat: 3 },
      { flecha: "↑", texto: "Hombro lejos de cámara un poco atrás", zona: "up-left", beat: 4 },
      { flecha: "●", texto: "Modo selfie o temporizador 3 s", zona: "center", beat: 5 },
    ],
  },
];

export const ZONA_GRID: Record<ZonaDDR, string> = {
  "up-left": "col-start-1 row-start-1",
  up: "col-start-2 row-start-1",
  "up-right": "col-start-3 row-start-1",
  left: "col-start-1 row-start-2",
  center: "col-start-2 row-start-2",
  right: "col-start-3 row-start-2",
  "down-left": "col-start-1 row-start-3",
  down: "col-start-2 row-start-3",
  "down-right": "col-start-3 row-start-3",
};
