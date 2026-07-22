import { getEjercicioById, todosLosEjercicios } from "@/lib/ejercicios";
import type { CategoriaMuscular, PlanDia } from "@/lib/plan-semanal";
import type { RutinaItem } from "@/contexts/RutinaContext";
import type { EjercicioSesion, PlanSesion } from "./types";

function parseSeries(texto: string): { series: number; reps: number } {
  const match = texto.match(/(\d+)\s*[x×]\s*(\d+)/i);
  if (match) return { series: Number(match[1]), reps: Number(match[2]) };
  const soloReps = texto.match(/(\d+)\s*rep/i);
  if (soloReps) return { series: 3, reps: Number(soloReps[1]) };
  return { series: 3, reps: 10 };
}

function parseDescanso(texto: string): number {
  const min = texto.match(/(\d+)\s*min/i);
  if (min) return Number(min[1]) * 60;
  const seg = texto.match(/(\d+)\s*s/i);
  if (seg) return Number(seg[1]);
  return 90;
}

function esCardio(categoria: string) {
  return categoria === "Cardio";
}

export function buildPlanSesion(
  fecha: string,
  categorias: PlanDia,
  items: RutinaItem[]
): PlanSesion {
  if (categorias.length === 0) {
    return { fecha, categorias: [], ejercicios: [], esDescanso: true };
  }

  const cats = categorias as CategoriaMuscular[];
  const set = new Set(cats);

  const ejercicios: EjercicioSesion[] = items
    .map((item) => todosLosEjercicios.find((e) => e.id === item.ejercicioId))
    .filter((e): e is NonNullable<typeof e> => !!e && set.has(e.categoria as CategoriaMuscular))
    .map((resumen) => {
      const det = getEjercicioById(resumen.id);
      const { series, reps } = parseSeries(det?.seriesRecomendadas ?? "3x10");
      const descansoSeg = parseDescanso(det?.descanso ?? "90s");
      const cardio = esCardio(resumen.categoria);

      return {
        id: resumen.id,
        nombre: resumen.nombre,
        categoria: resumen.categoria,
        series: cardio ? 1 : series,
        repeticiones: cardio ? 0 : reps,
        descansoSeg: cardio ? 0 : descansoSeg,
        esCardio: cardio,
        duracionSeg: cardio ? 600 : undefined,
      };
    });

  return { fecha, categorias: cats, ejercicios, esDescanso: false };
}
