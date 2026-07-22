export type Nivel = "Principiante" | "Intermedio" | "Avanzado";

export type TipoEntrenamiento =
  | "Fuerza"
  | "Resistencia"
  | "Hipertrofia"
  | "Core"
  | "Movilidad"
  | "Cardio"
  | "Potencia";

export interface EjercicioResumen {
  id: number;
  nombre: string;
  categoria: string;
  nivel: Nivel;
  musculos: string[];
  subcategoria?: string;
  /** Enfoque del ejercicio */
  tipo?: TipoEntrenamiento;
}

export interface EjercicioDetalle extends EjercicioResumen {
  descripcion: string;
  videoNovato: string;
  videoPro: string;
  instrucciones: string[];
  seriesRecomendadas: string;
  descanso: string;
  tips: string[];
  variaciones: string[];
}
