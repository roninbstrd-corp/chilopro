"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { formatDateKey, useRutina } from "@/contexts/RutinaContext";
import { todosLosEjercicios } from "@/lib/ejercicios";

type Vista = "manana" | "semana" | "mes";

function startOfWeek(date: Date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function nombreEjercicio(id: number) {
  return todosLosEjercicios.find((e) => e.id === id)?.nombre ?? `Ejercicio #${id}`;
}

export default function SideShortcutPanel() {
  const { entradasParaFecha, entradasRango, items } = useRutina();
  const [abierto, setAbierto] = useState(false);
  const [vista, setVista] = useState<Vista>("manana");
  const [pinned, setPinned] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hoy = useMemo(() => new Date(), []);
  const manana = useMemo(() => addDays(hoy, 1), [hoy]);
  const mananaKey = formatDateKey(manana);

  const semanaInicio = useMemo(() => startOfWeek(hoy), [hoy]);
  const semanaFin = useMemo(() => addDays(semanaInicio, 6), [semanaInicio]);

  const entradasManana = entradasParaFecha(mananaKey);
  const entradasSemana = entradasRango(semanaInicio, semanaFin);

  const diasMes = useMemo(() => {
    const year = hoy.getFullYear();
    const month = hoy.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const days: Date[] = [];
    for (let d = 1; d <= last.getDate(); d++) {
      days.push(new Date(year, month, d));
    }
    const padStart = (first.getDay() + 6) % 7;
    return { days, padStart, month, year };
  }, [hoy]);

  const abrir = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAbierto(true);
  }, []);

  const cerrar = useCallback(() => {
    if (pinned) return;
    setAbierto(false);
  }, [pinned]);

  const programarCierre = useCallback(() => {
    if (pinned) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAbierto(false), 350);
  }, [pinned]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (!abierto || pinned) return;
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [abierto, pinned]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const renderEntradas = (entradas: ReturnType<typeof entradasParaFecha>) => {
    if (entradas.length === 0) {
      return (
        <p className="text-sm text-gray-500 italic">
          Sin entrenamientos programados. Agrégalos desde{" "}
          <Link href="/rutinas" className="text-primary hover:underline">
            Rutinas
          </Link>
          .
        </p>
      );
    }
    return (
      <ul className="space-y-2">
        {entradas.map((entry) => (
          <li key={entry.id} className="bg-white/80 rounded-lg p-2 border border-amber-200/60 shadow-sm">
            <p className="text-xs font-semibold text-secondary mb-1">
              {entry.titulo || "Entrenamiento"}
            </p>
            <ul className="text-xs text-gray-600 space-y-0.5">
              {entry.ejercicioIds.map((id) => (
                <li key={id}>• {nombreEjercicio(id)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      ref={panelRef}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-stretch"
      onMouseEnter={abrir}
      onMouseLeave={programarCierre}
    >
      {/* Post-it tab */}
      <button
        type="button"
        onClick={() => {
          setAbierto((o) => !o);
          if (abierto && pinned) setPinned(false);
        }}
        className={`relative flex flex-col items-center justify-center w-9 transition-all duration-300 ${
          abierto ? "rounded-l-md" : "rounded-l-lg"
        }`}
        style={{
          background: "linear-gradient(165deg, #FFE566 0%, #FFD93D 55%, #F5C518 100%)",
          boxShadow: "-3px 2px 10px rgba(0,0,0,0.18)",
          minHeight: abierto ? 120 : 88,
        }}
        title="Atajos y calendario"
        aria-label="Abrir panel de atajos"
      >
        <span className="text-lg leading-none mb-0.5">📅</span>
        <span
          className="text-[9px] font-bold text-amber-900/80 tracking-tight"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          ATAJOS
        </span>
        {items.length > 0 && (
          <span className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-primary animate-pulse" />
        )}
      </button>

      {/* Panel */}
      <div
        className={`bg-gradient-to-b from-amber-50 to-orange-50 border-l border-amber-200/80 shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
          abierto ? "w-[min(25vw,360px)] opacity-100" : "w-0 opacity-0 pointer-events-none"
        }`}
        style={{ maxHeight: "min(80vh, 560px)" }}
      >
        <div className="w-[min(25vw,360px)] h-full flex flex-col p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-secondary text-sm">Atajos rápidos</h3>
              <p className="text-[11px] text-gray-500">Tu calendario de entrenamiento</p>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setPinned((p) => !p)}
                className={`text-xs px-2 py-1 rounded-md transition ${
                  pinned
                    ? "bg-primary text-white"
                    : "bg-white/70 text-gray-600 hover:bg-white"
                }`}
                title={pinned ? "Desfijar panel" : "Fijar panel abierto"}
              >
                {pinned ? "📌" : "📍"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPinned(false);
                  setAbierto(false);
                }}
                className="text-xs px-2 py-1 rounded-md bg-white/70 text-gray-600 hover:bg-white transition"
                title="Ocultar"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex gap-1 mb-3">
            {(
              [
                ["manana", "Mañana"],
                ["semana", "Semana"],
                ["mes", "Mes"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setVista(key)}
                className={`flex-1 text-xs py-1.5 rounded-md font-semibold transition ${
                  vista === key
                    ? "bg-primary text-white"
                    : "bg-white/60 text-gray-600 hover:bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            {vista === "manana" && (
              <div>
                <p className="text-xs font-semibold text-gray-700 mb-2">
                  {manana.toLocaleDateString("es-MX", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </p>
                {renderEntradas(entradasManana)}
                {items.length > 0 && entradasManana.length === 0 && (
                  <p className="text-xs text-gray-500 mt-2">
                    Tienes {items.length} ejercicio(s) en tu rutina sin agendar.
                  </p>
                )}
              </div>
            )}

            {vista === "semana" && (
              <div className="space-y-2">
                {Array.from({ length: 7 }, (_, i) => addDays(semanaInicio, i)).map((dia) => {
                  const key = formatDateKey(dia);
                  const entradas = entradasParaFecha(key);
                  const esHoy = key === formatDateKey(hoy);
                  return (
                    <div
                      key={key}
                      className={`rounded-lg p-2 text-xs ${
                        esHoy ? "bg-primary/10 border border-primary/30" : "bg-white/60"
                      }`}
                    >
                      <p className="font-semibold text-secondary mb-1">
                        {dia.toLocaleDateString("es-MX", { weekday: "short", day: "numeric" })}
                        {esHoy && <span className="text-primary ml-1">(hoy)</span>}
                      </p>
                      {entradas.length === 0 ? (
                        <p className="text-gray-400">—</p>
                      ) : (
                        entradas.map((e) => (
                          <p key={e.id} className="text-gray-600 truncate">
                            {e.ejercicioIds.length} ejercicio(s)
                          </p>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {vista === "mes" && (
              <div>
                <p className="text-xs font-semibold text-center text-gray-700 mb-2 capitalize">
                  {diasMes.days[0]?.toLocaleDateString("es-MX", { month: "long", year: "numeric" })}
                </p>
                <div className="grid grid-cols-7 gap-0.5 text-[10px] text-center text-gray-500 mb-1">
                  {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-0.5">
                  {Array.from({ length: diasMes.padStart }).map((_, i) => (
                    <span key={`pad-${i}`} />
                  ))}
                  {diasMes.days.map((dia) => {
                    const key = formatDateKey(dia);
                    const tiene = entradasParaFecha(key).length > 0;
                    const esHoy = key === formatDateKey(hoy);
                    return (
                      <div
                        key={key}
                        className={`aspect-square flex flex-col items-center justify-center rounded text-[10px] ${
                          esHoy
                            ? "bg-primary text-white font-bold"
                            : tiene
                            ? "bg-amber-200 text-amber-900 font-semibold"
                            : "bg-white/50 text-gray-600"
                        }`}
                      >
                        {dia.getDate()}
                        {tiene && !esHoy && <span className="w-1 h-1 rounded-full bg-primary mt-0.5" />}
                      </div>
                    );
                  })}
                </div>
                {entradasSemana.length > 0 && (
                  <p className="text-[10px] text-gray-500 mt-2 text-center">
                    {entradasSemana.length} sesión(es) esta semana
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-amber-200/60 space-y-1">
            <Link
              href="/rutinas"
              className="block text-center text-xs font-semibold bg-primary hover:bg-primary-dark text-white py-2 rounded-lg transition"
            >
              Ver mi rutina ({items.length})
            </Link>
            <Link
              href="/ejercicios"
              className="block text-center text-xs text-primary hover:underline"
            >
              + Agregar ejercicios
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
