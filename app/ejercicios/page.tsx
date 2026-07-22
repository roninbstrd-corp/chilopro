"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import EjerciciosModal from "@/components/EjerciciosModal";
import EjercicioRutinaControls from "@/components/EjercicioRutinaControls";
import RutinaCountBadge from "@/components/RutinaCountBadge";
import { todosLosEjercicios, CATEGORIAS_EJERCICIOS, TIPOS_ENTRENAMIENTO } from "@/lib/ejercicios";
import { useRutina } from "@/contexts/RutinaContext";

export default function EjerciciosPage() {
  const categorias = CATEGORIAS_EJERCICIOS;
  const { getTotalPorCategoria, ultimaCategoriaAgregada, getCantidad } = useRutina();
  const [categoriaModal, setCategoriaModal] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState<string>("Todas");
  const [filtroTipo, setFiltroTipo] = useState<string>("Todos");

  const ejerciciosModal = categoriaModal
    ? todosLosEjercicios.filter(
        (ej) => ej.categoria.toLowerCase() === categoriaModal.toLowerCase()
      )
    : [];

  const ejerciciosFiltrados = useMemo(() => {
    return todosLosEjercicios.filter((ej) => {
      const matchCat =
        filtroCategoria === "Todas" || ej.categoria === filtroCategoria;
      const matchTipo =
        filtroTipo === "Todos" || ej.tipo === filtroTipo;
      const q = busqueda.trim().toLowerCase();
      const matchQ =
        !q ||
        ej.nombre.toLowerCase().includes(q) ||
        ej.categoria.toLowerCase().includes(q) ||
        ej.musculos.some((m) => m.toLowerCase().includes(q)) ||
        (ej.tipo?.toLowerCase().includes(q) ?? false);
      return matchCat && matchTipo && matchQ;
    });
  }, [busqueda, filtroCategoria, filtroTipo]);

  return (
    <div className="py-12 px-4 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-secondary">
          Biblioteca de <span className="text-primary">Ejercicios Pro</span>
        </h1>
        <p className="text-gray-600 mb-2 text-lg">
          Explora {todosLosEjercicios.length} ejercicios con videos, GIFs y descripciones detalladas
        </p>
        <p className="text-sm text-gray-500 mb-6">
          Usa <span className="font-semibold">+ / −</span> para agregar ejercicios a tu rutina (máx. 1
          por ejercicio). El círculo naranja indica que ya está seleccionado.
        </p>

        <Link
          href="/tu-dia"
          className="mb-6 flex items-center gap-3 bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 rounded-2xl p-4 hover:border-primary transition"
        >
          <span className="text-2xl">☀️</span>
          <div>
            <p className="font-bold text-secondary">Tu día</p>
            <p className="text-xs text-gray-600">Entreno, comidas y agua de hoy</p>
          </div>
        </Link>

        <Link
          href="/ejercicios/sin-pesas"
          className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-orange-200 hover:border-primary rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
        >
          <span className="text-4xl shrink-0">🤸</span>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-secondary group-hover:text-primary transition">
              Ejercicios sin pesas
            </h2>
            <p className="text-sm text-gray-600 mt-0.5">
              Lagartijas, diamante, parado de manos con pared, sentadillas, búlgaras con
              silla… Niveles tipo juego, XP y modos libre o con rutina.
            </p>
          </div>
          <span className="shrink-0 text-sm font-bold text-primary bg-white border border-orange-200 px-4 py-2 rounded-xl">
            Entrar →
          </span>
        </Link>

        <div className="flex flex-wrap gap-3 mb-8">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaModal(cat)}
              className="relative bg-white hover:bg-primary hover:text-white px-6 py-3 rounded-full border-2 border-gray-300 hover:border-primary transition font-semibold text-lg shadow-md hover:shadow-lg pr-8"
            >
              {cat}
              <RutinaCountBadge
                count={getTotalPorCategoria(cat)}
                pulse={ultimaCategoriaAgregada === cat}
                className="absolute -top-1.5 -right-1"
              />
            </button>
          ))}
        </div>

        {categoriaModal && (
          <EjerciciosModal
            categoria={categoriaModal}
            ejercicios={ejerciciosModal}
            onClose={() => setCategoriaModal(null)}
          />
        )}

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary mb-4">Ejercicios Destacados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {todosLosEjercicios.slice(0, 6).map((ejercicio) => {
              const enRutina = getCantidad(ejercicio.id) > 0;
              return (
              <div
                key={ejercicio.id}
                className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden ${
                  enRutina ? "ring-2 ring-primary/40" : ""
                }`}
              >
                <div className="absolute top-3 left-3 z-10">
                  <EjercicioRutinaControls ejercicioId={ejercicio.id} showBadge={false} />
                </div>
                <div className="relative h-48 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                  <span className="text-6xl">💪</span>
                  {enRutina && (
                    <div className="absolute top-3 right-3 z-10">
                      <RutinaCountBadge
                        count={1}
                        pulse={ultimaCategoriaAgregada === ejercicio.categoria}
                      />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-secondary pr-2">{ejercicio.nombre}</h3>
                    <span
                      className={`px-3 py-1 rounded text-sm font-semibold shrink-0 ${
                        ejercicio.nivel === "Principiante"
                          ? "bg-green-100 text-green-700"
                          : ejercicio.nivel === "Intermedio"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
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
                  <Link
                    href={`/ejercicios/${ejercicio.id}`}
                    className="block w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition text-sm text-center"
                  >
                    Ver Detalles
                  </Link>
                </div>
              </div>
            );
            })}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <h2 className="text-2xl font-bold text-secondary">
              Todos los ejercicios ({ejerciciosFiltrados.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                placeholder="Buscar ejercicio..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-w-[200px]"
              />
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="Todas">Todas las categorías</option>
                {categorias.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="Todos">Todos los tipos</option>
                {TIPOS_ENTRENAMIENTO.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {ejerciciosFiltrados.map((ejercicio) => {
              const enRutina = getCantidad(ejercicio.id) > 0;
              return (
              <div
                key={ejercicio.id}
                className={`relative bg-white rounded-lg border transition p-3 pt-9 ${
                  enRutina
                    ? "border-primary/40 shadow-sm"
                    : "border-gray-200 hover:border-primary/40 hover:shadow-md"
                }`}
              >
                <div className="absolute top-2 left-2 z-10">
                  <EjercicioRutinaControls ejercicioId={ejercicio.id} />
                </div>
                {enRutina && (
                  <div className="absolute top-2 right-2 z-10">
                    <RutinaCountBadge count={1} />
                  </div>
                )}
                <Link href={`/ejercicios/${ejercicio.id}`} className="block">
                  <p className="font-semibold text-secondary text-sm leading-snug mb-1">
                    {ejercicio.nombre}
                  </p>
                  <p className="text-xs text-gray-500 mb-1">{ejercicio.categoria}</p>
                  <span
                    className={`inline-block text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                      ejercicio.nivel === "Principiante"
                        ? "bg-green-100 text-green-700"
                        : ejercicio.nivel === "Intermedio"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {ejercicio.nivel}
                  </span>
                </Link>
              </div>
            );
            })}
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-secondary">¿Cómo funciona la biblioteca?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl mb-2">🎥</div>
              <h3 className="font-bold mb-2">Videos HD</h3>
              <p className="text-gray-600 text-sm">Tutoriales completos con explicaciones paso a paso</p>
            </div>
            <div>
              <div className="text-4xl mb-2">🖼️</div>
              <h3 className="font-bold mb-2">GIFs Animados</h3>
              <p className="text-gray-600 text-sm">Visualiza la forma correcta en movimiento</p>
            </div>
            <div>
              <div className="text-4xl mb-2">📝</div>
              <h3 className="font-bold mb-2">Descripciones Pro</h3>
              <p className="text-gray-600 text-sm">Información técnica detallada y anatomía</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
