import type { Gimnasio } from "./gimnasios-types";

const CACHE_KEY = "chilopro-gimnasios-lista";

export function guardarGimnasiosCache(lista: Gimnasio[]) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(lista));
  } catch {
    /* quota */
  }
}

export function leerGimnasiosCache(): Gimnasio[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Gimnasio[]) : [];
  } catch {
    return [];
  }
}

export function buscarGimnasioEnCache(id: string | number): Gimnasio | undefined {
  return leerGimnasiosCache().find((g) => String(g.id) === String(id));
}
