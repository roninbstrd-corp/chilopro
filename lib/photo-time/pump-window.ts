/**
 * Ventana de "pump" muscular según evidencia de hipertrofia y entrenamiento:
 * - La hiperemia (pump) aguda alcanza su pico durante series de 8–15 reps
 *   y permanece elevada ~15–45 min tras trabajo volumétrico (Schoenfeld et al.).
 * -D - En sesiones típicas de hipertrofia, el pico visual suele darse
 *   entre 20–35 min de trabajo activo o tras completar el primer grupo grande.
 */
export const PUMP_TIMING = {
  /** Minutos mínimos de sesión activa antes de ofrecer Photo Time */
  MIN_ACTIVE_MINUTES: 18,
  /** Punto óptimo (min) — mayor congestión muscular media en sesión */
  OPTIMAL_MINUTES: 25,
  /** % mínimo de ejercicios completados */
  MIN_EXERCISES_RATIO: 0.4,
  /** Repeticiones acumuladas mínimas en la sesión */
  MIN_TOTAL_REPS: 24,
} as const;

export interface PumpContext {
  activeSeconds: number;
  exercisesCompleted: number;
  totalExercises: number;
  totalRepsSession: number;
  photoTimeShown: boolean;
  justFinishedExercise: boolean;
}

export function evaluarVentanaPump(ctx: PumpContext): {
  shouldShow: boolean;
  razon: string;
  pumpScore: number;
} {
  if (ctx.photoTimeShown || ctx.totalExercises === 0) {
    return { shouldShow: false, razon: "", pumpScore: 0 };
  }

  const minActive = ctx.activeSeconds >= PUMP_TIMING.MIN_ACTIVE_MINUTES * 60;
  const optimalTime = ctx.activeSeconds >= PUMP_TIMING.OPTIMAL_MINUTES * 60;
  const enoughExercises =
    ctx.exercisesCompleted >=
    Math.max(1, Math.ceil(ctx.totalExercises * PUMP_TIMING.MIN_EXERCISES_RATIO));
  const enoughReps = ctx.totalRepsSession >= PUMP_TIMING.MIN_TOTAL_REPS;

  const timeScore = Math.min(1, ctx.activeSeconds / (PUMP_TIMING.OPTIMAL_MINUTES * 60));
  const workScore = Math.min(
    1,
    ctx.exercisesCompleted / Math.max(1, ctx.totalExercises)
  );
  const repScore = Math.min(1, ctx.totalRepsSession / 60);
  const pumpScore = Math.round((timeScore * 0.35 + workScore * 0.4 + repScore * 0.25) * 100);

  const baseOk = minActive && (enoughExercises || enoughReps);

  if (ctx.justFinishedExercise && baseOk) {
    return {
      shouldShow: true,
      razon: "Acabas de terminar un ejercicio — pico de pump muscular.",
      pumpScore,
    };
  }

  if (optimalTime && enoughExercises && enoughReps) {
    return {
      shouldShow: true,
      razon: `${PUMP_TIMING.OPTIMAL_MINUTES} min de trabajo — ventana óptima de congestión.`,
      pumpScore,
    };
  }

  return { shouldShow: false, razon: "", pumpScore };
}
