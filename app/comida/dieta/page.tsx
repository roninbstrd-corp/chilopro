"use client";

import { useEffect, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import {
  COMPARATIVA_5000,
  DIETAS,
  getDietaActiva,
  setDietaActiva,
} from "@/lib/comida";

export default function DietaPage() {
  const [activa, setActiva] = useState<string | null>(null);
  const [usarFotosPropias, setUsarFotosPropias] = useState(false);
  const [fotos, setFotos] = useState<
    { id: string; label: string; propia: boolean; emoji: string }[]
  >([
    { id: "c1", label: "Semana 1 · comunidad", propia: false, emoji: "📸" },
    { id: "c2", label: "Semana 4 · comunidad", propia: false, emoji: "✨" },
  ]);

  useEffect(() => {
    setActiva(getDietaActiva());
  }, []);

  const elegir = (id: string) => {
    setDietaActiva(id);
    setActiva(id);
  };

  const aceptarFotos = () => {
    setUsarFotosPropias(true);
    setFotos((f) => [
      { id: "m1", label: "Tu foto · día 1 (Photo Time)", propia: true, emoji: "🪞" },
      { id: "m2", label: "Tu foto · semana 5", propia: true, emoji: "🔥" },
      ...f,
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Dieta</h1>
        <p className="text-sm text-gray-600 mb-4">
          Un poco más estricto, con claridad. Elige un plan y síguelo con fotos de progreso.
        </p>
        <ComidaNav />

        {/* Banner comparativa */}
        <div className="mb-8 rounded-2xl overflow-hidden border border-amber-200 bg-gradient-to-r from-amber-100 via-orange-50 to-lime-50 p-5 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-1">
            Diferencia entre alimentos
          </p>
          <h2 className="text-lg font-bold text-secondary mb-3">{COMPARATIVA_5000.titulo}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {COMPARATIVA_5000.items.map((it) => (
              <div key={it.nombre} className="bg-white/80 rounded-xl p-3 border border-white">
                <p className="font-semibold text-sm text-secondary">
                  {it.emoji} {it.nombre}
                </p>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">{it.efecto}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-amber-900/70 mt-3">
            Misma energía en el papel, distinta experiencia en el cuerpo. Prioriza saciedad y
            nutrientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {DIETAS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => elegir(d.id)}
              className={`text-left bg-white rounded-2xl border-2 p-5 transition ${
                activa === d.id
                  ? "border-primary shadow-md"
                  : "border-stone-200 hover:border-primary/40"
              }`}
            >
              <span className="text-3xl">{d.emoji}</span>
              <h3 className="font-bold text-secondary mt-2">{d.nombre}</h3>
              <p className="text-[10px] font-bold text-primary uppercase mt-1">{d.enfoque}</p>
              <p className="text-sm text-gray-600 mt-2">{d.descripcion}</p>
              <p className="text-xs font-semibold mt-3 text-secondary">
                ≈ {d.kcalDia} kcal/día · {d.estricto ? "Estricto" : "Flexible"}
              </p>
              <div className="flex flex-wrap gap-1 mt-2">
                {d.alimentosClave.map((a) => (
                  <span
                    key={a}
                    className="text-[10px] bg-stone-100 text-gray-700 px-2 py-0.5 rounded-full"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-bold text-secondary">Fotos de progreso</h2>
            {!usarFotosPropias && (
              <button
                type="button"
                onClick={aceptarFotos}
                className="text-xs font-bold bg-primary text-white px-3 py-2 rounded-xl"
              >
                Usar mis fotos de Photo Time
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {fotos.map((f) => (
              <div
                key={f.id}
                className="aspect-[3/4] rounded-xl bg-gradient-to-br from-stone-200 to-stone-300 flex flex-col items-center justify-center p-3 text-center"
              >
                <span className="text-3xl mb-2">{f.emoji}</span>
                <p className="text-[10px] font-semibold text-secondary">{f.label}</p>
                {f.propia && (
                  <span className="text-[9px] mt-1 text-primary font-bold">Tuya</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
