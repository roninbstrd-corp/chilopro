"use client";

import { useState } from "react";
import Link from "next/link";

interface EjerciciosModalProps {
  categoria: string;
  ejercicios: any[];
  onClose: () => void;
}

export default function EjerciciosModal({ categoria, ejercicios, onClose }: EjerciciosModalProps) {
  const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState<string | null>(null);

  // Subcategorías por categoría principal
  const subcategorias: Record<string, string[]> = {
    Pecho: ["Normal", "Inclinado", "Declinado", "Con Mancuernas", "Flexiones"],
    Espalda: ["Dorsales", "Romboides", "Trapecio", "Remo", "Jalones"],
    Piernas: ["Cuádriceps", "Glúteos", "Femoral", "Pantorrillas", "Sentadillas"],
    Brazos: ["Bíceps", "Tríceps", "Antebrazo", "Hombros", "Completo"],
    Core: ["Abdominales", "Oblicuos", "Inferior", "Superior", "Completo"],
    Cardio: ["Alta Intensidad", "Moderado", "Bajo Impacto", "Intervalos", "Resistencia"],
  };

  const subcategoriasDisponibles = subcategorias[categoria] || [];

  // Filtrar ejercicios por subcategoría
  const ejerciciosFiltrados = subcategoriaSeleccionada
    ? ejercicios.filter((ej) => {
        // Primero verifica si tiene subcategoría definida
        if (ej.subcategoria) {
          return ej.subcategoria.toLowerCase() === subcategoriaSeleccionada.toLowerCase();
        }
        // Si no, busca en músculos trabajados o nombre
        const musculosStr = ej.musculos?.join(" ").toLowerCase() || "";
        const nombreStr = ej.nombre?.toLowerCase() || "";
        const subcatLower = subcategoriaSeleccionada.toLowerCase();
        
        return musculosStr.includes(subcatLower) || 
               nombreStr.includes(subcatLower);
      })
    : ejercicios;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">💪 Ejercicios de {categoria}</h2>
            <p className="text-orange-100">
              {ejercicios.length} ejercicio{ejercicios.length > 1 ? "s" : ""} disponible{ejercicios.length > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition"
          >
            ×
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Subcategorías */}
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

          {/* Grid de Ejercicios */}
          {ejerciciosFiltrados.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ejerciciosFiltrados.map((ejercicio) => (
                <Link
                  key={ejercicio.id}
                  href={`/ejercicios/${ejercicio.id}`}
                  onClick={onClose}
                  className="bg-gray-50 rounded-xl p-4 hover:shadow-lg transition border-2 border-transparent hover:border-primary"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">💪</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-secondary text-lg">{ejercicio.nombre}</h4>
                      <p className="text-sm text-gray-600">{ejercicio.categoria}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      ejercicio.nivel === "Principiante" ? "bg-green-100 text-green-700" :
                      ejercicio.nivel === "Intermedio" ? "bg-yellow-100 text-yellow-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {ejercicio.nivel}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {ejercicio.musculos?.slice(0, 2).map((musculo: string, idx: number) => (
                      <span key={idx} className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                        {musculo}
                      </span>
                    ))}
                  </div>
                  <div className="text-primary font-semibold text-sm">Ver detalles →</div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-600 text-lg">
                No hay ejercicios en esta subcategoría
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end">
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
