"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

// Base de datos de gimnasios (debería estar en un archivo separado en producción)
const gimnasiosDB: any = {
  1: {
    id: 1,
    nombre: "Iron Force Gym Hermosillo",
    ubicacion: "Blvd. Solidaridad, Hermosillo, Sonora, México",
    ciudad: "Hermosillo",
    estado: "Sonora",
    rating: 4.8,
    precio: "$500/mes",
    chiloScore: 95,
    servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
    horarios: "Lunes a Viernes: 6:00 AM - 11:00 PM | Sábados y Domingos: 8:00 AM - 9:00 PM",
    descripcion: "El gimnasio más completo de Hermosillo con equipamiento de última generación y entrenadores certificados.",
    telefono: "+52 662 123 4567",
    email: "contacto@ironforcegym.com",
    imagenes: ["🏋️‍♂️", "💪", "🏃‍♂️"],
  },
  2: {
    id: 2,
    nombre: "FitZone Pro Centro",
    ubicacion: "Av. Rosales, Hermosillo, Sonora, México",
    ciudad: "Hermosillo",
    estado: "Sonora",
    rating: 4.9,
    precio: "$600/mes",
    chiloScore: 98,
    servicios: ["24/7", "Sauna", "Nutricionista"],
    horarios: "Abierto 24/7 los 365 días del año",
    descripcion: "El único gimnasio 24/7 en Hermosillo con sauna, nutricionista incluido y las mejores instalaciones.",
    telefono: "+52 662 234 5678",
    email: "info@fitzonepro.com",
    imagenes: ["💪", "🔥", "⭐"],
  },
  3: {
    id: 3,
    nombre: "Power House Fitness",
    ubicacion: "Av. Reforma, Hermosillo, Sonora, México",
    ciudad: "Hermosillo",
    estado: "Sonora",
    rating: 4.7,
    precio: "$550/mes",
    chiloScore: 92,
    servicios: ["Crossfit", "Yoga", "Pilates"],
    horarios: "Lunes a Viernes: 5:30 AM - 10:30 PM | Sábados y Domingos: 7:00 AM - 8:00 PM",
    descripcion: "Especializado en Crossfit y disciplinas funcionales. Zona de yoga y pilates con instructores profesionales.",
    telefono: "+52 662 345 6789",
    email: "contacto@powerhousefitness.com",
    imagenes: ["🏋️‍♂️", "🧘", "💪"],
  },
  4: {
    id: 4,
    nombre: "ChiloPro Elite Gym",
    ubicacion: "Blvd. Kino, Hermosillo, Sonora, México",
    ciudad: "Hermosillo",
    estado: "Sonora",
    rating: 4.9,
    precio: "$650/mes",
    chiloScore: 99,
    servicios: ["Premium", "Personal trainer", "Pool"],
    horarios: "Lunes a Domingo: 5:00 AM - 12:00 AM",
    descripcion: "El gimnasio más exclusivo de Hermosillo con piscina, entrenadores personales y todas las comodidades premium.",
    telefono: "+52 662 456 7890",
    email: "elite@chiloprogym.com",
    imagenes: ["🏊", "💎", "⭐"],
  },
  5: {
    id: 5,
    nombre: "Muscle Factory",
    ubicacion: "Col. Centenario, Hermosillo, Sonora, México",
    ciudad: "Hermosillo",
    estado: "Sonora",
    rating: 4.6,
    precio: "$450/mes",
    chiloScore: 88,
    servicios: ["Powerlifting", "Strongman"],
    horarios: "Lunes a Sábado: 6:00 AM - 10:00 PM | Domingos: 9:00 AM - 7:00 PM",
    descripcion: "Especializado en powerlifting y strongman. Equipamiento pesado profesional para atletas serios.",
    telefono: "+52 662 567 8901",
    email: "info@musclefactory.com",
    imagenes: ["💪", "🏋️‍♂️", "🔥"],
  },
};

export default function GimnasioDetallePage() {
  const params = useParams();
  const router = useRouter();
  const [gimnasio, setGimnasio] = useState<any>(null);

  useEffect(() => {
    const id = params?.id as string;
    const gym = gimnasiosDB[id as keyof typeof gimnasiosDB];
    setGimnasio(gym || null);
  }, [params]);

  if (!gimnasio) {
    return (
      <div className="py-12 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Gimnasio no encontrado</h2>
          <p className="text-gray-600 mb-4">El gimnasio que buscas no existe</p>
          <button
            onClick={() => router.push("/gimnasios")}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Volver a Gimnasios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-secondary to-secondary-light text-white py-20 px-4">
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
                <span className="bg-accent text-secondary px-3 py-1 rounded-full text-sm font-bold">
                  ChiloScore: {gimnasio.chiloScore}
                </span>
                <div className="flex items-center">
                  <span className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</span>
                  <span className="ml-2">{gimnasio.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{gimnasio.nombre}</h1>
              <p className="text-xl text-gray-300 mb-4">📍 {gimnasio.ubicacion}</p>
              <p className="text-3xl font-bold text-primary mb-6">{gimnasio.precio}</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold transition text-lg">
                Contactar
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold transition text-lg">
                🗺️ Ver en Mapa
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Imágenes */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {gimnasio.imagenes.map((emoji: string, idx: number) => (
            <div
              key={idx}
              className="h-64 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center text-8xl"
            >
              {emoji}
            </div>
          ))}
        </div>

        {/* Información Principal */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Columna Principal */}
          <div className="md:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-4">Sobre este gimnasio</h2>
              <p className="text-gray-700 leading-relaxed">{gimnasio.descripcion}</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-4">Servicios incluidos</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {gimnasio.servicios.map((servicio: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-2xl">✓</span>
                    <span className="text-gray-700">{servicio}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold text-secondary mb-4">Información de contacto</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">📞 Teléfono</p>
                  <p className="text-gray-700 font-semibold">{gimnasio.telefono}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">✉️ Email</p>
                  <p className="text-gray-700 font-semibold">{gimnasio.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">🕐 Horarios</p>
                  <p className="text-gray-700 text-sm">{gimnasio.horarios}</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary mb-2">💰 Precio Especial</h3>
              <p className="text-3xl font-bold text-secondary mb-2">{gimnasio.precio}</p>
              <p className="text-sm text-gray-600 mb-4">Sin costo de inscripción</p>
              <button className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition">
                Unirse Ahora
              </button>
            </div>
          </div>
        </div>

        {/* Reviews / Comentarios */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-secondary mb-6">Reseñas de la comunidad</h2>
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-semibold text-secondary">Juan P.</p>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mt-2">
                "Un gym super chilo! El equipo está en excelente estado y los entrenadores son muy profesionales."
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-semibold text-secondary">María G.</p>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mt-2">
                "El mejor gimnasio de Hermosillo, sin duda. El ChiloScore está bien merecido!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
