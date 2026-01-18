"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

// Base de datos de ejercicios
const ejerciciosDB: any = {
  1: {
    id: 1,
    nombre: "Press de Banca",
    categoria: "Pecho",
    nivel: "Intermedio",
    musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
    descripcion: "El press de banca es uno de los ejercicios fundamentales para desarrollar fuerza y tamaño en el pecho. También trabaja tríceps y deltoides anteriores.",
    videoNovato: "https://www.youtube.com/embed/4Y2ZdHCOXok", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/rT7DgCr-3pg", // Video técnica avanzada
    instrucciones: [
      "Acuéstate en el banco con los pies firmes en el suelo",
      "Agarra la barra con las manos ligeramente más anchas que los hombros",
      "Baja la barra controladamente hasta el pecho",
      "Presiona hacia arriba explosivamente hasta extender los brazos",
      "Mantén la espalda arqueada naturalmente y los omóplatos retraídos"
    ],
    seriesRecomendadas: "3-4 series de 8-12 repeticiones",
    descanso: "2-3 minutos entre series",
    tips: [
      "No rebotes la barra en el pecho",
      "Mantén el core activo durante todo el movimiento",
      "Controla la fase excéntrica (bajar) tanto como la concéntrica (subir)"
    ],
    variaciones: ["Press inclinado", "Press declinado", "Press con mancuernas"]
  },
  2: {
    id: 2,
    nombre: "Sentadillas",
    categoria: "Piernas",
    nivel: "Principiante",
    musculos: ["Cuádriceps", "Glúteos", "Femoral"],
    descripcion: "El ejercicio rey para desarrollar piernas. Trabaja todo el tren inferior y el core. Fundamental en cualquier rutina.",
    videoNovato: "https://www.youtube.com/embed/Dy28eq2PjcM", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/YaXPRqUwItQ", // Video técnica avanzada
    instrucciones: [
      "Párate con los pies separados al ancho de los hombros",
      "Mantén la espalda recta y el pecho hacia arriba",
      "Baja como si te fueras a sentar, llevando las caderas hacia atrás",
      "Baja hasta que tus muslos estén paralelos al suelo",
      "Presiona con los talones para volver a la posición inicial"
    ],
    seriesRecomendadas: "3-4 series de 12-15 repeticiones",
    descanso: "1-2 minutos entre series",
    tips: [
      "Mantén las rodillas alineadas con los dedos de los pies",
      "No dejes que las rodillas se doblen hacia adentro",
      "Ve profundo pero sin comprometer la forma"
    ],
    variaciones: ["Sentadillas goblet", "Sentadillas con salto", "Sentadillas búlgaras"]
  },
  3: {
    id: 3,
    nombre: "Dominadas",
    categoria: "Espalda",
    nivel: "Avanzado",
    musculos: ["Dorsales", "Bíceps", "Romboides"],
    descripcion: "Uno de los mejores ejercicios para espalda y bíceps. Requiere fuerza pero los resultados valen la pena.",
    videoNovato: "https://www.youtube.com/embed/eGo4IYlbE5g", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/nC1aPA1OWW0", // Video técnica avanzada
    instrucciones: [
      "Agarra la barra con las palmas hacia afuera, más ancho que los hombros",
      "Cuelga con los brazos completamente extendidos",
      "Tira del cuerpo hacia arriba hasta que el mentón pase la barra",
      "Baja controladamente hasta la posición inicial",
      "Mantén el core activo durante todo el movimiento"
    ],
    seriesRecomendadas: "3-4 series hasta el fallo",
    descanso: "2-3 minutos entre series",
    tips: [
      "No balancees el cuerpo - usa control",
      "Si no puedes hacer dominadas, usa máquina asistida o bandas",
      "Enfócate en apretar los omóplatos al subir"
    ],
    variaciones: ["Dominadas asistidas", "Dominadas con peso", "Dominadas con agarre cerrado"]
  },
  4: {
    id: 4,
    nombre: "Plancha",
    categoria: "Core",
    nivel: "Principiante",
    musculos: ["Abdominales", "Core", "Hombros"],
    descripcion: "Excelente ejercicio isométrico para fortalecer todo el core. Perfecto para principiantes y avanzados.",
    videoNovato: "https://www.youtube.com/embed/pSHjTRCQxIw", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/WyF8R_M1nG0", // Video técnica avanzada
    instrucciones: [
      "Colócate en posición de plancha sobre los antebrazos",
      "Los codos deben estar directamente debajo de los hombros",
      "Mantén el cuerpo en línea recta de cabeza a talones",
      "Aprieta el core y los glúteos",
      "Mantén la posición sin arquear la espalda baja"
    ],
    seriesRecomendadas: "3-4 series de 30-60 segundos",
    descanso: "30-60 segundos entre series",
    tips: [
      "Respira normalmente - no contengas la respiración",
      "Si es muy difícil, empieza con plancha de rodillas",
      "Para avanzados, agrega variaciones como plancha lateral"
    ],
    variaciones: ["Plancha de rodillas", "Plancha lateral", "Plancha con elevación de pierna"]
  },
};

export default function EjercicioDetallePage() {
  const params = useParams();
  const router = useRouter();
  const [ejercicio, setEjercicio] = useState<any>(null);
  const [videoActivo, setVideoActivo] = useState<"novato" | "pro">("novato");

  useEffect(() => {
    const id = params?.id as string;
    const ej = ejerciciosDB[id as keyof typeof ejerciciosDB];
    setEjercicio(ej || null);
  }, [params]);

  if (!ejercicio) {
    return (
      <div className="py-12 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Ejercicio no encontrado</h2>
          <p className="text-gray-600 mb-4">El ejercicio que buscas no existe</p>
          <button
            onClick={() => router.push("/ejercicios")}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Volver a Ejercicios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => router.back()}
            className="mb-6 text-white/80 hover:text-white transition flex items-center gap-2"
          >
            ← Volver
          </button>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  ejercicio.nivel === "Principiante" ? "bg-green-500/20 text-green-200" :
                  ejercicio.nivel === "Intermedio" ? "bg-yellow-500/20 text-yellow-200" :
                  "bg-red-500/20 text-red-200"
                }`}>
                  {ejercicio.nivel}
                </span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  📁 {ejercicio.categoria}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{ejercicio.nombre}</h1>
              <p className="text-xl text-orange-100 mb-6">{ejercicio.descripcion}</p>
              <div className="flex flex-wrap gap-2">
                {ejercicio.musculos.map((musculo: string, idx: number) => (
                  <span key={idx} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    💪 {musculo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Video Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex gap-4 mb-6 border-b border-gray-200 pb-4">
            <button
              onClick={() => setVideoActivo("novato")}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                videoActivo === "novato"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              📚 Tutorial para Novatos
            </button>
            <button
              onClick={() => setVideoActivo("pro")}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                videoActivo === "pro"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              ⚡ Técnica Profesional
            </button>
          </div>

          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg bg-gray-900">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={videoActivo === "novato" ? ejercicio.videoNovato : ejercicio.videoPro}
              title={`${ejercicio.nombre} - ${videoActivo === "novato" ? "Tutorial Novatos" : "Técnica Pro"}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Columna Principal */}
          <div className="md:col-span-2 space-y-6">
            {/* Instrucciones */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">📋 Instrucciones Paso a Paso</h2>
              <ol className="space-y-4">
                {ejercicio.instrucciones.map((instruccion: string, idx: number) => (
                  <li key={idx} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700 pt-1">{instruccion}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">💡 Tips Pro</h2>
              <ul className="space-y-3">
                {ejercicio.tips.map((tip: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary text-xl">✓</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Variaciones */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">🔄 Variaciones</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {ejercicio.variaciones.map((variacion: string, idx: number) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 font-semibold">{variacion}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold text-secondary mb-6">📊 Programa de Entrenamiento</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Series y Repeticiones</p>
                  <p className="text-gray-700 font-semibold">{ejercicio.seriesRecomendadas}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Tiempo de Descanso</p>
                  <p className="text-gray-700 font-semibold">{ejercicio.descanso}</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary mb-2">💾 Guardar Ejercicio</h3>
              <p className="text-sm text-gray-600 mb-4">Agrega este ejercicio a tus favoritos</p>
              <button className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition">
                💾 Guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
