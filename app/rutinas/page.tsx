"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { formatDateKey, useRutina } from "@/contexts/RutinaContext";
import EjercicioRutinaControls from "@/components/EjercicioRutinaControls";
import RutinaCountBadge from "@/components/RutinaCountBadge";
import CalendarioPlanModal from "@/components/CalendarioPlanModal";
import { todosLosEjercicios, CATEGORIAS_EJERCICIOS } from "@/lib/ejercicios";
import {
  COLORES_CATEGORIA,
  DIAS_SEMANA,
  type CategoriaMuscular,
  type DiaSemana,
  formatearFechaLarga,
} from "@/lib/plan-semanal";

const ICONOS_CATEGORIA: Record<string, string> = {
  Pecho: "🫁",
  Espalda: "🔙",
  Piernas: "🦵",
  Brazos: "💪",
  Core: "🎯",
  Cardio: "❤️",
};

const ORDEN_SEMANA: DiaSemana[] = [1, 2, 3, 4, 5, 6, 0];

function formatDateForInput(date: Date) {
  return formatDateKey(date);
}

export default function RutinasPage() {
  const { user } = useAuth();
  const {
    items,
    limpiarRutina,
    limpiarCategoria,
    agendarDia,
    calendar,
    quitarAgenda,
    totalEjercicios,
    conteoPorCategoria,
    ultimaCategoriaAgregada,
    getTotalPorCategoria,
    getCategoriaParaFecha,
    getCategoriasParaFecha,
    getDiasParaCategoria,
    planSemanal,
    entradasParaFecha,
  } = useRutina();

  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaMuscular>(
    CATEGORIAS_EJERCICIOS[0]
  );
  const [fechaAgenda, setFechaAgenda] = useState(
    formatDateForInput(new Date(Date.now() + 24 * 60 * 60 * 1000))
  );
  const [tituloAgenda, setTituloAgenda] = useState("Mi rutina");
  const [mensaje, setMensaje] = useState("");
  const [modalCalendario, setModalCalendario] = useState(false);
  const seccionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const categoriasDelDia = getCategoriasParaFecha(fechaAgenda);
  const categoriaDelDia = categoriasDelDia[0] ?? null;
  const entradasFecha = entradasParaFecha(fechaAgenda);

  useEffect(() => {
    const cat = getCategoriaParaFecha(fechaAgenda);
    if (cat) {
      setCategoriaActiva(cat);
      setTituloAgenda(`Rutina de ${cat}`);
    }
  }, [fechaAgenda, getCategoriaParaFecha]);

  useEffect(() => {
    if (ultimaCategoriaAgregada) {
      setCategoriaActiva(ultimaCategoriaAgregada as CategoriaMuscular);
      seccionRefs.current[ultimaCategoriaAgregada]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [ultimaCategoriaAgregada]);

  const ejerciciosPorCategoria = useMemo(() => {
    const map: Record<string, Array<(typeof todosLosEjercicios)[0] & { cantidad: number }>> = {};
    for (const cat of CATEGORIAS_EJERCICIOS) map[cat] = [];
    for (const item of items) {
      const ej = todosLosEjercicios.find((e) => e.id === item.ejercicioId);
      if (ej) map[ej.categoria]?.push({ ...ej, cantidad: item.cantidad });
    }
    return map;
  }, [items]);

  const categoriaAgendar = categoriaDelDia || categoriaActiva;
  const ejerciciosActivos = ejerciciosPorCategoria[categoriaAgendar] || [];

  const agendarCategoria = () => {
    const lista = ejerciciosPorCategoria[categoriaAgendar] || [];
    if (lista.length === 0) {
      setMensaje(`No hay ejercicios en rutina de ${categoriaAgendar}.`);
      setTimeout(() => setMensaje(""), 3000);
      return;
    }
    agendarDia(
      fechaAgenda,
      lista.map((e) => e.id),
      tituloAgenda || `Rutina de ${categoriaAgendar}`
    );
    setMensaje(`Rutina de ${categoriaAgendar} agendada para ${fechaAgenda}`);
    setTimeout(() => setMensaje(""), 3000);
  };

  const proximasAgendas = [...calendar]
    .filter((e) => e.date >= formatDateKey(new Date()))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 8);

  const irACategoria = (cat: string) => {
    setCategoriaActiva(cat as CategoriaMuscular);
    seccionRefs.current[cat]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const etiquetaDias = (cat: CategoriaMuscular) => {
    const dias = getDiasParaCategoria(cat);
    if (dias.length === 0) return null;
    return dias.map((d) => DIAS_SEMANA.find((x) => x.key === d)?.corto).join(" · ");
  };

  const colorFecha = categoriaDelDia ? COLORES_CATEGORIA[categoriaDelDia] : null;

  return (
    <div className="py-12 px-4 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/tu-dia"
          className="mb-6 flex items-center gap-3 bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 rounded-2xl p-4 hover:border-primary transition"
        >
          <span className="text-2xl">☀️</span>
          <div>
            <p className="font-bold text-secondary">Tu día</p>
            <p className="text-xs text-gray-600">Resumen de entreno, comidas y agua de hoy</p>
          </div>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-secondary">
              Mis <span className="text-primary">Rutinas</span>
            </h1>
            <p className="text-gray-600 mt-2">
              {user
                ? `${user.nombre} — ${totalEjercicios} ejercicio(s) en total`
                : `${totalEjercicios} ejercicio(s) (modo invitado)`}
            </p>
          </div>
          <Link
            href="/ejercicios"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            + Explorar ejercicios
          </Link>
        </div>

        {mensaje && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
            {mensaje}
          </div>
        )}

        <div className="grid lg:grid-cols-[240px_1fr_300px] gap-6">
          {/* Sidebar */}
          <aside className="bg-white rounded-xl shadow-lg p-4 h-fit lg:sticky lg:top-24">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-1">
              Tu semana
            </h2>
            <div className="grid grid-cols-7 gap-0.5 mb-4 p-2 bg-slate-50 rounded-lg">
              {ORDEN_SEMANA.map((dow) => {
                const dia = DIAS_SEMANA.find((d) => d.key === dow)!;
                const cats = planSemanal[dow] ?? [];
                const cat = cats[0];
                const col = cat ? COLORES_CATEGORIA[cat] : null;
                const esHoy = dow === new Date().getDay();
                return (
                  <button
                    key={dow}
                    type="button"
                    onClick={() => cat && irACategoria(cat)}
                    title={
                      cats.length
                        ? `${dia.nombre}: ${cats.join(" + ")}`
                        : `${dia.nombre}: Descanso`
                    }
                    className={`flex flex-col items-center py-1.5 rounded-md transition ${
                      esHoy ? "ring-2 ring-indigo-400 ring-offset-1" : ""
                    } ${cat ? "hover:scale-105" : ""}`}
                    style={{ backgroundColor: col?.light ?? "transparent" }}
                  >
                    <span className="text-[9px] font-bold text-gray-500">{dia.corto}</span>
                    {cat ? (
                      <span
                        className="w-2 h-2 rounded-full mt-0.5"
                        style={{ backgroundColor: col!.bg }}
                      />
                    ) : (
                      <span className="text-[8px] text-gray-300 mt-0.5">—</span>
                    )}
                  </button>
                );
              })}
            </div>

            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-1 mt-2">
              Por grupo muscular
            </h2>
            <nav className="flex flex-col gap-1">
              {CATEGORIAS_EJERCICIOS.map((cat) => {
                const count = getTotalPorCategoria(cat);
                const activa = categoriaActiva === cat;
                const pulse = ultimaCategoriaAgregada === cat;
                const dias = etiquetaDias(cat as CategoriaMuscular);
                const col = COLORES_CATEGORIA[cat as CategoriaMuscular];

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => irACategoria(cat)}
                    className={`relative flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-left text-sm transition border-l-4 ${
                      activa
                        ? "bg-slate-100 text-secondary shadow-sm font-bold"
                        : "text-gray-700 hover:bg-gray-50 border-l-transparent"
                    }`}
                    style={
                      activa
                        ? { borderLeftColor: col.bg, backgroundColor: col.light }
                        : { borderLeftColor: "transparent" }
                    }
                  >
                    <span className="flex flex-col min-w-0 gap-0.5">
                      <span className="flex items-center gap-1.5">
                        <span className="shrink-0">{ICONOS_CATEGORIA[cat]}</span>
                        <span className="truncate">{cat}</span>
                      </span>
                      {dias && (
                        <span className="text-[10px] font-semibold text-gray-500 pl-6">
                          📅 {dias}
                        </span>
                      )}
                    </span>
                    <RutinaCountBadge count={count} pulse={pulse} />
                  </button>
                );
              })}
            </nav>

            {totalEjercicios > 0 && (
              <button
                type="button"
                onClick={limpiarRutina}
                className="mt-4 w-full text-xs text-red-600 hover:text-red-700 font-semibold py-2 border-t border-gray-100"
              >
                Vaciar todas las rutinas
              </button>
            )}
          </aside>

          {/* Contenido */}
          <div className="space-y-6">
            {CATEGORIAS_EJERCICIOS.map((cat) => {
              const lista = ejerciciosPorCategoria[cat] || [];
              const count = conteoPorCategoria[cat] || 0;
              const esActiva = categoriaActiva === cat;
              const col = COLORES_CATEGORIA[cat as CategoriaMuscular];
              const dias = etiquetaDias(cat as CategoriaMuscular);

              return (
                <div
                  key={cat}
                  ref={(el) => {
                    seccionRefs.current[cat] = el;
                  }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transition"
                  style={{
                    boxShadow: esActiva ? `0 0 0 2px ${col.border}` : undefined,
                  }}
                >
                  <div
                    className="flex items-center justify-between px-6 py-4 border-b"
                    style={{
                      backgroundColor: esActiva ? col.light : undefined,
                      borderColor: esActiva ? col.border + "40" : undefined,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setCategoriaActiva(cat as CategoriaMuscular)}
                      className="flex items-center gap-3 text-left"
                    >
                      <span className="text-2xl">{ICONOS_CATEGORIA[cat]}</span>
                      <div>
                        <h2 className="text-xl font-bold text-secondary flex items-center gap-2 flex-wrap">
                          Rutina de {cat}
                          <RutinaCountBadge
                            count={count}
                            pulse={ultimaCategoriaAgregada === cat}
                          />
                        </h2>
                        <p className="text-sm text-gray-500">
                          {dias ? (
                            <span>
                              Día(s): <strong>{dias}</strong>
                              {count > 0 && ` · ${count} ejercicio(s)`}
                            </span>
                          ) : count === 0 ? (
                            "Sin día asignado — configura tu plan semanal"
                          ) : (
                            `${count} ejercicio(s) en esta rutina`
                          )}
                        </p>
                      </div>
                    </button>
                    {count > 0 && (
                      <button
                        type="button"
                        onClick={() => limpiarCategoria(cat)}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold shrink-0"
                      >
                        Vaciar
                      </button>
                    )}
                  </div>

                  <div className="p-6">
                    {lista.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <p className="mb-3 text-sm">
                          Cuando te toque <strong>{cat.toLowerCase()}</strong>, agrega ejercicios
                          con <span className="text-[#28C840] font-bold">+</span>.
                        </p>
                        <Link
                          href="/ejercicios"
                          className="text-primary font-semibold text-sm hover:underline"
                        >
                          Ir a ejercicios de {cat} →
                        </Link>
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {lista.map((ej) => (
                          <li
                            key={ej.id}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 transition"
                          >
                            <div className="text-2xl">💪</div>
                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/ejercicios/${ej.id}`}
                                className="font-semibold text-secondary hover:text-primary text-sm truncate block"
                              >
                                {ej.nombre}
                              </Link>
                              <p className="text-xs text-gray-500">{ej.nivel}</p>
                            </div>
                            <EjercicioRutinaControls ejercicioId={ej.id} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Panel agendar */}
          <div className="space-y-4 h-fit lg:sticky lg:top-24">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-bold text-secondary mb-3">Agendar día</h2>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-1">Fecha</label>
                  <input
                    type="date"
                    value={fechaAgenda}
                    onChange={(e) => setFechaAgenda(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                {/* Vista previa del día seleccionado */}
                <div
                  className="rounded-xl p-4 border-2 transition"
                  style={{
                    backgroundColor: colorFecha?.light ?? "#F8FAFC",
                    borderColor: colorFecha?.border ?? "#E2E8F0",
                  }}
                >
                  <p className="text-xs text-gray-500 mb-1 capitalize">
                    {formatearFechaLarga(fechaAgenda)}
                  </p>
                  {categoriasDelDia.length > 0 ? (
                    <>
                      <p className="text-sm font-semibold text-secondary mb-1">Te toca:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {categoriasDelDia.map((cat) => (
                          <span
                            key={cat}
                            className="inline-flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg"
                            style={{
                              backgroundColor: COLORES_CATEGORIA[cat].bg,
                              color: COLORES_CATEGORIA[cat].text,
                            }}
                          >
                            {ICONOS_CATEGORIA[cat]} {cat}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        {categoriasDelDia.reduce(
                          (sum, c) => sum + getTotalPorCategoria(c),
                          0
                        )}{" "}
                        ejercicio(s) en rutina ese día
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">
                      🧘 Día de descanso — sin grupo muscular asignado
                    </p>
                  )}
                  {entradasFecha.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-black/10">
                      <p className="text-xs font-semibold text-gray-600 mb-1">Ya agendado:</p>
                      {entradasFecha.map((e) => (
                        <p key={e.id} className="text-xs text-gray-700">
                          • {e.titulo} ({e.ejercicioIds.length} ej.)
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-1">Título</label>
                  <input
                    type="text"
                    value={tituloAgenda}
                    onChange={(e) => setTituloAgenda(e.target.value)}
                    placeholder={`Rutina de ${categoriaAgendar}`}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setModalCalendario(true)}
                  className="w-full text-indigo-600 hover:text-indigo-800 text-sm font-semibold py-2 border border-indigo-200 hover:border-indigo-300 rounded-lg transition bg-indigo-50/50 hover:bg-indigo-50"
                >
                  ⊞ Expandir planificador de rutina
                </button>

                <button
                  type="button"
                  onClick={agendarCategoria}
                  disabled={ejerciciosActivos.length === 0}
                  className="w-full bg-secondary hover:bg-secondary-light text-white py-2.5 rounded-lg font-semibold text-sm transition disabled:opacity-40"
                >
                  Agendar {categoriaAgendar}
                  {ejerciciosActivos.length > 0 && ` (${ejerciciosActivos.length} ej.)`}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-bold text-secondary mb-3">Resumen semanal</h2>
              <ul className="space-y-2">
                {ORDEN_SEMANA.map((dow) => {
                  const dia = DIAS_SEMANA.find((d) => d.key === dow)!;
                  const cats = planSemanal[dow] ?? [];
                  const cat = cats[0];
                  const col = cat ? COLORES_CATEGORIA[cat] : null;
                  return (
                    <li
                      key={dow}
                      className="flex items-center justify-between text-sm py-1.5 border-b border-gray-50 last:border-0"
                    >
                      <span className="font-semibold text-gray-600 w-8">{dia.corto}</span>
                      {cats.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => cat && irACategoria(cat)}
                          className="flex-1 flex items-center justify-between mx-2 hover:opacity-80 gap-1"
                        >
                          <div className="flex flex-wrap gap-0.5">
                            {cats.map((c) => (
                              <span
                                key={c}
                                className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                                style={{
                                  backgroundColor: COLORES_CATEGORIA[c].bg,
                                  color: COLORES_CATEGORIA[c].text,
                                }}
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                          <RutinaCountBadge
                            count={cats.reduce((s, c) => s + (conteoPorCategoria[c] || 0), 0)}
                          />
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 flex-1 mx-2">Descanso</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-bold text-secondary mb-3">Próximas sesiones</h2>
              {proximasAgendas.length === 0 ? (
                <p className="text-sm text-gray-500">No hay sesiones programadas.</p>
              ) : (
                <ul className="space-y-2">
                  {proximasAgendas.map((entry) => {
                    const cat = getCategoriaParaFecha(entry.date);
                    const col = cat ? COLORES_CATEGORIA[cat] : null;
                    return (
                      <li
                        key={entry.id}
                        className="flex items-start justify-between gap-2 text-sm bg-gray-50 rounded-lg p-3"
                      >
                        <div>
                          <p className="font-semibold text-secondary">{entry.date}</p>
                          <p className="text-gray-600 text-xs">
                            {entry.titulo || "Entrenamiento"} · {entry.ejercicioIds.length} ej.
                          </p>
                          {cat && (
                            <span
                              className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: col!.bg, color: col!.text }}
                            >
                              {cat}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => quitarAgenda(entry.id)}
                          className="text-red-500 hover:text-red-700 text-xs shrink-0"
                        >
                          ✕
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {modalCalendario && (
        <CalendarioPlanModal
          fechaInicial={fechaAgenda}
          onClose={() => setModalCalendario(false)}
        />
      )}
    </div>
  );
}
