"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getGimnasioById } from "@/lib/gimnasios-data";
import { buscarGimnasioEnCache } from "@/lib/gimnasios-cache";
import { gimnasioADetalle, type GimnasioDetalle } from "@/lib/gimnasios-detalle";

export default function GimnasioDetallePage() {
  const params = useParams();
  const router = useRouter();
  const [gimnasio, setGimnasio] = useState<GimnasioDetalle | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const raw = params?.id as string;
    if (!raw) {
      setGimnasio(null);
      setCargando(false);
      return;
    }
    const id = decodeURIComponent(raw);
    const base = getGimnasioById(id) ?? buscarGimnasioEnCache(id);
    setGimnasio(base ? gimnasioADetalle(base) : null);
    setCargando(false);
  }, [params]);

  if (cargando) {
    return (
      <div className="py-12 px-4 min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!gimnasio) {
    return (
      <div className="py-12 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Gimnasio no encontrado</h2>
          <p className="text-gray-600 mb-4">
            Vuelve a la lista y abre el gimnasio desde ahí para cargar sus datos.
          </p>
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

  const mapsHref =
    gimnasio.mapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${gimnasio.lat},${gimnasio.lng}`;

  return (
    <div className="min-h-screen bg-gray-50">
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
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-accent text-secondary px-3 py-1 rounded-full text-sm font-bold">
                  ChiloScore: {gimnasio.chiloScore}
                </span>
                {gimnasio.fuente && gimnasio.fuente !== "chilopro" && (
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {gimnasio.fuente === "osm" ? "OpenStreetMap" : "Google Maps"}
                  </span>
                )}
                <div className="flex items-center">
                  <span className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</span>
                  <span className="ml-2">{gimnasio.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{gimnasio.nombre}</h1>
              <p className="text-xl text-gray-300 mb-4">📍 {gimnasio.ubicacion}</p>
              <p className="text-3xl font-bold text-primary mb-6">{gimnasio.precio}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold transition text-lg">
                Contactar
              </button>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold transition text-lg text-center"
              >
                🗺️ Ver en Mapa
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {gimnasio.imagenes.map((emoji, idx) => (
            <div
              key={idx}
              className="h-64 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center text-8xl"
            >
              {emoji}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-4">Sobre este gimnasio</h2>
              <p className="text-gray-700 leading-relaxed">{gimnasio.descripcion}</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-4">Servicios incluidos</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {gimnasio.servicios.map((servicio, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-2xl">✓</span>
                    <span className="text-gray-700">{servicio}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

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
              <h3 className="text-xl font-bold text-primary mb-2">💰 Precio</h3>
              <p className="text-3xl font-bold text-secondary mb-2">{gimnasio.precio}</p>
              <p className="text-sm text-gray-600 mb-4">
                {gimnasio.fuente === "chilopro" || !gimnasio.fuente
                  ? "Sin costo de inscripción"
                  : "Consulta tarifas actuales en el gimnasio"}
              </p>
              <button className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition">
                Unirse Ahora
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-secondary mb-6">Reseñas de la comunidad</h2>
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                <div>
                  <p className="font-semibold text-secondary">Juan P.</p>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mt-2">
                &quot;Un gym super chilo! El equipo está en excelente estado y los entrenadores son
                muy profesionales.&quot;
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                <div>
                  <p className="font-semibold text-secondary">María G.</p>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mt-2">
                &quot;El mejor gimnasio de Hermosillo, sin duda. El ChiloScore está bien
                merecido!&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
