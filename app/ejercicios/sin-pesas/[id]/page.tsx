"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  GRUPOS_SIN_PESAS,
  calcularXp,
  getHabilidad,
  getProgresoHabilidad,
  porcentajeHaciaSiguiente,
  registrarSesion,
  type Esfuerzo,
  type ProgresoHabilidad,
} from "@/lib/sin-pesas";

export default function HabilidadSinPesasPage() {
  const params = useParams();
  const id = params?.id as string;
  const hab = useMemo(() => getHabilidad(id), [id]);

  const [progreso, setProgreso] = useState<ProgresoHabilidad | null>(null);
  const [nivelSel, setNivelSel] = useState(1);
  const [series, setSeries] = useState(3);
  const [reps, setReps] = useState(10);
  const [esfuerzo, setEsfuerzo] = useState<Esfuerzo>(3);
  const [notas, setNotas] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  const refrescar = useCallback(() => {
    if (!id) return;
    const p = getProgresoHabilidad(id);
    setProgreso(p);
    setNivelSel((prev) => {
      const unlocked = p.niveles[prev]?.desbloqueado;
      return unlocked ? prev : p.nivelActual;
    });
  }, [id]);

  useEffect(() => {
    refrescar();
  }, [refrescar]);

  if (!hab) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-4xl mb-3">🤔</p>
          <h1 className="text-xl font-bold text-secondary mb-2">Habilidad no encontrada</h1>
          <Link href="/ejercicios/sin-pesas" className="text-primary font-semibold">
            Volver a sin pesas
          </Link>
        </div>
      </div>
    );
  }

  const grupo = GRUPOS_SIN_PESAS.find((g) => g.id === hab.grupo);
  const nivelMeta = hab.niveles.find((n) => n.nivel === nivelSel);
  const nv = progreso?.niveles[nivelSel];
  const hacia = porcentajeHaciaSiguiente(hab.id, nivelSel);
  const xpEstimada =
    nivelMeta != null ? calcularXp(nivelMeta.xpPorSerie, series, esfuerzo) : 0;

  const guardar = () => {
    if (!nivelMeta || !nv?.desbloqueado) return;
    setGuardando(true);
    try {
      const result = registrarSesion({
        habilidadId: hab.id,
        nivel: nivelSel,
        series,
        repsOSegundos: reps,
        esfuerzoPercibido: esfuerzo,
        notas: notas.trim() || undefined,
      });
      setProgreso(result.progreso);
      if (result.desbloqueo) {
        setToast(
          `+${result.xpGanada} XP · ¡Nivel ${result.desbloqueo} desbloqueado!`
        );
        setNivelSel(result.desbloqueo);
      } else if (hacia.listo || result.progreso.niveles[nivelSel]?.completado) {
        setToast(`+${result.xpGanada} XP · Nivel listo para avanzar`);
      } else {
        setToast(`+${result.xpGanada} XP ganados`);
      }
      setNotas("");
      setTimeout(() => setToast(null), 3500);
    } catch (e) {
      setToast(e instanceof Error ? e.message : "Error al guardar");
      setTimeout(() => setToast(null), 3000);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-orange-50/30 to-stone-100 pb-16">
      <div className={`bg-gradient-to-br ${grupo?.color ?? "from-orange-500 to-amber-600"} text-white px-4 pt-8 pb-12`}>
        <div className="max-w-4xl mx-auto">
          <Link
            href="/ejercicios/sin-pesas"
            className="text-sm text-white/80 hover:text-white mb-4 inline-block"
          >
            ← Sin pesas
          </Link>
          <div className="flex items-start gap-4">
            <span className="text-5xl">{hab.emoji}</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/70">
                {grupo?.label}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{hab.nombre}</h1>
              <p className="text-white/90 text-sm max-w-xl">{hab.resumen}</p>
              {progreso && (
                <p className="mt-3 text-sm font-semibold bg-black/20 inline-block px-3 py-1 rounded-full">
                  {progreso.xpTotal} XP · Nivel actual {progreso.nivelActual}/
                  {hab.niveles.length}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-6">
        {/* Path de niveles */}
        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-5 mb-6">
          <h2 className="font-bold text-secondary mb-4">Camino de niveles</h2>
          <div className="space-y-3">
            {hab.niveles.map((n, idx) => {
              const estado = progreso?.niveles[n.nivel];
              const locked = !estado?.desbloqueado;
              const active = nivelSel === n.nivel;
              const done = estado?.completado;
              return (
                <button
                  key={n.nivel}
                  type="button"
                  disabled={locked}
                  onClick={() => setNivelSel(n.nivel)}
                  className={`w-full text-left rounded-xl border-2 p-4 transition ${
                    locked
                      ? "opacity-45 border-stone-100 bg-stone-50 cursor-not-allowed"
                      : active
                      ? "border-primary bg-orange-50 shadow-sm"
                      : done
                      ? "border-emerald-200 bg-emerald-50/50 hover:border-emerald-400"
                      : "border-stone-200 hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        done
                          ? "bg-emerald-500 text-white"
                          : locked
                          ? "bg-stone-300 text-stone-600"
                          : active
                          ? "bg-primary text-white"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {locked ? "🔒" : done ? "✓" : n.nivel}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <p className="font-bold text-secondary text-sm">{n.nombre}</p>
                        <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded">
                          {"⚡".repeat(n.esfuerzo)}
                        </span>
                        {n.equipo && (
                          <span className="text-[10px] bg-sky-50 text-sky-800 px-1.5 py-0.5 rounded">
                            {n.equipo}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">{n.descripcion}</p>
                      {!locked && estado && (
                        <div className="mt-2">
                          <div className="h-1.5 rounded-full bg-stone-200 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round(
                                    (estado.xp /
                                      (hab.niveles[idx + 1]?.xpParaDesbloquear ||
                                        n.xpPorSerie * 8)) *
                                      100
                                  )
                                )}%`,
                              }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">
                            {estado.xp} XP · {estado.sesiones} sesiones
                            {done ? " · Completado" : ""}
                          </p>
                        </div>
                      )}
                      {locked && (
                        <p className="text-[10px] text-gray-500 mt-1">
                          Necesitas {n.xpParaDesbloquear} XP en el nivel anterior
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle + registrar */}
        {nivelMeta && nv?.desbloqueado && (
          <div className="grid md:grid-cols-5 gap-5">
            <div className="md:col-span-3 bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-secondary mb-1">{nivelMeta.nombre}</h2>
              <p className="text-sm text-gray-600 mb-4">{nivelMeta.descripcion}</p>
              <p className="text-sm font-semibold text-secondary mb-1">
                Meta sugerida:{" "}
                <span className="text-primary">{nivelMeta.meta}</span>
              </p>
              <ul className="mt-3 space-y-1.5 mb-4">
                {nivelMeta.tips.map((t) => (
                  <li key={t} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-primary">✓</span> {t}
                  </li>
                ))}
              </ul>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                <p className="text-xs font-bold text-amber-900 mb-1">
                  ¿Listo para el siguiente nivel?
                </p>
                <div className="h-2.5 rounded-full bg-amber-100 overflow-hidden mb-1.5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
                    style={{ width: `${hacia.pct}%` }}
                  />
                </div>
                <p className="text-xs text-amber-900/80">
                  {hacia.xpNecesaria > 0
                    ? `${hacia.xpActual} / ${hacia.xpNecesaria} XP (${hacia.pct}%)`
                    : "Máximo nivel de esta habilidad"}
                  {hacia.listo && hacia.xpNecesaria > 0
                    ? " · ¡Puedes avanzar!"
                    : ""}
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
              <h3 className="font-bold text-secondary mb-4">Registrar sesión</h3>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Series
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={series}
                onChange={(e) => setSeries(Number(e.target.value) || 1)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 mb-3 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Reps o segundos (mejor marca)
              </label>
              <input
                type="number"
                min={1}
                max={999}
                value={reps}
                onChange={(e) => setReps(Number(e.target.value) || 1)}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 mb-3 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-2">
                Esfuerzo percibido
              </label>
              <div className="flex gap-1.5 mb-1">
                {([1, 2, 3, 4, 5] as Esfuerzo[]).map((e) => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => setEsfuerzo(e)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                      esfuerzo === e
                        ? "bg-primary text-white border-primary"
                        : "bg-stone-50 border-stone-200 text-gray-600"
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-500 mb-3">
                1 = fácil · 5 = máximo esfuerzo (más XP)
              </p>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Notas (opcional)
              </label>
              <textarea
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                rows={2}
                className="w-full border border-stone-300 rounded-lg px-3 py-2 mb-4 text-sm resize-none"
                placeholder="Ej: casi caigo en el hold…"
              />
              <p className="text-sm text-center font-semibold text-orange-700 mb-3">
                ≈ +{xpEstimada} XP
              </p>
              <button
                type="button"
                disabled={guardando}
                onClick={guardar}
                className="w-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-white py-3 rounded-xl font-bold transition"
              >
                {guardando ? "Guardando…" : "Completar y ganar XP"}
              </button>
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-secondary text-white px-5 py-3 rounded-xl shadow-xl text-sm font-semibold animate-pulse">
          {toast}
        </div>
      )}
    </div>
  );
}
