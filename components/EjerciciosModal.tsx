"use client";

import { useState } from "react";
import Link from "next/link";
import EjercicioRutinaControls from "@/components/EjercicioRutinaControls";
import RutinaCountBadge from "@/components/RutinaCountBadge";
import { useRutina } from "@/contexts/RutinaContext";
import type { EjercicioResumen } from "@/lib/ejercicios-types";

interface EjerciciosModalProps {
  categoria: string;
  ejercicios: EjercicioResumen[];
  onClose: () => void;
}

export default function EjerciciosModal({ categoria, ejercicios, onClose }: EjerciciosModalProps) {
  const { getCantidad } = useRutina();
  const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState<string | null>(null);

  const subcategorias: Record<string, string[]> = {
    Pecho: ["Normal", "Inclinado", "Declinado", "Con Mancuernas", "Flexiones"],
    Espalda: ["Dorsales", "Romboides", "Trapecio", "Remo", "Jalones"],
    Piernas: ["Cuádriceps", "Glúteos", "Femoral", "Pantorrillas", "Sentadillas"],
    Brazos: ["Bíceps", "Tríceps", "Antebrazo", "Hombros", "Completo"],
    Core: ["Abdominales", "Oblicuos", "Inferior", "Superior", "Completo"],
    Cardio: ["Alta Intensidad", "Moderado", "Bajo Impacto", "Intervalos", "Resistencia"],
  };

  const subcategoriasDisponibles = subcategorias[categoria] || [];

  const ejerciciosFiltrados = subcategoriaSeleccionada
    ? ejercicios.filter((ej) => {
        if (ej.subcategoria) {
          return ej.subcategoria.toLowerCase() === subcategoriaSeleccionada.toLowerCase();
        }
        const musculosStr = ej.musculos?.join(" ").toLowerCase() || "";
        const nombreStr = ej.nombre?.toLowerCase() || "";
        const subcatLower = subcategoriaSeleccionada.toLowerCase();
        return musculosStr.includes(subcatLower) || nombreStr.includes(subcatLower);
      })
    : ejercicios;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">💪 Ejercicios de {categoria}</h2>
            <p className="text-orange-100">
              {ejercicios.length} ejercicio{ejercicios.length > 1 ? "s" : ""} · un ejercicio por
              rutina con <span className="font-semibold">+ / −</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {subcategoriasDisponibles.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-secondary mb-3">Filtrar por tipo:</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSubcategoriaSeleccionada(null)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    subcategoriaSeleccionada === null
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Todos
                </button>
                {subcategoriasDisponibles.map((subcat) => (
                  <button
                    key={subcat}
                    onClick={() => setSubcategoriaSeleccionada(subcat)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      subcategoriaSeleccionada === subcat
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {subcat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {ejerciciosFiltrados.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ejerciciosFiltrados.map((ejercicio) => {
                const enRutina = getCantidad(ejercicio.id) > 0;
                return (
                  <div
                    key={ejercicio.id}
                    className={`relative bg-gray-50 rounded-xl p-3 pt-9 transition border-2 ${
                      enRutina
                        ? "border-primary/30 shadow-md"
                        : "border-transparent hover:border-primary hover:shadow-lg"
                    }`}
                  >
                    <div className="absolute top-2.5 left-2.5 z-10">
                      <EjercicioRutinaControls ejercicioId={ejercicio.id} />
                    </div>
                    {enRutina && (
                      <div className="absolute top-2.5 right-2.5 z-10">
                        <RutinaCountBadge count={1} />
                      </div>
                    )}

                    <h4 className="font-bold text-secondary text-sm leading-snug mb-2 pr-1">
                      {ejercicio.nombre}
                    </h4>

                    <Link href={`/ejercicios/${ejercicio.id}`} onClick={onClose} className="block">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-2xl shrink-0">💪</span>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-semibold shrink-0 ${
                            ejercicio.nivel === "Principiante"
                              ? "bg-green-100 text-green-700"
                              : ejercicio.nivel === "Intermedio"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {ejercicio.nivel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {ejercicio.musculos?.slice(0, 2).map((musculo, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded"
                          >
                            {musculo}
                          </span>
                        ))}
                      </div>
                      <div className="text-primary font-semibold text-xs">Ver detalles →</div>
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-600 text-lg">No hay ejercicios en esta subcategoría</p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-between items-center">
          <Link
            href="/rutinas"
            onClick={onClose}
            className="text-primary font-semibold text-sm hover:underline"
          >
            Ver mi rutina →
          </Link>
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
