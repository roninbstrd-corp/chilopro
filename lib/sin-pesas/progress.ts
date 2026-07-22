import { HABILIDADES_SIN_PESAS, getHabilidad } from "./data";
import type {
  Esfuerzo,
  ProgresoHabilidad,
  ProgresoNivel,
  SesionLogSinPesas,
} from "./types";

const PROGRESS_KEY = "chilopro-sin-pesas-progress";
const SESSIONS_KEY = "chilopro-sin-pesas-sessions";
const MODO_KEY = "chilopro-sin-pesas-modo";

function nivelVacio(desbloqueado: boolean): ProgresoNivel {
  return {
    xp: 0,
    sesiones: 0,
    mejorMarca: 0,
    completado: false,
    desbloqueado,
  };
}

export function progresoInicial(habilidadId: string): ProgresoHabilidad {
  const hab = getHabilidad(habilidadId);
  const niveles: Record<number, ProgresoNivel> = {};
  if (hab) {
    for (const n of hab.niveles) {
      niveles[n.nivel] = nivelVacio(n.nivel === 1);
    }
  }
  return {
    habilidadId,
    nivelActual: 1,
    niveles,
    xpTotal: 0,
  };
}

export function leerTodoProgreso(): Record<string, ProgresoHabilidad> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ProgresoHabilidad>) : {};
  } catch {
    return {};
  }
}

export function guardarTodoProgreso(map: Record<string, ProgresoHabilidad>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
}

export function getProgresoHabilidad(habilidadId: string): ProgresoHabilidad {
  const all = leerTodoProgreso();
  if (all[habilidadId]) {
    // ensure all levels exist / unlock rules applied
    return sincronizarDesbloqueos(all[habilidadId]);
  }
  return progresoInicial(habilidadId);
}

function sincronizarDesbloqueos(p: ProgresoHabilidad): ProgresoHabilidad {
  const hab = getHabilidad(p.habilidadId);
  if (!hab) return p;
  const next = { ...p, niveles: { ...p.niveles } };
  for (const n of hab.niveles) {
    if (!next.niveles[n.nivel]) {
      next.niveles[n.nivel] = nivelVacio(n.nivel === 1);
    }
  }
  for (const n of hab.niveles) {
    if (n.nivel === 1) {
      next.niveles[1].desbloqueado = true;
      continue;
    }
    const prev = next.niveles[n.nivel - 1];
    const unlocked =
      prev?.completado ||
      (prev?.desbloqueado && prev.xp >= n.xpParaDesbloquear);
    next.niveles[n.nivel] = {
      ...next.niveles[n.nivel],
      desbloqueado: Boolean(unlocked),
    };
  }
  // nivelActual = highest unlocked
  let actual = 1;
  for (const n of hab.niveles) {
    if (next.niveles[n.nivel]?.desbloqueado) actual = n.nivel;
  }
  next.nivelActual = actual;
  return next;
}

/** XP = base × series × multiplier from perceived effort */
export function calcularXp(
  xpPorSerie: number,
  series: number,
  esfuerzoPercibido: Esfuerzo
): number {
  const mult = 0.7 + esfuerzoPercibido * 0.15; // 0.85 … 1.45
  return Math.round(xpPorSerie * Math.max(1, series) * mult);
}

export function registrarSesion(input: {
  habilidadId: string;
  nivel: number;
  series: number;
  repsOSegundos: number;
  esfuerzoPercibido: Esfuerzo;
  notas?: string;
}): { progreso: ProgresoHabilidad; sesion: SesionLogSinPesas; xpGanada: number; desbloqueo?: number } {
  const hab = getHabilidad(input.habilidadId);
  if (!hab) throw new Error("Habilidad no encontrada");
  const nivelMeta = hab.niveles.find((n) => n.nivel === input.nivel);
  if (!nivelMeta) throw new Error("Nivel no encontrado");

  const all = leerTodoProgreso();
  let progreso = sincronizarDesbloqueos(all[input.habilidadId] ?? progresoInicial(input.habilidadId));

  if (!progreso.niveles[input.nivel]?.desbloqueado) {
    throw new Error("Nivel bloqueado");
  }

  const xpGanada = calcularXp(
    nivelMeta.xpPorSerie,
    input.series,
    input.esfuerzoPercibido
  );

  const nv = { ...progreso.niveles[input.nivel] };
  nv.xp += xpGanada;
  nv.sesiones += 1;
  nv.mejorMarca = Math.max(nv.mejorMarca, input.repsOSegundos);

  // Completar nivel si alcanzó el XP del siguiente (o umbral propio si es el último)
  const siguiente = hab.niveles.find((n) => n.nivel === input.nivel + 1);
  const umbralCompletar = siguiente?.xpParaDesbloquear ?? nivelMeta.xpPorSerie * 8;
  if (nv.xp >= umbralCompletar) {
    nv.completado = true;
  }

  progreso = {
    ...progreso,
    niveles: { ...progreso.niveles, [input.nivel]: nv },
    xpTotal: progreso.xpTotal + xpGanada,
  };
  progreso = sincronizarDesbloqueos(progreso);

  let desbloqueo: number | undefined;
  if (siguiente && progreso.niveles[siguiente.nivel]?.desbloqueado) {
    const prevHad = all[input.habilidadId]?.niveles[siguiente.nivel]?.desbloqueado;
    if (!prevHad) desbloqueo = siguiente.nivel;
  }

  all[input.habilidadId] = progreso;
  guardarTodoProgreso(all);

  const sesion: SesionLogSinPesas = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    habilidadId: input.habilidadId,
    nivel: input.nivel,
    fecha: new Date().toISOString(),
    series: input.series,
    repsOSegundos: input.repsOSegundos,
    xpGanada,
    esfuerzoPercibido: input.esfuerzoPercibido,
    notas: input.notas,
  };
  guardarSesion(sesion);

  return { progreso, sesion, xpGanada, desbloqueo };
}

function guardarSesion(s: SesionLogSinPesas) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    const list: SesionLogSinPesas[] = raw ? JSON.parse(raw) : [];
    list.unshift(s);
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(list.slice(0, 200)));
  } catch {
    /* quota */
  }
}

export function leerSesiones(): SesionLogSinPesas[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function leerModoPreferido(): "sin-rutina" | "con-rutina" | null {
  if (typeof window === "undefined") return null;
  const m = localStorage.getItem(MODO_KEY);
  if (m === "sin-rutina" || m === "con-rutina") return m;
  return null;
}

export function guardarModoPreferido(modo: "sin-rutina" | "con-rutina") {
  if (typeof window === "undefined") return;
  localStorage.setItem(MODO_KEY, modo);
}

export function xpGlobalUsuario(): number {
  const all = leerTodoProgreso();
  return Object.values(all).reduce((sum, p) => sum + p.xpTotal, 0);
}

export function resumenProgresoGlobal() {
  const all = leerTodoProgreso();
  let habilidadesTocadas = 0;
  let nivelesCompletados = 0;
  let nivelesDesbloqueados = 0;
  for (const hab of HABILIDADES_SIN_PESAS) {
    const p = all[hab.id];
    if (!p) continue;
    if (p.xpTotal > 0) habilidadesTocadas++;
    for (const n of hab.niveles) {
      const nv = p.niveles[n.nivel];
      if (nv?.desbloqueado) nivelesDesbloqueados++;
      if (nv?.completado) nivelesCompletados++;
    }
  }
  return {
    xpTotal: xpGlobalUsuario(),
    habilidadesTocadas,
    nivelesCompletados,
    nivelesDesbloqueados,
    totalHabilidades: HABILIDADES_SIN_PESAS.length,
  };
}

/** 0–100 readiness for next level */
export function porcentajeHaciaSiguiente(
  habilidadId: string,
  nivelActual: number
): { pct: number; xpActual: number; xpNecesaria: number; listo: boolean } {
  const hab = getHabilidad(habilidadId);
  const p = getProgresoHabilidad(habilidadId);
  const siguiente = hab?.niveles.find((n) => n.nivel === nivelActual + 1);
  const nv = p.niveles[nivelActual];
  if (!siguiente || !nv) {
    return {
      pct: nv?.completado ? 100 : Math.min(100, Math.round(((nv?.xp ?? 0) / 100) * 100)),
      xpActual: nv?.xp ?? 0,
      xpNecesaria: 0,
      listo: Boolean(nv?.completado),
    };
  }
  const need = siguiente.xpParaDesbloquear;
  const pct = Math.min(100, Math.round((nv.xp / need) * 100));
  return {
    pct,
    xpActual: nv.xp,
    xpNecesaria: need,
    listo: nv.xp >= need || nv.completado,
  };
}
