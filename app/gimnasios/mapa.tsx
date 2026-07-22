"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
  formatearDistancia,
  ordenarGimnasios,
} from "@/lib/gimnasios-data";
import type { Gimnasio } from "@/lib/gimnasios-types";
import { leerUbicacionCache } from "@/lib/ubicacion";

if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  });
}

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

const DEFAULT_CENTER: [number, number] = [29.0729, -110.9559];

interface MapaGimnasiosProps {
  gimnasios: Gimnasio[];
  userPos?: { lat: number; lng: number } | null;
  onSolicitarUbicacion?: () => void;
}

export default function MapaGimnasios({
  gimnasios,
  userPos,
  onSolicitarUbicacion,
}: MapaGimnasiosProps) {
  const router = useRouter();
  const [mapReady, setMapReady] = useState(false);
  const [localPos, setLocalPos] = useState<[number, number] | null>(
    userPos ? [userPos.lat, userPos.lng] : null
  );

  useEffect(() => {
    setMapReady(true);
    if (userPos) {
      setLocalPos([userPos.lat, userPos.lng]);
      return;
    }
    const cached = leerUbicacionCache();
    if (cached) {
      setLocalPos([cached.lat, cached.lng]);
      return;
    }
    setLocalPos(DEFAULT_CENTER);
  }, [userPos]);

  const gimnasiosOrdenados = useMemo(() => {
    const lat = localPos?.[0];
    const lng = localPos?.[1];
    return ordenarGimnasios(
      gimnasios,
      lat != null && lng != null ? "cercanos" : "populares",
      lat,
      lng
    );
  }, [localPos, gimnasios]);

  if (!mapReady || !localPos) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-gray-600">Cargando mapa…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative">
      <div className="absolute top-4 left-4 right-4 z-[1000] flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-start">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg px-5 py-3">
          <h1 className="text-xl font-bold text-secondary">
            Gimnasios <span className="text-primary">cerca de ti</span>
          </h1>
          <p className="text-xs text-gray-600">{gimnasiosOrdenados.length} en el mapa</p>
        </div>
        <div className="flex gap-2">
          {onSolicitarUbicacion && (
            <button
              type="button"
              onClick={onSolicitarUbicacion}
              className="bg-primary hover:bg-primary-dark text-white rounded-xl shadow-lg px-4 py-3 text-sm font-bold"
            >
              📍 Mi ubicación
            </button>
          )}
          <button
            type="button"
            onClick={() => router.push("/gimnasios")}
            className="bg-white/95 hover:bg-white backdrop-blur-sm rounded-xl shadow-lg px-4 py-3 text-secondary font-semibold text-sm"
          >
            ← Lista
          </button>
        </div>
      </div>

      <MapContainer center={localPos} zoom={12} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={localPos}>
          <Popup>
            <p className="font-bold text-primary text-sm">📍 Tu ubicación</p>
          </Popup>
        </Marker>

        {gimnasiosOrdenados.map((gym) => (
          <Marker key={gym.id} position={[gym.lat, gym.lng]}>
            <Popup>
              <div className="min-w-[220px]">
                <h3 className="font-bold text-secondary mb-1">{gym.nombre}</h3>
                <p className="text-xs text-gray-600 mb-1">{gym.ubicacion}</p>
                {gym.distanciaKm != null && (
                  <p className="text-xs text-sky-700 font-semibold mb-2">
                    📍 {formatearDistancia(gym.distanciaKm)}
                  </p>
                )}
                <p className="text-primary font-bold text-sm mb-2">{gym.precio}</p>
                <button
                  type="button"
                  onClick={() => router.push(`/gimnasios/${encodeURIComponent(String(gym.id))}`)}
                  className="w-full bg-primary text-white py-1.5 rounded-lg text-xs font-semibold"
                >
                  Ver detalles
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="absolute bottom-4 left-4 right-4 z-[1000] max-h-40 overflow-y-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3">
        {gimnasiosOrdenados.slice(0, 4).map((gym) => (
          <button
            key={gym.id}
            type="button"
            onClick={() => router.push(`/gimnasios/${encodeURIComponent(String(gym.id))}`)}
            className="w-full flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-left"
          >
            <span className="text-xl">🏋️</span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-secondary text-sm truncate">{gym.nombre}</p>
              <p className="text-[10px] text-gray-500 truncate">{gym.ciudad}</p>
            </div>
            {gym.distanciaKm != null && (
              <span className="text-[10px] font-bold text-sky-700 shrink-0">
                {formatearDistancia(gym.distanciaKm)}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
