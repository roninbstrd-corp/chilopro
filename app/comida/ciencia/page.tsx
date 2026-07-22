"use client";

import { useEffect, useMemo, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import {
  CIENCIA_ARTICULOS,
  getCienciaTags,
  setCienciaTags,
} from "@/lib/comida";

const TAGS_DISPONIBLES = [
  "proteina",
  "saciedad",
  "hormonas",
  "glp1",
  "creatina",
  "aminoacidos",
  "fuerza",
  "fibra",
  "volumen",
  "ayuno",
  "metabolismo",
  "horario",
  "cannabis",
  "apetito",
  "densidad",
  "calidad",
  "kcal",
];

export default function CienciaPage() {
  const [interes, setInteres] = useState<string[]>([]);

  useEffect(() => {
    setInteres(getCienciaTags());
  }, []);

  const toggle = (tag: string) => {
    const next = interes.includes(tag)
      ? interes.filter((t) => t !== tag)
      : [...interes, tag];
    setInteres(next);
    setCienciaTags(next);
  };

  const filtrados = useMemo(() => {
    if (interes.length === 0) return CIENCIA_ARTICULOS;
    return CIENCIA_ARTICULOS.filter((a) =>
      a.tags.some((t) => interes.includes(t))
    );
  }, [interes]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/40 to-stone-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Ciencia</h1>
        <p className="text-sm text-gray-600 mb-4">
          Datos reales y claros. Elige qué te interesa: se filtran los artículos para ti.
        </p>
        <ComidaNav />

        <div className="bg-white border rounded-2xl p-4 mb-6 shadow-sm">
          <p className="text-xs font-bold text-gray-500 mb-2 uppercase">
            Temas que me interesan
          </p>
          <div className="flex flex-wrap gap-1.5">
            {TAGS_DISPONIBLES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggle(t)}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  interes.includes(t)
                    ? "bg-secondary text-white border-secondary"
                    : "bg-stone-50 border-stone-200 text-gray-600"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtrados.map((a) => (
            <article
              key={a.id}
              className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm"
            >
              <p className="text-[10px] text-gray-400 font-semibold mb-1">
                Act. {a.actualizado}
              </p>
              <h2 className="text-lg font-bold text-secondary mb-2">{a.titulo}</h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">{a.resumen}</p>
              <ul className="space-y-1.5 mb-3">
                {a.puntosClave.map((p) => (
                  <li key={p} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-primary shrink-0">•</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1 mb-2">
                {a.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[9px] bg-stone-100 text-gray-600 px-2 py-0.5 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 italic">{a.fuente}</p>
            </article>
          ))}
          {filtrados.length === 0 && (
            <p className="text-center text-gray-500 py-10 text-sm">
              Ningún artículo coincide. Elige más temas arriba.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
