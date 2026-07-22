"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  GRUPOS_SIN_PESAS,
  HABILIDADES_SIN_PESAS,
  RUTINA_SEMANAL_SIN_PESAS,
  diaRutinaHoy,
  getHabilidadesPorGrupo,
  getProgresoHabilidad,
  guardarModoPreferido,
  leerModoPreferido,
  resumenProgresoGlobal,
  type GrupoSinPesas,
  type ModoSinPesas,
} from "@/lib/sin-pesas";

function BarraXp({ pct, label }: { pct: number; label?: string }) {
  return (
    <div>
      {label && (
        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
          <span>{label}</span>
          <span>{pct}%</span>
        </div>
      )}
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
          style={{ width: `${Math.min(100, pct)}%` }}
        />
      </div>
    </div>
  );
}

export default function SinPesasPage() {
  const [modo, setModo] = useState<ModoSinPesas | null>(null);
  const [grupoFiltro, setGrupoFiltro] = useState<GrupoSinPesas | "todos">("todos");
  const [stats, setStats] = useState(resumenProgresoGlobal());
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const saved = leerModoPreferido();
    if (saved) setModo(saved);
    setStats(resumenProgresoGlobal());
  }, [tick]);

  const elegirModo = (m: ModoSinPesas) => {
    setModo(m);
    guardarModoPreferido(m);
  };

  const diaHoy = useMemo(() => diaRutinaHoy(), []);

  const habilidadesVisibles = useMemo(() => {
    if (modo === "con-rutina") {
      return HABILIDADES_SIN_PESAS.filter((h) => diaHoy.grupos.includes(h.grupo));
    }
    if (grupoFiltro === "todos") return HABILIDADES_SIN_PESAS;
    return getHabilidadesPorGrupo(grupoFiltro);
  }, [modo, grupoFiltro, diaHoy]);

  if (!modo) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-stone-100 via-orange-50/40 to-stone-100 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/ejercicios"
            className="text-sm text-gray-600 hover:text-primary font-medium mb-6 inline-block"
          >
            ← Biblioteca de ejercicios
          </Link>
          <h1 className="text-4xl font-bold text-secondary mb-2">
            Ejercicios <span className="text-primary">sin pesas</span>
          </h1>
          <p className="text-gray-600 mb-10 text-lg">
            Lagartijas, parado de manos, sentadillas y más — con niveles tipo juego y
            experiencia para saber cuándo avanzar.
          </p>

          <p className="text-sm font-bold text-secondary mb-4 uppercase tracking-wide">
            Elige cómo quieres entrenar
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            <button
              type="button"
              onClick={() => elegirModo("sin-rutina")}
              className="text-left bg-white border-2 border-stone-200 hover:border-primary rounded-2xl p-6 shadow-sm hover:shadow-md transition group"
            >
              <span className="text-3xl block mb-3">🗺️</span>
              <h2 className="text-xl font-bold text-secondary group-hover:text-primary transition">
                Sin rutina
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Explora libremente. Elige la habilidad que quieras (pecho, hombros,
                piernas…) y sube de nivel a tu ritmo.
              </p>
            </button>

            <button
              type="button"
              onClick={() => elegirModo("con-rutina")}
              className="text-left bg-white border-2 border-stone-200 hover:border-primary rounded-2xl p-6 shadow-sm hover:shadow-md transition group"
            >
              <span className="text-3xl block mb-3">📅</span>
              <h2 className="text-xl font-bold text-secondary group-hover:text-primary transition">
                Con rutina
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Secuencia disciplinaria: hoy lagartijas, mañana piernas, luego abdomen…
                La app te dice qué toca hoy.
              </p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-orange-50/30 to-stone-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <Link
              href="/ejercicios"
              className="text-sm text-gray-600 hover:text-primary font-medium mb-2 inline-block"
            >
              ← Biblioteca
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-secondary">
              Sin pesas{" "}
              <span className="text-primary">
                · {modo === "con-rutina" ? "Con rutina" : "Libre"}
              </span>
            </h1>
            <p className="text-gray-600 mt-1">
              Sube niveles, junta XP y desbloquea progresiones más difíciles.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setModo(null);
            }}
            className="shrink-0 text-sm font-semibold bg-white border border-stone-200 hover:border-primary px-4 py-2 rounded-xl transition"
          >
            Cambiar modo
          </button>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-white rounded-xl border border-stone-200 p-4">
            <p className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
              XP total
            </p>
            <p className="text-2xl font-bold text-orange-600">{stats.xpTotal}</p>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 p-4">
            <p className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
              Habilidades
            </p>
            <p className="text-2xl font-bold text-secondary">
              {stats.habilidadesTocadas}/{stats.totalHabilidades}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 p-4">
            <p className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
              Niveles listos
            </p>
            <p className="text-2xl font-bold text-emerald-700">{stats.nivelesCompletados}</p>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 p-4">
            <p className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
              Desbloqueados
            </p>
            <p className="text-2xl font-bold text-sky-700">{stats.nivelesDesbloqueados}</p>
          </div>
        </div>

        {modo === "con-rutina" && (
          <div className="mb-8 bg-gradient-to-r from-secondary to-secondary-light text-white rounded-2xl p-6 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
              Hoy toca
            </p>
            <h2 className="text-2xl font-bold mb-1">{diaHoy.etiqueta}</h2>
            <p className="text-white/85 text-sm mb-4">{diaHoy.descripcion}</p>
            <div className="flex flex-wrap gap-2">
              {RUTINA_SEMANAL_SIN_PESAS.map((d) => {
                const activo = d.dia === diaHoy.dia;
                return (
                  <span
                    key={d.dia}
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                      activo
                        ? "bg-primary text-white"
                        : "bg-white/15 text-white/80"
                    }`}
                  >
                    {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][d.dia]} ·{" "}
                    {d.etiqueta.replace("Día ", "")}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {modo === "sin-rutina" && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              onClick={() => setGrupoFiltro("todos")}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition ${
                grupoFiltro === "todos"
                  ? "bg-secondary text-white border-secondary"
                  : "bg-white border-stone-200 text-gray-700 hover:border-primary"
              }`}
            >
              Todos
            </button>
            {GRUPOS_SIN_PESAS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGrupoFiltro(g.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition ${
                  grupoFiltro === g.id
                    ? "bg-secondary text-white border-secondary"
                    : "bg-white border-stone-200 text-gray-700 hover:border-primary"
                }`}
              >
                {g.emoji} {g.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {habilidadesVisibles.map((hab) => {
            const prog = getProgresoHabilidad(hab.id);
            const nivelMeta = hab.niveles.find((n) => n.nivel === prog.nivelActual);
            const nv = prog.niveles[prog.nivelActual];
            const siguiente = hab.niveles.find((n) => n.nivel === prog.nivelActual + 1);
            const need = siguiente?.xpParaDesbloquear ?? nivelMeta?.xpPorSerie ?? 1 * 8;
            const pct = Math.min(100, Math.round(((nv?.xp ?? 0) / need) * 100));
            const grupo = GRUPOS_SIN_PESAS.find((g) => g.id === hab.grupo);

            return (
              <Link
                key={hab.id}
                href={`/ejercicios/sin-pesas/${hab.id}`}
                onClick={() => setTick((t) => t + 1)}
                className="bg-white rounded-2xl border border-stone-200 hover:border-primary/50 shadow-sm hover:shadow-md transition overflow-hidden group"
              >
                <div
                  className={`h-24 bg-gradient-to-br ${grupo?.color ?? "from-orange-500 to-amber-600"} flex items-center justify-center`}
                >
                  <span className="text-5xl drop-shadow-sm group-hover:scale-110 transition">
                    {hab.emoji}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-secondary leading-snug">{hab.nombre}</h3>
                    <span className="shrink-0 text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      Nv. {prog.nivelActual}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{hab.resumen}</p>
                  <p className="text-[11px] font-semibold text-gray-700 mb-1.5">
                    {nivelMeta?.nombre ?? "—"}
                  </p>
                  <BarraXp pct={pct} label={`${nv?.xp ?? 0} / ${need} XP`} />
                  <p className="text-[10px] text-gray-400 mt-2">
                    {prog.xpTotal} XP total · {hab.niveles.length} niveles
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {habilidadesVisibles.length === 0 && (
          <p className="text-center text-gray-500 py-12">No hay habilidades en este filtro.</p>
        )}
      </div>
    </div>
  );
}
