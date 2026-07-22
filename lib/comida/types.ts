export type AreaComida = "platillo" | "licuado" | "bebida" | "receta";

export interface TiemposComida {
  /** Minutos aprox. sintiendo saciedad */
  saciedadMin: number;
  /** Minutos aprox. de digestión */
  digestionMin: number;
  /** Minutos hasta probable hambre de nuevo */
  hambreEstimadaMin: number;
}

export interface ItemComida {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  porcion: string;
  macros: Macros;
  ingredientes: string[];
  area: AreaComida;
  tiempos: TiemposComida;
  tags: string[];
  nuevo?: boolean;
  propio?: boolean;
  enBiblioteca?: boolean;
}

export interface Macros {
  kcal: number;
  proteina: number;
  grasas: number;
  carbos: number;
  fibra?: number;
}

export interface PerfilNutricional {
  edad: number;
  pesoKg: number;
  alturaCm: number;
  sexo: "hombre" | "mujer" | "otro";
  actividad: "sedentario" | "ligero" | "moderado" | "activo" | "muy_activo";
  objetivo: "mantener" | "bajar" | "subir" | "rendimiento";
}

export interface Platillo {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  porcion: string;
  macros: Macros;
  tags: string[];
  propio?: boolean;
}

export interface RegistroComida {
  id: string;
  platilloId: string;
  nombre: string;
  emoji: string;
  macros: Macros;
  fecha: string; // ISO date YYYY-MM-DD
  hora: string;
}

export interface Ingrediente {
  id: string;
  nombre: string;
  categoria: "alimento" | "bebida" | "condimento" | "suplemento";
}

export interface ItemDespensa {
  ingredienteId: string;
  nombre: string;
  cantidad: string;
  actualizado: string;
  /** alimento | bebida */
  tipo?: "alimento" | "bebida";
  emoji?: string;
}

export interface ItemCompra {
  id: string;
  nombre: string;
  origen?: string;
  agregadoEn: string;
  comprado: boolean;
  cantidad?: number;
  /** kcal por unidad (porción estándar) */
  kcalUnitaria?: number;
}

export interface Licuado {
  id: string;
  nombre: string;
  emoji: string;
  tipo: "energia" | "verde" | "proteico" | "saciedad";
  descripcion: string;
  macros: Macros;
  ingredientes: string[]; // nombres
}

export interface DietaPlan {
  id: string;
  nombre: string;
  emoji: string;
  enfoque: string;
  descripcion: string;
  kcalDia: number;
  alimentosClave: string[];
  estricto: boolean;
}

export interface FotoProgresoDieta {
  id: string;
  url: string; // data URL or placeholder
  fecha: string;
  nota?: string;
  propia: boolean;
  autor?: string;
}

export interface ArticuloCiencia {
  id: string;
  titulo: string;
  resumen: string;
  tags: string[];
  puntosClave: string[];
  fuente: string;
  actualizado: string;
}

export interface AlarmaComida {
  id: string;
  etiqueta: string;
  hora: string; // HH:MM
  activa: boolean;
  dias: number[]; // 0-6
}

export type PeriodoRegistro = "dia" | "semana" | "mes" | "ano";

export type AvisoCompraModo =
  | "dias"
  | "semanal"
  | "quincenal"
  | "dia_pago";

export interface ConfigAvisoCompra {
  modo: AvisoCompraModo;
  diasAnticipacion: number;
  diaPago?: number; // 1-31
}
