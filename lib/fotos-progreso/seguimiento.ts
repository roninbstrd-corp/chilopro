import { tieneFotoTipo } from "./storage";

const MS_SEMANA = 7 * 24 * 60 * 60 * 1000;

function keyInicio(userId?: string) {
  return `chilopro-inicio-${userId || "guest"}`;
}

function keyComparacion(userId?: string) {
  return `chilopro-comparacion-semana5-${userId || "guest"}`;
}

export function registrarPrimeraVisita(userId?: string) {
  if (typeof window === "undefined") return;
  const k = keyInicio(userId);
  if (!localStorage.getItem(k)) {
    localStorage.setItem(k, new Date().toISOString());
  }
}

export function fechaInicio(userId?: string): Date | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(keyInicio(userId));
  return raw ? new Date(raw) : null;
}

export function semanaActual(userId?: string): number {
  const inicio = fechaInicio(userId);
  if (!inicio) return 1;
  const diff = Date.now() - inicio.getTime();
  return Math.floor(diff / MS_SEMANA) + 1;
}

export function enSemana5oMas(userId?: string): boolean {
  return semanaActual(userId) >= 5;
}

export async function necesitaFotoSemana1(userId?: string): Promise<boolean> {
  if (semanaActual(userId) > 4) return false;
  return !(await tieneFotoTipo(userId, "semana1_inicio"));
}

export async function necesitaComparacionSemana5(userId?: string): Promise<boolean> {
  if (!enSemana5oMas(userId)) return false;
  if (localStorage.getItem(keyComparacion(userId)) === "true") return false;
  return await tieneFotoTipo(userId, "semana1_inicio");
}

export function marcarComparacionVista(userId?: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(keyComparacion(userId), "true");
}

export function etiquetaSemana(userId?: string): string {
  const s = semanaActual(userId);
  return `Semana ${s} de tu viaje ChiloPro`;
}
