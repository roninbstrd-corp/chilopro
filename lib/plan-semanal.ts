import { CATEGORIAS_EJERCICIOS } from "./ejercicios";

export type CategoriaMuscular = (typeof CATEGORIAS_EJERCICIOS)[number];

/** 0 = Domingo … 6 = Sábado (igual que Date.getDay()) */
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const DIAS_SEMANA: { key: DiaSemana; corto: string; nombre: string }[] = [
  { key: 0, corto: "Dom", nombre: "Domingo" },
  { key: 1, corto: "Lun", nombre: "Lunes" },
  { key: 2, corto: "Mar", nombre: "Martes" },
  { key: 3, corto: "Mié", nombre: "Miércoles" },
  { key: 4, corto: "Jue", nombre: "Jueves" },
  { key: 5, corto: "Vie", nombre: "Viernes" },
  { key: 6, corto: "Sáb", nombre: "Sábado" },
];

export const COLORES_CATEGORIA: Record<
  CategoriaMuscular,
  { bg: string; text: string; border: string; light: string }
> = {
  Pecho: { bg: "#3B82F6", text: "#ffffff", border: "#2563EB", light: "#EFF6FF" },
  Espalda: { bg: "#8B5CF6", text: "#ffffff", border: "#7C3AED", light: "#F5F3FF" },
  Piernas: { bg: "#10B981", text: "#ffffff", border: "#059669", light: "#ECFDF5" },
  Brazos: { bg: "#F59E0B", text: "#1A1A1A", border: "#D97706", light: "#FFFBEB" },
  Core: { bg: "#EC4899", text: "#ffffff", border: "#DB2777", light: "#FDF2F8" },
  Cardio: { bg: "#EF4444", text: "#ffffff", border: "#DC2626", light: "#FEF2F2" },
};

export type PlanDia = CategoriaMuscular[];

/** Plantilla clásica push / pull / legs */
export const PLAN_SEMANAL_DEFAULT: Record<DiaSemana, PlanDia> = {
  0: [],
  1: ["Pecho"],
  2: ["Espalda"],
  3: ["Piernas"],
  4: ["Brazos"],
  5: ["Core"],
  6: ["Cardio"],
};

export function migratePlanDia(v: unknown): PlanDia {
  if (Array.isArray(v)) return v.filter((x): x is CategoriaMuscular => categoriaEsValida(x));
  if (categoriaEsValida(v as string)) return [v as CategoriaMuscular];
  return [];
}

export function migratePlanSemanal(raw: unknown): Record<DiaSemana, PlanDia> {
  const base = { ...PLAN_SEMANAL_DEFAULT };
  if (!raw || typeof raw !== "object") return base;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const dow = Number(k) as DiaSemana;
    if (dow >= 0 && dow <= 6) base[dow] = migratePlanDia(v);
  }
  return base;
}

export function migratePlanFechas(raw: unknown): Record<string, PlanDia> {
  const out: Record<string, PlanDia> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [date, v] of Object.entries(raw as Record<string, unknown>)) {
    out[date] = migratePlanDia(v);
  }
  return out;
}

export function indiceSemanaDeFecha(dateStr: string, semanas: Date[][]): number {
  for (let i = 0; i < semanas.length; i++) {
    if (semanas[i].some((d) => formatDateKeyFromDate(d) === dateStr)) return i;
  }
  return -1;
}

function formatDateKeyFromDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function diaSemanaDeFecha(dateStr: string): DiaSemana {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() as DiaSemana;
}

export function nombreDia(dateStr: string): string {
  const dow = diaSemanaDeFecha(dateStr);
  return DIAS_SEMANA.find((d) => d.key === dow)?.nombre ?? "";
}

export function formatearFechaLarga(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Ej: "miércoles 13" */
export function formatearDiaYNumero(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
  });
}

export const ORDEN_SEMANA_LUN_DOM: DiaSemana[] = [1, 2, 3, 4, 5, 6, 0];

export function diasDelMes(year: number, month: number): Date[] {
  const last = new Date(year, month + 1, 0).getDate();
  const days: Date[] = [];
  for (let d = 1; d <= last; d++) days.push(new Date(year, month, d));
  return days;
}

export function semanasDelMes(year: number, month: number): Date[][] {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const start = new Date(first);
  start.setDate(start.getDate() - ((first.getDay() + 6) % 7));

  const weeks: Date[][] = [];
  const cursor = new Date(start);

  while (true) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
    const incluyeUltimoDia = week.some(
      (d) => d.getDate() === last.getDate() && d.getMonth() === month
    );
    if (incluyeUltimoDia) break;
  }

  return weeks;
}

/** @deprecated Usar semanasDelMes para cubrir todo el mes */
export function semanasVisibles(year: number, month: number, semanas = 4): Date[][] {
  const first = new Date(year, month, 1);
  const start = new Date(first);
  const pad = (first.getDay() + 6) % 7;
  start.setDate(start.getDate() - pad);

  const weeks: Date[][] = [];
  const cursor = new Date(start);
  for (let w = 0; w < semanas; w++) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }
  return weeks;
}

export function categoriaEsValida(v: string | null | undefined): v is CategoriaMuscular {
  return !!v && (CATEGORIAS_EJERCICIOS as readonly string[]).includes(v);
}
