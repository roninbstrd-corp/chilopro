"use client";

import { useEffect, useState } from "react";
import {
  SECUENCIAS_POSE,
  ZONA_GRID,
  type SecuenciaPose,
  type ZonaDDR,
} from "@/lib/photo-time/pose-guides";

interface PoseTipsModalProps {
  onClose: () => void;
  categoria?: string;
}

export default function PoseTipsModal({ onClose, categoria }: PoseTipsModalProps) {
  const inicial = SECUENCIAS_POSE.find((s) =>
    categoria?.toLowerCase().includes("espalda")
      ? s.id === "espalda-lats"
      : categoria?.toLowerCase().includes("brazo")
      ? s.id === "lateral-triceps"
      : s.id === "frontal-biceps"
  ) ?? SECUENCIAS_POSE[0];

  const [secuencia, setSecuencia] = useState<SecuenciaPose>(inicial);
  const [pasoIdx, setPasoIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const paso = secuencia.pasos[pasoIdx];
  const zonaActiva: ZonaDDR = paso?.zona ?? "center";

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setPasoIdx((i) => (i + 1 >= secuencia.pasos.length ? 0 : i + 1));
    }, 2200);
    return () => clearInterval(id);
  }, [autoPlay, secuencia.pasos.length]);

  const cambiarSecuencia = (s: SecuenciaPose) => {
    setSecuencia(s);
    setPasoIdx(0);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90] flex items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[min(92vh,640px)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-3 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-sm font-bold">Pose Tips · Modo DDR</h2>
            <p className="text-[10px] text-white/80">Sigue las flechas como en Dance Dance Revolution</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/90 hover:text-white text-lg w-7 h-7 rounded-full hover:bg-white/20"
          >
            ×
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1 min-h-0">
          <div className="flex gap-1 flex-wrap mb-3">
            {SECUENCIAS_POSE.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => cambiarSecuencia(s)}
                className={`text-[10px] px-2 py-1 rounded-full font-semibold transition ${
                  secuencia.id === s.id
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {s.emoji} {s.nombre.split("·")[0].trim()}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-600 mb-3">{secuencia.descripcion}</p>

          {/* Tablero DDR 3×3 */}
          <div className="relative bg-slate-900 rounded-xl p-3 mb-4 aspect-square max-w-[280px] mx-auto">
            <div className="grid grid-cols-3 grid-rows-3 gap-2 h-full">
              {(Object.keys(ZONA_GRID) as ZonaDDR[]).map((z) => {
                const activa = z === zonaActiva;
                return (
                  <div
                    key={z}
                    className={`rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                      activa
                        ? "bg-primary border-primary scale-105 shadow-lg shadow-primary/40"
                        : "bg-slate-800 border-slate-700 opacity-50"
                    } ${ZONA_GRID[z]}`}
                  >
                    {activa && (
                      <span className="text-2xl font-black text-white animate-pulse">
                        {paso?.flecha ?? "●"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="absolute bottom-2 left-0 right-0 text-center">
              <span className="text-[10px] text-slate-400 font-mono">
                BEAT {paso?.beat ?? pasoIdx + 1} / {secuencia.pasos.length}
              </span>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-center mb-4 min-h-[72px] flex flex-col justify-center">
            <p className="text-3xl font-black text-indigo-600 mb-1">{paso?.flecha}</p>
            <p className="text-sm font-semibold text-secondary leading-snug">{paso?.texto}</p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPasoIdx((i) => Math.max(0, i - 1))}
              disabled={pasoIdx === 0}
              className="flex-1 py-2 rounded-lg bg-gray-100 text-sm font-semibold disabled:opacity-40"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((a) => !a)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                autoPlay ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              {autoPlay ? "⏸" : "▶"}
            </button>
            <button
              type="button"
              onClick={() =>
                setPasoIdx((i) => Math.min(secuencia.pasos.length - 1, i + 1))
              }
              disabled={pasoIdx >= secuencia.pasos.length - 1}
              className="flex-1 py-2 rounded-lg bg-gray-100 text-sm font-semibold disabled:opacity-40"
            >
              Siguiente →
            </button>
          </div>
        </div>

        <div className="shrink-0 border-t px-4 py-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm"
          >
            Listo — a posar
          </button>
        </div>
      </div>
    </div>
  );
}
