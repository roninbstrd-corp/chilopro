"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import UbicacionPermisoModal from "@/components/UbicacionPermisoModal";
import {
  GIMNASIOS,
  esGimnasioNuevo,
  formatearDistancia,
  ordenarGimnasios,
  type ModoOrdenGimnasios,
} from "@/lib/gimnasios-data";
import { guardarGimnasiosCache } from "@/lib/gimnasios-cache";
import type { Gimnasio } from "@/lib/gimnasios-types";
import {
  leerUbicacionCache,
  mensajeErrorUbicacion,
  solicitarUbicacionUsuario,
  type ErrorUbicacion,
} from "@/lib/ubicacion";

const MapaGimnasios = dynamic(() => import("./mapa"), { ssr: false });

type EstadoUbicacion = "idle" | "cargando" | "ok" | "denegado";

const MODOS: { id: ModoOrdenGimnasios; label: string; icon: string; desc: string }[] = [
  { id: "cercanos", label: "Cercanos", icon: "📍", desc: "Por distancia a ti" },
  { id: "nuevos", label: "Nuevos", icon: "✨", desc: "Recién agregados" },
  { id: "populares", label: "Populares", icon: "👥", desc: "Más miembros activos" },
  { id: "transitados", label: "Concurridos", icon: "🔥", desc: "Más visitas al mes" },
];

export default function GimnasiosPage() {
  const [showMapa, setShowMapa] = useState(false);
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [modo, setModo] = useState<ModoOrdenGimnasios>("populares");
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [estadoUbicacion, setEstadoUbicacion] = useState<EstadoUbicacion>("idle");
  const [modalUbicacion, setModalUbicacion] = useState(false);
  const [errorUbicacion, setErrorUbicacion] = useState<string | null>(null);
  const [listaGimnasios, setListaGimnasios] = useState<Gimnasio[]>(GIMNASIOS);
  const [cargandoExternos, setCargandoExternos] = useState(true);
  const [metaExternos, setMetaExternos] = useState<{
    hermosillo?: number;
    osm?: number;
    google?: number;
    fuentes?: string[];
  } | null>(null);
  const [errorExternos, setErrorExternos] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    (async () => {
      setCargandoExternos(true);
      setErrorExternos(null);
      try {
        const res = await fetch("/api/gimnasios/buscar?ciudad=hermosillo");
        const data = (await res.json()) as {
          gimnasios?: Gimnasio[];
          hermosillo?: number;
          osm?: number;
          google?: number;
          fuentes?: string[];
          error?: string;
        };
        if (cancelado) return;
        if (data.gimnasios?.length) {
          setListaGimnasios(data.gimnasios);
          guardarGimnasiosCache(data.gimnasios);
          setMetaExternos({
            hermosillo: data.hermosillo,
            osm: data.osm,
            google: data.google,
            fuentes: data.fuentes,
          });
        }
        if (!res.ok && data.error) setErrorExternos(data.error);
      } catch {
        if (!cancelado) setErrorExternos("No se pudieron cargar gimnasios de Hermosillo");
      } finally {
        if (!cancelado) setCargandoExternos(false);
      }
    })();
    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    const cached = leerUbicacionCache();
    if (cached) {
      setUserPos(cached);
      setEstadoUbicacion("ok");
      setModo("cercanos");
    }
  }, []);

  const ejecutarGeolocalizacion = useCallback(async () => {
    setEstadoUbicacion("cargando");
    setErrorUbicacion(null);
    try {
      const pos = await solicitarUbicacionUsuario();
      setUserPos(pos);
      setEstadoUbicacion("ok");
      setModo("cercanos");
      setModalUbicacion(false);
    } catch (code) {
      setEstadoUbicacion("denegado");
      setErrorUbicacion(mensajeErrorUbicacion(code as ErrorUbicacion));
    }
  }, []);

  /** Abre modal de permiso o pide GPS directo si ya hubo consentimiento previo */
  const solicitarUbicacion = useCallback(() => {
    setErrorUbicacion(null);
    const yaConsintio = localStorage.getItem("chilopro-location-granted") === "true";
    if (yaConsintio) {
      void ejecutarGeolocalizacion();
      return;
    }
    setModalUbicacion(true);
  }, [ejecutarGeolocalizacion]);

  const confirmarPermisoUbicacion = () => {
    void ejecutarGeolocalizacion();
  };

  const aplicarBusqueda = () => {
    setBusqueda(textoBusqueda.trim());
  };

  const limpiarBusqueda = () => {
    setTextoBusqueda("");
    setBusqueda("");
  };

  const filtrados = useMemo(() => {
    let lista = [...listaGimnasios];
    const q = busqueda.trim().toLowerCase();
    if (q) {
      if (q.includes("hermosillo")) {
        lista = lista.filter(
          (g) =>
            g.ciudad.toLowerCase().includes("hermosillo") ||
            g.estado.toLowerCase().includes("sonora")
        );
      } else {
        lista = lista.filter(
          (g) =>
            g.nombre.toLowerCase().includes(q) ||
            g.ubicacion.toLowerCase().includes(q) ||
            g.ciudad.toLowerCase().includes(q) ||
            g.estado.toLowerCase().includes(q)
        );
      }
    }
    const modoActivo =
      modo === "cercanos" && !userPos ? ("populares" as ModoOrdenGimnasios) : modo;
    return ordenarGimnasios(lista, modoActivo, userPos?.lat, userPos?.lng);
  }, [busqueda, modo, userPos, listaGimnasios]);

  const modoActivo = modo === "cercanos" && !userPos ? "populares" : modo;

  const hermosilloTotal = useMemo(
    () =>
      listaGimnasios.filter(
        (g) =>
          g.ciudad.toLowerCase().includes("hermosillo") ||
          g.estado.toLowerCase().includes("sonora")
      ).length,
    [listaGimnasios]
  );

  if (showMapa) {
    return (
      <>
        {modalUbicacion && (
          <UbicacionPermisoModal
            cargando={estadoUbicacion === "cargando"}
            error={errorUbicacion}
            onPermitir={confirmarPermisoUbicacion}
            onCancelar={() => {
              setModalUbicacion(false);
              setErrorUbicacion(null);
              if (estadoUbicacion === "cargando") setEstadoUbicacion("idle");
            }}
          />
        )}
        <MapaGimnasios
          gimnasios={listaGimnasios}
          userPos={userPos}
          onSolicitarUbicacion={solicitarUbicacion}
        />
      </>
    );
  }

  return (
    <div className="py-12 px-4">
      {modalUbicacion && (
        <UbicacionPermisoModal
          cargando={estadoUbicacion === "cargando"}
          error={errorUbicacion}
          onPermitir={confirmarPermisoUbicacion}
          onCancelar={() => {
            setModalUbicacion(false);
            setErrorUbicacion(null);
            if (estadoUbicacion === "cargando") setEstadoUbicacion("idle");
          }}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-secondary">
              Encuentra tu <span className="text-primary">Gym Chilo</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl">
              Activa tu ubicación para ver los más cercanos, o explora los nuevos, populares y más
              concurridos de la comunidad.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowMapa(true)}
            className="shrink-0 bg-white border border-gray-200 hover:border-primary text-secondary px-5 py-2.5 rounded-xl font-semibold transition flex items-center gap-2 shadow-sm"
          >
            🗺️ Mapa interactivo
          </button>
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
            <div>
              <p className="font-bold text-secondary text-sm">
                Hermosillo, Sonora · {hermosilloTotal} gimnasios
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                {cargandoExternos
                  ? "Buscando gimnasios en OpenStreetMap (puede tardar unos segundos)…"
                  : metaExternos?.osm
                  ? `${metaExternos.osm} adicionales desde mapa público${
                      metaExternos.google ? ` · ${metaExternos.google} de Google Maps` : ""
                    }`
                  : "Lista curada ChiloPro + datos locales"}
              </p>
              {errorExternos && (
                <p className="text-xs text-amber-700 mt-1">{errorExternos}</p>
              )}
            </div>
            {cargandoExternos && (
              <span className="w-5 h-5 border-2 border-emerald-300 border-t-emerald-700 rounded-full animate-spin shrink-0" />
            )}
            {!cargandoExternos && (
              <button
                type="button"
                onClick={() => {
                  setTextoBusqueda("Hermosillo");
                  setBusqueda("Hermosillo");
                }}
                className="text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition shrink-0"
              >
                Ver solo Hermosillo
              </button>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100 rounded-xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1">
            <p className="font-bold text-secondary text-sm">Tu ubicación</p>
            <p className="text-xs text-gray-600 mt-0.5">
              {estadoUbicacion === "ok" && userPos
                ? `Activa · gimnasios ordenados por distancia`
                : estadoUbicacion === "denegado"
                ? "Sin permiso — mostrando populares y concurridos"
                : estadoUbicacion === "cargando"
                ? "Obteniendo tu posición…"
                : "Sin activar — pulsa el botón naranja para empezar"}
            </p>
            {errorUbicacion && !modalUbicacion && (
              <p className="text-xs text-red-600 mt-1">{errorUbicacion}</p>
            )}
          </div>
          <button
            type="button"
            onClick={solicitarUbicacion}
            disabled={estadoUbicacion === "cargando"}
            className="bg-primary hover:bg-primary-dark disabled:opacity-60 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition min-w-[180px]"
          >
            {estadoUbicacion === "cargando" ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Localizando…
              </>
            ) : estadoUbicacion === "ok" ? (
              <>📍 Actualizar ubicación</>
            ) : (
              <>📍 Usar mi ubicación</>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {MODOS.map((m) => {
            const necesitaGps = m.id === "cercanos" && !userPos;
            const activo = modoActivo === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (necesitaGps) {
                    solicitarUbicacion();
                    return;
                  }
                  setModo(m.id);
                }}
                title={m.desc}
                className={`px-3 py-2 rounded-xl text-sm font-semibold transition border ${
                  activo
                    ? "bg-secondary text-white border-secondary shadow-md"
                    : necesitaGps
                    ? "bg-white text-gray-700 border-gray-200 hover:border-primary hover:text-primary"
                    : "bg-white text-gray-700 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {m.icon} {m.label}
              </button>
            );
          })}
        </div>

        <div className="bg-white p-4 rounded-xl shadow-md mb-6">
          <form
            className="flex flex-col md:flex-row gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              aplicarBusqueda();
            }}
          >
            <input
              type="search"
              placeholder="Buscar ciudad, nombre o zona… (ej: Hermosillo)"
              value={textoBusqueda}
              onChange={(e) => setTextoBusqueda(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Buscar gimnasios"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-semibold transition flex items-center justify-center gap-1.5"
            >
              <span aria-hidden>↵</span> Buscar
            </button>
            <button
              type="button"
              onClick={limpiarBusqueda}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2.5 rounded-lg font-semibold transition"
            >
              Limpiar
            </button>
          </form>
          {busqueda && (
            <p className="text-xs text-primary font-medium mt-2">
              Resultados para: &quot;{busqueda}&quot;
            </p>
          )}
        </div>

        <p className="text-sm text-gray-500 mb-4">
          {filtrados.length} gimnasio{filtrados.length !== 1 ? "s" : ""} · ordenados por{" "}
          <strong className="text-secondary">
            {MODOS.find((m) => m.id === modoActivo)?.label.toLowerCase()}
          </strong>
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map((gym, idx) => (
            <div
              key={gym.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden relative"
            >
              {idx === 0 && (
                <span className="absolute top-3 left-3 z-10 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                  #1 {MODOS.find((m) => m.id === modoActivo)?.label}
                </span>
              )}
              {gym.distanciaKm != null && (
                <span className="absolute top-3 right-3 z-10 bg-sky-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                  📍 {formatearDistancia(gym.distanciaKm)}
                </span>
              )}
              <div className="h-44 bg-gradient-to-br from-primary/90 to-primary-dark flex items-center justify-center">
                <span className="text-6xl">🏋️‍♂️</span>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="text-lg font-bold text-secondary leading-tight">{gym.nombre}</h3>
                  <span className="bg-accent text-secondary px-2 py-0.5 rounded text-xs font-bold shrink-0">
                    {gym.chiloScore}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">📍 {gym.ubicacion}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {gym.fuente && gym.fuente !== "chilopro" && (
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                      {gym.fuente === "osm" ? "🗺 OSM" : "📍 Google"}
                    </span>
                  )}
                  {esGimnasioNuevo(gym.fechaAlta) && (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      ✨ Nuevo
                    </span>
                  )}
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    👥 {gym.miembrosActivos.toLocaleString("es-MX")} miembros
                  </span>
                  <span className="text-[10px] bg-orange-50 text-orange-800 px-2 py-0.5 rounded-full">
                    🔥 {gym.visitasMes.toLocaleString("es-MX")} visitas/mes
                  </span>
                </div>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="ml-2 text-sm text-gray-600">{gym.rating}</span>
                </div>
                <p className="text-primary font-bold mb-3">{gym.precio}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {gym.servicios.slice(0, 3).map((s) => (
                    <span key={s} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/gimnasios/${encodeURIComponent(String(gym.id))}`}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2.5 rounded-lg font-semibold transition block text-center text-sm"
                >
                  Ver detalles
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filtrados.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-2">🔍</p>
            <p>No hay gimnasios para &quot;{busqueda}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}
