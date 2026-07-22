export type GrupoSinPesas = "pecho" | "hombros" | "piernas" | "core" | "brazos";

export type Esfuerzo = 1 | 2 | 3 | 4 | 5;

export interface NivelHabilidad {
  /** 1-based within the skill tree */
  nivel: number;
  nombre: string;
  descripcion: string;
  /** How hard it feels (affects XP) */
  esfuerzo: Esfuerzo;
  /** XP needed on previous level to unlock this one (level 1 = 0) */
  xpParaDesbloquear: number;
  /** Base XP awarded per completed set */
  xpPorSerie: number;
  /** Suggested sets × reps or hold time */
  meta: string;
  tips: string[];
  equipo?: string;
}

export interface HabilidadSinPesas {
  id: string;
  nombre: string;
  grupo: GrupoSinPesas;
  emoji: string;
  resumen: string;
  niveles: NivelHabilidad[];
}

export interface ProgresoNivel {
  xp: number;
  /** Times the user logged a session at this level */
  sesiones: number;
  /** Best consecutive reps / seconds if applicable */
  mejorMarca: number;
  completado: boolean;
  desbloqueado: boolean;
}

export interface ProgresoHabilidad {
  habilidadId: string;
  nivelActual: number;
  niveles: Record<number, ProgresoNivel>;
  xpTotal: number;
}

export type ModoSinPesas = "sin-rutina" | "con-rutina";

export interface DiaRutinaSinPesas {
  dia: number;
  etiqueta: string;
  grupos: GrupoSinPesas[];
  descripcion: string;
}

export interface SesionLogSinPesas {
  id: string;
  habilidadId: string;
  nivel: number;
  fecha: string;
  series: number;
  repsOSegundos: number;
  xpGanada: number;
  esfuerzoPercibido: Esfuerzo;
  notas?: string;
}
