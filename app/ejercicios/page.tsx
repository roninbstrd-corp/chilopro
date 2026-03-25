"use client";

import Link from "next/link";
import { useState } from "react";
import EjerciciosModal from "@/components/EjerciciosModal";

export default function EjerciciosPage() {
  const categorias = ["Pecho", "Espalda", "Piernas", "Brazos", "Core", "Cardio"];
  const [categoriaModal, setCategoriaModal] = useState<string | null>(null);
  
  const todosLosEjercicios = [
    // Pecho
    // PECHO - Normal
    {
      id: 1,
      nombre: "Press de Banca",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
      subcategoria: "Normal",
    },
    {
      id: 25,
      nombre: "Press de Banca con Barra",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
      subcategoria: "Normal",
    },
    {
      id: 26,
      nombre: "Press de Banca con Mancuernas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
      subcategoria: "Normal",
    },
    // PECHO - Inclinado
    {
      id: 19,
      nombre: "Press de Banca Inclinado",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral superior", "Tríceps", "Deltoides anterior"],
      subcategoria: "Inclinado",
    },
    {
      id: 27,
      nombre: "Press Inclinado con Mancuernas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral superior", "Tríceps", "Deltoides anterior"],
      subcategoria: "Inclinado",
    },
    {
      id: 28,
      nombre: "Press Inclinado con Barra",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral superior", "Tríceps"],
      subcategoria: "Inclinado",
    },
    // PECHO - Declinado
    {
      id: 20,
      nombre: "Press de Banca Declinado",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral inferior", "Tríceps"],
      subcategoria: "Declinado",
    },
    {
      id: 29,
      nombre: "Press Declinado con Mancuernas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral inferior", "Tríceps"],
      subcategoria: "Declinado",
    },
    // PECHO - Con Mancuernas
    {
      id: 6,
      nombre: "Aperturas con Mancuernas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Deltoides anterior"],
      subcategoria: "Con Mancuernas",
    },
    {
      id: 30,
      nombre: "Cruces de Polea",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Deltoides anterior"],
      subcategoria: "Con Mancuernas",
    },
    {
      id: 31,
      nombre: "Pullover con Mancuerna",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Dorsales", "Tríceps"],
      subcategoria: "Con Mancuernas",
    },
    // PECHO - Flexiones
    {
      id: 5,
      nombre: "Flexiones",
      categoria: "Pecho",
      nivel: "Principiante",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides"],
      subcategoria: "Flexiones",
    },
    {
      id: 32,
      nombre: "Flexiones Inclinadas",
      categoria: "Pecho",
      nivel: "Principiante",
      musculos: ["Pectoral superior", "Tríceps"],
      subcategoria: "Flexiones",
    },
    {
      id: 33,
      nombre: "Flexiones Declinadas",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral superior", "Tríceps", "Deltoides"],
      subcategoria: "Flexiones",
    },
    {
      id: 34,
      nombre: "Flexiones con Palmadas",
      categoria: "Pecho",
      nivel: "Avanzado",
      musculos: ["Pectoral mayor", "Tríceps", "Core"],
      subcategoria: "Flexiones",
    },
    // ESPALDA - Dorsales
    {
      id: 3,
      nombre: "Dominadas",
      categoria: "Espalda",
      nivel: "Avanzado",
      musculos: ["Dorsales", "Bíceps", "Romboides"],
      subcategoria: "Dorsales",
    },
    {
      id: 35,
      nombre: "Jalones al Pecho",
      categoria: "Espalda",
      nivel: "Principiante",
      musculos: ["Dorsales", "Bíceps"],
      subcategoria: "Dorsales",
    },
    {
      id: 36,
      nombre: "Jalones Tras Nuca",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Romboides"],
      subcategoria: "Dorsales",
    },
    {
      id: 37,
      nombre: "Peso Muerto",
      categoria: "Espalda",
      nivel: "Avanzado",
      musculos: ["Dorsales", "Femoral", "Glúteos"],
      subcategoria: "Dorsales",
    },
    // ESPALDA - Romboides
    {
      id: 38,
      nombre: "Remo con Barra T",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Romboides", "Trapecio", "Dorsales"],
      subcategoria: "Romboides",
    },
    {
      id: 39,
      nombre: "Remo Invertido",
      categoria: "Espalda",
      nivel: "Principiante",
      musculos: ["Romboides", "Dorsales", "Bíceps"],
      subcategoria: "Romboides",
    },
    // ESPALDA - Trapecio
    {
      id: 40,
      nombre: "Encogimientos de Hombros",
      categoria: "Espalda",
      nivel: "Principiante",
      musculos: ["Trapecio", "Deltoides"],
      subcategoria: "Trapecio",
    },
    {
      id: 41,
      nombre: "Remo Alto",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Trapecio", "Deltoides", "Romboides"],
      subcategoria: "Trapecio",
    },
    // ESPALDA - Remo
    {
      id: 7,
      nombre: "Remo con Barra",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Romboides", "Trapecio"],
      subcategoria: "Remo",
    },
    {
      id: 42,
      nombre: "Remo con Mancuernas",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Romboides", "Bíceps"],
      subcategoria: "Remo",
    },
    {
      id: 43,
      nombre: "Remo en Polea",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Romboides", "Bíceps"],
      subcategoria: "Remo",
    },
    // ESPALDA - Jalones
    {
      id: 8,
      nombre: "Jalones al Pecho",
      categoria: "Espalda",
      nivel: "Principiante",
      musculos: ["Dorsales", "Bíceps"],
      subcategoria: "Jalones",
    },
    {
      id: 44,
      nombre: "Jalones con Agarre Cerrado",
      categoria: "Espalda",
      nivel: "Intermedio",
      musculos: ["Dorsales", "Bíceps", "Romboides"],
      subcategoria: "Jalones",
    },
    // PIERNAS - Cuádriceps
    {
      id: 2,
      nombre: "Sentadillas",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
      subcategoria: "Cuádriceps",
    },
    {
      id: 9,
      nombre: "Prensa de Piernas",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Cuádriceps", "Glúteos"],
      subcategoria: "Cuádriceps",
    },
    {
      id: 45,
      nombre: "Extensiones de Pierna",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps"],
      subcategoria: "Cuádriceps",
    },
    {
      id: 46,
      nombre: "Sentadillas Frontales",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Cuádriceps", "Glúteos", "Core"],
      subcategoria: "Cuádriceps",
    },
    // PIERNAS - Glúteos
    {
      id: 47,
      nombre: "Hip Thrust",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Glúteos", "Femoral", "Core"],
      subcategoria: "Glúteos",
    },
    {
      id: 48,
      nombre: "Patada de Glúteo",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Glúteos", "Femoral"],
      subcategoria: "Glúteos",
    },
    {
      id: 49,
      nombre: "Puente de Glúteo",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Glúteos", "Femoral", "Core"],
      subcategoria: "Glúteos",
    },
    // PIERNAS - Femoral
    {
      id: 50,
      nombre: "Curl de Femoral",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Femoral", "Glúteos"],
      subcategoria: "Femoral",
    },
    {
      id: 51,
      nombre: "Peso Muerto Rumano",
      categoria: "Piernas",
      nivel: "Avanzado",
      musculos: ["Femoral", "Glúteos", "Dorsales"],
      subcategoria: "Femoral",
    },
    {
      id: 52,
      nombre: "Curl de Femoral Acostado",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Femoral"],
      subcategoria: "Femoral",
    },
    // PIERNAS - Pantorrillas
    {
      id: 53,
      nombre: "Elevaciones de Pantorrilla",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Pantorrillas", "Gemelos"],
      subcategoria: "Pantorrillas",
    },
    {
      id: 54,
      nombre: "Elevaciones de Pantorrilla Sentado",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Pantorrillas", "Sóleo"],
      subcategoria: "Pantorrillas",
    },
    // PIERNAS - Sentadillas
    {
      id: 10,
      nombre: "Zancadas",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
      subcategoria: "Sentadillas",
    },
    {
      id: 55,
      nombre: "Sentadillas Búlgaras",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
      subcategoria: "Sentadillas",
    },
    {
      id: 56,
      nombre: "Sentadillas Sumo",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Glúteos", "Aductores", "Cuádriceps"],
      subcategoria: "Sentadillas",
    },
    {
      id: 57,
      nombre: "Sentadillas con Salto",
      categoria: "Piernas",
      nivel: "Intermedio",
      musculos: ["Cuádriceps", "Glúteos", "Cardiovascular"],
      subcategoria: "Sentadillas",
    },
    // BRAZOS - Bíceps
    {
      id: 11,
      nombre: "Curl de Bíceps",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Bíceps", "Antebrazo"],
      subcategoria: "Bíceps",
    },
    {
      id: 22,
      nombre: "Curl Martillo",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Bíceps", "Antebrazo"],
      subcategoria: "Bíceps",
    },
    {
      id: 13,
      nombre: "Martillo con Mancuernas",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Bíceps", "Antebrazo"],
      subcategoria: "Bíceps",
    },
    {
      id: 58,
      nombre: "Curl de Bíceps con Barra",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Bíceps", "Antebrazo"],
      subcategoria: "Bíceps",
    },
    {
      id: 59,
      nombre: "Curl Concentrado",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Bíceps"],
      subcategoria: "Bíceps",
    },
    {
      id: 60,
      nombre: "Curl de Bíceps en Polea",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Bíceps", "Antebrazo"],
      subcategoria: "Bíceps",
    },
    // BRAZOS - Tríceps
    {
      id: 12,
      nombre: "Tríceps en Polea",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Tríceps", "Deltoides posterior"],
      subcategoria: "Tríceps",
    },
    {
      id: 23,
      nombre: "Tríceps Francés",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Tríceps"],
      subcategoria: "Tríceps",
    },
    {
      id: 61,
      nombre: "Fondos en Paralelas",
      categoria: "Brazos",
      nivel: "Avanzado",
      musculos: ["Tríceps", "Deltoides anterior", "Pectoral"],
      subcategoria: "Tríceps",
    },
    {
      id: 62,
      nombre: "Extensiones de Tríceps",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Tríceps"],
      subcategoria: "Tríceps",
    },
    {
      id: 63,
      nombre: "Patada de Tríceps",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Tríceps", "Deltoides posterior"],
      subcategoria: "Tríceps",
    },
    // BRAZOS - Antebrazo
    {
      id: 64,
      nombre: "Curl de Muñeca",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Antebrazo", "Flexores"],
      subcategoria: "Antebrazo",
    },
    {
      id: 65,
      nombre: "Curl de Muñeca Reverso",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Antebrazo", "Extensores"],
      subcategoria: "Antebrazo",
    },
    // BRAZOS - Hombros
    {
      id: 24,
      nombre: "Press de Hombros",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Hombros", "Tríceps"],
      subcategoria: "Hombros",
    },
    {
      id: 66,
      nombre: "Elevaciones Laterales",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Deltoides lateral", "Hombros"],
      subcategoria: "Hombros",
    },
    {
      id: 67,
      nombre: "Elevaciones Frontales",
      categoria: "Brazos",
      nivel: "Principiante",
      musculos: ["Deltoides anterior", "Hombros"],
      subcategoria: "Hombros",
    },
    {
      id: 68,
      nombre: "Vuelos Laterales",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Deltoides lateral", "Hombros"],
      subcategoria: "Hombros",
    },
    // BRAZOS - Completo
    {
      id: 69,
      nombre: "Burpees",
      categoria: "Brazos",
      nivel: "Intermedio",
      musculos: ["Bíceps", "Tríceps", "Hombros", "Core"],
      subcategoria: "Completo",
    },
    {
      id: 70,
      nombre: "Flexiones Diamante",
      categoria: "Brazos",
      nivel: "Avanzado",
      musculos: ["Tríceps", "Pectoral", "Deltoides"],
      subcategoria: "Completo",
    },
    // CORE - Abdominales
    {
      id: 14,
      nombre: "Abdominales",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core"],
      subcategoria: "Abdominales",
    },
    {
      id: 71,
      nombre: "Crunch",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core"],
      subcategoria: "Abdominales",
    },
    {
      id: 72,
      nombre: "Crunch con Piernas Elevadas",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales", "Core"],
      subcategoria: "Abdominales",
    },
    {
      id: 73,
      nombre: "Abdominales Bicicleta",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales", "Oblicuos", "Core"],
      subcategoria: "Abdominales",
    },
    // CORE - Oblicuos
    {
      id: 74,
      nombre: "Crunch Lateral",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Oblicuos", "Abdominales"],
      subcategoria: "Oblicuos",
    },
    {
      id: 75,
      nombre: "Plancha Lateral",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Oblicuos", "Core", "Hombros"],
      subcategoria: "Oblicuos",
    },
    {
      id: 76,
      nombre: "Russian Twist",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Oblicuos", "Abdominales", "Core"],
      subcategoria: "Oblicuos",
    },
    // CORE - Inferior
    {
      id: 77,
      nombre: "Elevaciones de Piernas",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales inferiores", "Core"],
      subcategoria: "Inferior",
    },
    {
      id: 78,
      nombre: "Tijeras",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales inferiores", "Core"],
      subcategoria: "Inferior",
    },
    // CORE - Superior
    {
      id: 79,
      nombre: "Crunch Inverso",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales superiores", "Core"],
      subcategoria: "Superior",
    },
    {
      id: 80,
      nombre: "Toe Touch",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales superiores", "Core"],
      subcategoria: "Superior",
    },
    // CORE - Completo
    {
      id: 4,
      nombre: "Plancha",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core", "Hombros"],
      subcategoria: "Completo",
    },
    {
      id: 15,
      nombre: "Mountain Climbers",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Abdominales", "Core", "Deltoides"],
      subcategoria: "Completo",
    },
    {
      id: 81,
      nombre: "Plancha con Toque de Hombro",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Core", "Abdominales", "Hombros"],
      subcategoria: "Completo",
    },
    {
      id: 82,
      nombre: "Dead Bug",
      categoria: "Core",
      nivel: "Intermedio",
      musculos: ["Core", "Abdominales", "Estabilización"],
      subcategoria: "Completo",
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

  // Obtener ejercicios de la categoría del modal
  const ejerciciosModal = categoriaModal
    ? todosLosEjercicios.filter((ej) => ej.categoria.toLowerCase() === categoriaModal.toLowerCase())
    : [];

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
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaModal(cat)}
              className="bg-white hover:bg-primary hover:text-white px-6 py-3 rounded-full border-2 border-gray-300 hover:border-primary transition font-semibold text-lg shadow-md hover:shadow-lg"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Modal de Ejercicios */}
        {categoriaModal && (
          <EjerciciosModal
            categoria={categoriaModal}
            ejercicios={ejerciciosModal}
            onClose={() => setCategoriaModal(null)}
          />
        )}

        {/* Ejercicios Destacados (Grid Principal) */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary mb-4">Ejercicios Destacados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {todosLosEjercicios.slice(0, 6).map((ejercicio) => (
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
