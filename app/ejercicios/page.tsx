"use client";

import Link from "next/link";
import { useState } from "react";

export default function EjerciciosPage() {
  const categorias = ["Pecho", "Espalda", "Piernas", "Brazos", "Core", "Cardio"];
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string | null>(null);
  
  const todosLosEjercicios = [
    // Pecho
    {
      id: 1,
      nombre: "Press de Banca",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
    },
    {
      id: 5,
      nombre: "Flexiones",
      categoria: "Pecho",
      nivel: "Principiante",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides"],
    },
    {
      id: 6,
      nombre: "Aperturas con Mancuernas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Deltoides anterior"],
    },
    // Espalda
    {
      id: 3,
      nombre: "Dominadas",
      categoria: "Espalda",
      nivel: "Avanzado",
      musculos: ["Dorsales", "Bíceps", "Romboides"],
    },
    {
      id: 7,
      nombre: "Remo con Barra",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Romboides", "Trapecio"],
    },
    {
      id: 8,
      nombre: "Jalones al Pecho",
      categoria: "Espalda",
      nivel: "Principiante",
      musculos: ["Dorsales", "Bíceps"],
    },
    // Piernas
    {
      id: 2,
      nombre: "Sentadillas",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
    },
    {
      id: 9,
      nombre: "Prensa de Piernas",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Cuádriceps", "Glúteos"],
    },
    {
      id: 10,
      nombre: "Zancadas",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
    },
    // Brazos
    {
      id: 11,
      nombre: "Curl de Bíceps",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Bíceps", "Antebrazo"],
    },
    {
      id: 12,
      nombre: "Tríceps en Polea",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Tríceps", "Deltoides posterior"],
    },
    {
      id: 13,
      nombre: "Martillo con Mancuernas",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Bíceps", "Antebrazo"],
    },
    // Core
    {
      id: 4,
      nombre: "Plancha",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core", "Hombros"],
    },
    {
      id: 14,
      nombre: "Abdominales",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core"],
    },
    {
      id: 15,
      nombre: "Mountain Climbers",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales", "Core", "Deltoides"],
    },
    // Cardio
    {
      id: 16,
      nombre: "Burpees",
      categoria: "Cardio",
      nivel: "Intermedio",
      musculos: ["Todo el cuerpo", "Cardiovascular"],
    },
    {
      id: 17,
      nombre: "Saltos de Tijera",
      categoria: "Cardio",
      nivel: "Principiante",
      musculos: ["Piernas", "Cardiovascular"],
    },
    {
      id: 18,
      nombre: "Correr en el Lugar",
      categoria: "Cardio",
      nivel: "Principiante",
      musculos: ["Piernas", "Cardiovascular"],
    },
  ];

  // Filtrar ejercicios por categoría seleccionada
  const ejercicios = categoriaSeleccionada
    ? todosLosEjercicios.filter((ej) => ej.categoria.toLowerCase() === categoriaSeleccionada.toLowerCase())
    : todosLosEjercicios;

  return (
    <div className="py-12 px-4 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-secondary">
          Biblioteca de <span className="text-primary">Ejercicios Pro</span>
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Explora cientos de ejercicios con videos, GIFs, imágenes y descripciones detalladas
        </p>

        {/* Categorías */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setCategoriaSeleccionada(null)}
            className={`px-6 py-2 rounded-full border-2 transition font-semibold ${
              categoriaSeleccionada === null
                ? "bg-primary text-white border-primary"
                : "bg-white hover:bg-primary hover:text-white border-gray-300 hover:border-primary"
            }`}
          >
            Todos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaSeleccionada(cat)}
              className={`px-6 py-2 rounded-full border-2 transition font-semibold ${
                categoriaSeleccionada === cat
                  ? "bg-primary text-white border-primary"
                  : "bg-white hover:bg-primary hover:text-white border-gray-300 hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Mostrar resultados filtrados */}
        {categoriaSeleccionada && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-primary font-semibold">
              {ejercicios.length > 0
                ? `Mostrando ${ejercicios.length} ejercicio${ejercicios.length > 1 ? "s" : ""} de ${categoriaSeleccionada}`
                : `No hay ejercicios en la categoría ${categoriaSeleccionada}`}
            </p>
          </div>
        )}

        {/* Ejercicios Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ejercicios.map((ejercicio) => (
            <div
              key={ejercicio.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <span className="text-6xl">💪</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-secondary">{ejercicio.nombre}</h3>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    ejercicio.nivel === "Principiante" ? "bg-green-100 text-green-700" :
                    ejercicio.nivel === "Intermedio" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {ejercicio.nivel}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">📁 {ejercicio.categoria}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Músculos trabajados:</p>
                  <div className="flex flex-wrap gap-2">
                    {ejercicio.musculos.map((musculo, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                      >
                        {musculo}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/ejercicios/${ejercicio.id}`}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition text-sm text-center"
                  >
                    Ver Detalles
                  </Link>
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition">
                    💾
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-secondary">
            ¿Cómo funciona la biblioteca?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl mb-2">🎥</div>
              <h3 className="font-bold mb-2">Videos HD</h3>
              <p className="text-gray-600 text-sm">
                Tutoriales completos con explicaciones paso a paso
              </p>
            </div>
            <div>
              <div className="text-4xl mb-2">🖼️</div>
              <h3 className="font-bold mb-2">GIFs Animados</h3>
              <p className="text-gray-600 text-sm">
                Visualiza la forma correcta en movimiento
              </p>
            </div>
            <div>
              <div className="text-4xl mb-2">📝</div>
              <h3 className="font-bold mb-2">Descripciones Pro</h3>
              <p className="text-gray-600 text-sm">
                Información técnica detallada y anatomía
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
