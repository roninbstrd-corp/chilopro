import type { CategoriaMuscular } from "@/lib/plan-semanal";

export type FaseEntrenamiento =
  | "preparacion"
  | "calentamiento"
  | "ejercicio"
  | "descanso"
  | "cardio"
  | "completado";

export interface EjercicioSesion {
  id: number;
  nombre: string;
  categoria: string;
  series: number;
  repeticiones: number;
  descansoSeg: number;
  esCardio: boolean;
  duracionSeg?: number;
}

export interface PlanSesion {
  fecha: string;
  categorias: CategoriaMuscular[];
  ejercicios: EjercicioSesion[];
  esDescanso: boolean;
}

export interface EstadoSesion {
  fase: FaseEntrenamiento;
  indiceEjercicio: number;
  serieActual: number;
  repeticionesHechas: number;
  segundosRestantes: number;
  activa: boolean;
  pausada: boolean;
}
