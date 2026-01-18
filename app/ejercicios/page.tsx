"use client";

import Link from "next/link";

export default function EjerciciosPage() {
  const categorias = ["Pecho", "Espalda", "Piernas", "Brazos", "Core", "Cardio"];
  
  const ejercicios = [
    {
      id: 1,
      nombre: "Press de Banca",
      categoria: "Pecho",
      nivel: "Intermedio",
      musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
    },
    {
      id: 2,
      nombre: "Sentadillas",
      categoria: "Piernas",
      nivel: "Principiante",
      musculos: ["Cuádriceps", "Glúteos", "Femoral"],
    },
    {
      id: 3,
      nombre: "Dominadas",
      categoria: "Espalda",
      nivel: "Avanzado",
      musculos: ["Dorsales", "Bíceps", "Romboides"],
    },
    {
      id: 4,
      nombre: "Plancha",
      categoria: "Core",
      nivel: "Principiante",
      musculos: ["Abdominales", "Core", "Hombros"],
    },
  ];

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
              className="bg-white hover:bg-primary hover:text-white px-6 py-2 rounded-full border-2 border-gray-300 hover:border-primary transition font-semibold"
            >
              {cat}
            </button>
          ))}
        </div>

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
