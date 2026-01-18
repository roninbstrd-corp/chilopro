"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import PermissionsModal from "@/components/PermissionsModal";

const MapaGimnasios = dynamic(() => import("./mapa"), { ssr: false });

export default function GimnasiosPage() {
  const [showPermissions, setShowPermissions] = useState(false);
  const [showMapa, setShowMapa] = useState(false);

  useEffect(() => {
    // Verificar si ya se pidieron permisos
    const permissionsRequested = localStorage.getItem("chilopro-permissions-requested");
    if (!permissionsRequested) {
      setShowPermissions(true);
    }
  }, []);

  const [busqueda, setBusqueda] = useState("");
  
  if (showMapa) {
    return <MapaGimnasios />;
  }
  
  const todosLosGimnasios = [
    {
      id: 1,
      nombre: "Iron Force Gym Hermosillo",
      ubicacion: "Blvd. Solidaridad, Hermosillo, Sonora, México",
      ciudad: "Hermosillo",
      estado: "Sonora",
      rating: 4.8,
      precio: "$500/mes",
      chiloScore: 95,
      servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
    },
    {
      id: 2,
      nombre: "FitZone Pro Centro",
      ubicacion: "Av. Rosales, Hermosillo, Sonora, México",
      ciudad: "Hermosillo",
      estado: "Sonora",
      rating: 4.9,
      precio: "$600/mes",
      chiloScore: 98,
      servicios: ["24/7", "Sauna", "Nutricionista"],
    },
    {
      id: 3,
      nombre: "Power House Fitness",
      ubicacion: "Av. Reforma, Hermosillo, Sonora, México",
      ciudad: "Hermosillo",
      estado: "Sonora",
      rating: 4.7,
      precio: "$550/mes",
      chiloScore: 92,
      servicios: ["Crossfit", "Yoga", "Pilates"],
    },
    {
      id: 4,
      nombre: "ChiloPro Elite Gym",
      ubicacion: "Blvd. Kino, Hermosillo, Sonora, México",
      ciudad: "Hermosillo",
      estado: "Sonora",
      rating: 4.9,
      precio: "$650/mes",
      chiloScore: 99,
      servicios: ["Premium", "Personal trainer", "Pool"],
    },
    {
      id: 5,
      nombre: "Muscle Factory",
      ubicacion: "Col. Centenario, Hermosillo, Sonora, México",
      ciudad: "Hermosillo",
      estado: "Sonora",
      rating: 4.6,
      precio: "$450/mes",
      chiloScore: 88,
      servicios: ["Powerlifting", "Strongman"],
    },
    {
      id: 6,
      nombre: "Iron Force Gym",
      ubicacion: "Ciudad de México, CDMX",
      ciudad: "Ciudad de México",
      estado: "CDMX",
      rating: 4.8,
      precio: "$500/mes",
      chiloScore: 95,
      servicios: ["Equipamiento completo", "Clases grupales", "Estacionamiento"],
    },
    {
      id: 7,
      nombre: "FitZone Pro",
      ubicacion: "Guadalajara, Jalisco, México",
      ciudad: "Guadalajara",
      estado: "Jalisco",
      rating: 4.9,
      precio: "$600/mes",
      chiloScore: 98,
      servicios: ["24/7", "Sauna", "Nutricionista"],
    },
    {
      id: 8,
      nombre: "Power House Fitness",
      ubicacion: "Monterrey, Nuevo León, México",
      ciudad: "Monterrey",
      estado: "Nuevo León",
      rating: 4.7,
      precio: "$550/mes",
      chiloScore: 92,
      servicios: ["Crossfit", "Yoga", "Pilates"],
    },
  ];

  // Filtrar gimnasios basado en la búsqueda
  const gimnasios = busqueda.toLowerCase().includes("hermosillo")
    ? todosLosGimnasios.filter(
        (gym) =>
          gym.ciudad.toLowerCase().includes("hermosillo") ||
          gym.estado.toLowerCase().includes("sonora")
      )
    : busqueda
    ? todosLosGimnasios.filter(
        (gym) =>
          gym.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
          gym.ubicacion.toLowerCase().includes(busqueda.toLowerCase()) ||
          gym.ciudad.toLowerCase().includes(busqueda.toLowerCase())
      )
    : todosLosGimnasios;

  return (
    <div className="py-12 px-4">
      {showPermissions && (
        <PermissionsModal
          onComplete={() => {
            setShowPermissions(false);
          }}
        />
      )}

      {/* Botón para ver mapa */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={() => setShowMapa(true)}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 shadow-lg"
        >
          🗺️ Ver Mapa Interactivo
        </button>
      </div>

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-secondary">
          Encuentra tu <span className="text-primary">Gym Chilo</span>
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Descubre los mejores gimnasios cerca de ti con nuestras recomendaciones de la comunidad
        </p>
        
        {busqueda && (
          <div className="mb-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-primary font-semibold">
              {gimnasios.length > 0
                ? `Encontrados ${gimnasios.length} gimnasio${gimnasios.length > 1 ? "s" : ""} para "${busqueda}"`
                : `No se encontraron gimnasios para "${busqueda}"`}
            </p>
          </div>
        )}

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar por ubicación... (ej: Hermosillo)"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Todos los precios</option>
              <option>Hasta $500/mes</option>
              <option>$500 - $800/mes</option>
              <option>Más de $800/mes</option>
            </select>
            <button
              onClick={() => setBusqueda("")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold transition"
            >
              Limpiar
            </button>
          </div>
        </div>

        {/* Gym Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gimnasios.map((gym) => (
            <div
              key={gym.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                <span className="text-6xl">🏋️‍♂️</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-secondary">{gym.nombre}</h3>
                  <span className="bg-accent text-secondary px-2 py-1 rounded text-sm font-semibold">
                    {gym.chiloScore}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">📍 {gym.ubicacion}</p>
                <div className="flex items-center mb-3">
                  <span className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</span>
                  <span className="ml-2 text-gray-600">{gym.rating}</span>
                </div>
                <p className="text-primary font-bold mb-3">{gym.precio}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {gym.servicios.slice(0, 2).map((servicio, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                    >
                      {servicio}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/gimnasios/${gym.id}`}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition block text-center"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
