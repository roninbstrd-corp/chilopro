"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix para iconos de Leaflet en Next.js
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  });
}

// Importar dinámicamente para evitar problemas con SSR
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

// Coordenadas de Hermosillo, Sonora
const HERMOSILLO_CENTER = [29.0729, -110.9559];

// Gimnasios en Hermosillo
const gimnasios = [
  {
    id: 1,
    nombre: "Iron Force Gym Hermosillo",
    ubicacion: "Blvd. Solidaridad",
    coordenadas: [29.0829, -110.9659],
    rating: 4.8,
    precio: "$500/mes",
    chiloScore: 95,
    servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
  },
  {
    id: 2,
    nombre: "FitZone Pro Centro",
    ubicacion: "Av. Rosales",
    coordenadas: [29.0729, -110.9459],
    rating: 4.9,
    precio: "$600/mes",
    chiloScore: 98,
    servicios: ["24/7", "Sauna", "Nutricionista"],
  },
  {
    id: 3,
    nombre: "Power House Fitness",
    ubicacion: "Av. Reforma",
    coordenadas: [29.0629, -110.9559],
    rating: 4.7,
    precio: "$550/mes",
    chiloScore: 92,
    servicios: ["Crossfit", "Yoga", "Pilates"],
  },
  {
    id: 4,
    nombre: "ChiloPro Elite Gym",
    ubicacion: "Blvd. Kino",
    coordenadas: [29.0529, -110.9759],
    rating: 4.9,
    precio: "$650/mes",
    chiloScore: 99,
    servicios: ["Premium", "Personal trainer", "Pool"],
  },
  {
    id: 5,
    nombre: "Muscle Factory",
    ubicacion: "Col. Centenario",
    coordenadas: [29.0829, -110.9359],
    rating: 4.6,
    precio: "$450/mes",
    chiloScore: 88,
    servicios: ["Powerlifting", "Strongman"],
  },
];

export default function MapaGimnasios() {
  const router = useRouter();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    setMapReady(true);

    // Obtener ubicación del usuario
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        () => {
          // Si se niega, usar centro de Hermosillo
          setUserLocation(HERMOSILLO_CENTER as [number, number]);
        }
      );
    } else {
      setUserLocation(HERMOSILLO_CENTER as [number, number]);
    }
  }, []);

  if (!mapReady || !userLocation) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando mapa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative">
      {/* Header Overlay */}
      <div className="absolute top-4 left-4 right-4 z-[1000] flex justify-between items-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg px-6 py-4">
          <h1 className="text-2xl font-bold text-secondary">
            Gimnasios en <span className="text-primary">Hermosillo</span>
          </h1>
          <p className="text-sm text-gray-600">{gimnasios.length} gimnasios encontrados</p>
        </div>
        <button
          onClick={() => router.push("/gimnasios")}
          className="bg-white/95 hover:bg-white backdrop-blur-sm rounded-xl shadow-lg px-6 py-4 text-secondary font-semibold transition"
        >
          ← Volver a Lista
        </button>
      </div>

      {/* Mapa */}
      <MapContainer
        center={userLocation}
        zoom={13}
        style={{ height: "100%", width: "100%", zIndex: 1 }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marcador de ubicación del usuario */}
        {userLocation && (
          <Marker position={userLocation}>
            <Popup>
              <div className="text-center">
                <p className="font-bold text-primary">📍 Tu ubicación</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Marcadores de gimnasios */}
        {gimnasios.map((gym) => (
          <Marker key={gym.id} position={gym.coordenadas as [number, number]}>
            <Popup>
              <div className="min-w-[250px]">
                <h3 className="font-bold text-lg text-secondary mb-2">{gym.nombre}</h3>
                <p className="text-gray-600 text-sm mb-2">📍 {gym.ubicacion}</p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-accent text-secondary px-2 py-1 rounded text-xs font-semibold">
                    ChiloScore: {gym.chiloScore}
                  </span>
                  <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                  <span className="text-sm text-gray-600">{gym.rating}</span>
                </div>
                <p className="text-primary font-bold mb-3">{gym.precio}</p>
                <button
                  onClick={() => router.push(`/gimnasios/${gym.id}`)}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg text-sm font-semibold transition"
                >
                  Ver Detalles
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Lista de gimnasios flotante */}
      <div className="absolute bottom-4 left-4 right-4 z-[1000] max-h-48 overflow-y-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4">
        <div className="grid grid-cols-1 gap-2">
          {gimnasios.slice(0, 3).map((gym) => (
            <div key={gym.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
              <div className="text-2xl">🏋️‍♂️</div>
              <div className="flex-1">
                <p className="font-semibold text-secondary">{gym.nombre}</p>
                <p className="text-xs text-gray-600">{gym.ubicacion}</p>
              </div>
              <div className="text-right">
                <span className="bg-accent text-secondary px-2 py-1 rounded text-xs font-semibold">
                  {gym.chiloScore}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
