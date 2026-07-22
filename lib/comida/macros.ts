import type { Macros, PerfilNutricional } from "./types";

/** Mifflin-St Jeor */
export function calcularBMR(p: PerfilNutricional): number {
  const { pesoKg, alturaCm, edad, sexo } = p;
  if (sexo === "mujer") {
    return 10 * pesoKg + 6.25 * alturaCm - 5 * edad - 161;
  }
  return 10 * pesoKg + 6.25 * alturaCm - 5 * edad + 5;
}

const FACTOR_ACTIVIDAD: Record<PerfilNutricional["actividad"], number> = {
  sedentario: 1.2,
  ligero: 1.375,
  moderado: 1.55,
  activo: 1.725,
  muy_activo: 1.9,
};

export function calcularTDEE(p: PerfilNutricional): number {
  return Math.round(calcularBMR(p) * FACTOR_ACTIVIDAD[p.actividad]);
}

export function metasDiarias(p: PerfilNutricional): Macros & { aguaMl: number } {
  let kcal = calcularTDEE(p);
  if (p.objetivo === "bajar") kcal = Math.round(kcal * 0.85);
  if (p.objetivo === "subir") kcal = Math.round(kcal * 1.12);
  if (p.objetivo === "rendimiento") kcal = Math.round(kcal * 1.05);

  const proteina = Math.round(p.pesoKg * (p.objetivo === "subir" || p.objetivo === "rendimiento" ? 1.8 : 1.6));
  const grasas = Math.round((kcal * 0.25) / 9);
  const carbos = Math.round((kcal - proteina * 4 - grasas * 9) / 4);
  const aguaMl = Math.round(p.pesoKg * 35);

  return { kcal, proteina, grasas, carbos, aguaMl };
}

export function aguaRecomendadaMl(pesoKg: number, edad: number, activo = false): number {
  let base = pesoKg * 35;
  if (edad > 55) base *= 0.95;
  if (edad < 18) base *= 1.05;
  if (activo) base *= 1.15;
  return Math.round(base);
}

export function sumarMacros(lista: Macros[]): Macros {
  return lista.reduce(
    (acc, m) => ({
      kcal: acc.kcal + m.kcal,
      proteina: acc.proteina + m.proteina,
      grasas: acc.grasas + m.grasas,
      carbos: acc.carbos + m.carbos,
      fibra: (acc.fibra ?? 0) + (m.fibra ?? 0),
    }),
    { kcal: 0, proteina: 0, grasas: 0, carbos: 0, fibra: 0 }
  );
}

export function evaluarIngesta(
  consumido: Macros,
  meta: Macros
): { mensaje: string; tono: "ok" | "bajo" | "alto" } {
  const ratio = consumido.kcal / Math.max(1, meta.kcal);
  if (ratio < 0.75) {
    return {
      tono: "bajo",
      mensaje: "Vas un poco bajo en energía hoy. Un snack nutritivo puede ayudarte a rendir mejor.",
    };
  }
  if (ratio > 1.15) {
    return {
      tono: "alto",
      mensaje: "Hoy has comido más de lo estimado. Está bien — mañana puedes equilibrar con calma.",
    };
  }
  return {
    tono: "ok",
    mensaje: "Vas en buen rango calórico. Sigue escuchando a tu cuerpo.",
  };
}

export function hoyISO(d = new Date()) {
  return d.toISOString().slice(0, 10);
}
