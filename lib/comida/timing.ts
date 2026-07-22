import type { Macros, TiemposComida } from "./types";

export function calcularTiempos(macros: Macros): TiemposComida {
  const fibra = macros.fibra ?? 0;
  const saciedadMin = Math.round(
    75 + macros.proteina * 3.5 + fibra * 7 + macros.grasas * 0.4
  );
  const digestionMin = Math.round(
    45 + macros.grasas * 2.2 + macros.carbos * 0.25 + macros.proteina * 0.3
  );
  const hambreEstimadaMin = Math.round(saciedadMin * 0.7 + digestionMin * 0.35);
  return {
    saciedadMin: Math.min(360, Math.max(45, saciedadMin)),
    digestionMin: Math.min(300, Math.max(30, digestionMin)),
    hambreEstimadaMin: Math.min(420, Math.max(60, hambreEstimadaMin)),
  };
}

export function formatearMinutos(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

export function horaProbableHambre(minutos: number): string {
  const d = new Date(Date.now() + minutos * 60 * 1000);
  return d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
}
