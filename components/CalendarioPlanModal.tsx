"use client";

import { useCallback, useMemo, useState } from "react";
import {
  COLORES_CATEGORIA,
  DIAS_SEMANA,
  ORDEN_SEMANA_LUN_DOM,
  type CategoriaMuscular,
  type DiaSemana,
  type PlanDia,
  diaSemanaDeFecha,
  formatearDiaYNumero,
  formatearFechaLarga,
  semanasDelMes,
} from "@/lib/plan-semanal";
import { CATEGORIAS_EJERCICIOS, todosLosEjercicios } from "@/lib/ejercicios";
import { formatDateKey, useRutina, type RutinaItem } from "@/contexts/RutinaContext";

interface CalendarioPlanModalProps {
  onClose: () => void;
  fechaInicial?: string;
}

type ModoVista = "fechas" | "semana";
type ModoAccion = "intercambiar" | "copiar" | "agregar";

interface DragPayload {
  date: string;
  categorias: PlanDia;
}

const ESTILO_DESCANSO = {
  bg: "#9CA3AF",
  text: "#ffffff",
  light: "#F3F4F6",
  border: "#6B7280",
};

function ejerciciosParaCategorias(categorias: PlanDia, items: RutinaItem[]) {
  if (categorias.length === 0) return [];
  const set = new Set(categorias);
  return items
    .map((item) => todosLosEjercicios.find((e) => e.id === item.ejercicioId))
    .filter((ej): ej is NonNullable<typeof ej> => !!ej && set.has(ej.categoria as CategoriaMuscular));
}

function ListaEjerciciosSemana({ ejercicios }: { ejercicios: { id: number; nombre: string }[] }) {
  if (ejercicios.length === 0) {
    return (
      <p className="text-[11px] text-gray-400 italic leading-snug">Sin ejercicios</p>
    );
  }

  return (
    <ul className="flex flex-col gap-1">
      {ejercicios.map((ej) => (
        <li
          key={ej.id}
          className="text-[11px] leading-snug text-gray-800 font-medium break-words"
        >
          • {ej.nombre}
        </li>
      ))}
    </ul>
  );
}

function EtiquetasCategoriasFila({ categorias }: { categorias: PlanDia }) {
  if (categorias.length === 0) {
    return (
      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-400 text-white">
        Descanso
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1 justify-end">
      {categorias.map((cat, i) => (
        <span
          key={`${cat}-${i}`}
          className="text-[10px] font-bold leading-tight px-1.5 py-0.5 rounded"
          style={{
            backgroundColor: COLORES_CATEGORIA[cat].bg,
            color: COLORES_CATEGORIA[cat].text,
          }}
        >
          {cat}
        </span>
      ))}
    </div>
  );
}

function EtiquetasCategorias({ categorias, grande = false }: { categorias: PlanDia; grande?: boolean }) {
  if (categorias.length === 0) {
    return (
      <span
        className={`font-semibold leading-tight block mt-auto px-1 py-0.5 rounded bg-gray-400 text-white text-center ${
          grande ? "text-[10px]" : "text-[8px]"
        }`}
      >
        Descanso
      </span>
    );
  }

  const font =
    categorias.length > 2
      ? grande
        ? "text-[9px]"
        : "text-[7px]"
      : grande
      ? "text-[10px]"
      : "text-[8px]";

  return (
    <div className="flex flex-col gap-0.5 mt-0.5 flex-1 justify-end min-h-0 overflow-hidden">
      {categorias.map((cat, i) => (
        <span
          key={`${cat}-${i}`}
          className={`${font} font-bold leading-tight px-1 py-0.5 rounded truncate`}
          style={{
            backgroundColor: COLORES_CATEGORIA[cat].bg,
            color: COLORES_CATEGORIA[cat].text,
          }}
        >
          {cat}
        </span>
      ))}
    </div>
  );
}

const MODOS_ACCION: { id: ModoAccion; label: string; hint: string }[] = [
  {
    id: "intercambiar",
    label: "↔ Intercambiar",
    hint: "Arrastra un día a otro: intercambian su rutina (ej. Pierna ↔ Pecho).",
  },
  {
    id: "copiar",
    label: "📋 Copiar",
    hint: "Arrastra a otro día: copias la rutina sin vaciar el origen (2× Pecho, 2× Descanso…).",
  },
  {
    id: "agregar",
    label: "+ Agregar",
    hint: "Toca un día y elige un grupo abajo para sumarlo (Lunes: Pecho + Brazos).",
  },
];

export default function CalendarioPlanModal({
  onClose,
  fechaInicial,
}: CalendarioPlanModalProps) {
  const {
    items,
    getCategoriasParaFecha,
    asignarFecha,
    agregarCategoriaAFecha,
    asignarDiaSemana,
    intercambiarFechas,
    copiarFechaADia,
    planSemanal,
  } = useRutina();

  const hoy = new Date();
  const [year, setYear] = useState(hoy.getFullYear());
  const [month, setMonth] = useState(hoy.getMonth());
  const [diaSeleccionado, setDiaSeleccionado] = useState<string | null>(fechaInicial ?? null);
  const [modoVista, setModoVista] = useState<ModoVista>("fechas");
  const [modoAccion, setModoAccion] = useState<ModoAccion>("intercambiar");
  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const semanas = useMemo(() => semanasDelMes(year, month), [year, month]);

  const semanaDelDiaSeleccionado = useMemo(() => {
    if (!diaSeleccionado?.includes("-")) return null;
    return semanas.find((week) => week.some((d) => formatDateKey(d) === diaSeleccionado)) ?? null;
  }, [diaSeleccionado, semanas]);

  const dowActivo = useMemo((): DiaSemana | null => {
    if (!diaSeleccionado) return null;
    if (diaSeleccionado.includes("-")) return diaSemanaDeFecha(diaSeleccionado);
    const n = Number(diaSeleccionado);
    return n >= 0 && n <= 6 ? (n as DiaSemana) : null;
  }, [diaSeleccionado]);

  const categoriasParaDow = useCallback(
    (dow: DiaSemana): PlanDia => {
      if (semanaDelDiaSeleccionado) {
        const fecha = semanaDelDiaSeleccionado.find((d) => d.getDay() === dow);
        if (fecha) return getCategoriasParaFecha(formatDateKey(fecha));
      }
      return planSemanal[dow] ?? [];
    },
    [semanaDelDiaSeleccionado, getCategoriasParaFecha, planSemanal]
  );

  const seleccionarDow = (dow: DiaSemana) => {
    if (semanaDelDiaSeleccionado) {
      const fecha = semanaDelDiaSeleccionado.find((d) => d.getDay() === dow);
      setDiaSeleccionado(fecha ? formatDateKey(fecha) : String(dow));
      return;
    }
    setDiaSeleccionado(String(dow));
  };

  const mesLabel = new Date(year, month, 1).toLocaleDateString("es-MX", {
    month: "long",
    year: "numeric",
  });

  const cambiarMes = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  const diaActivoLeyenda = dropTarget || diaSeleccionado;

  const categoriasSel = diaActivoLeyenda
    ? modoVista === "semana"
      ? dowActivo !== null
        ? categoriasParaDow(dowActivo)
        : []
      : getCategoriasParaFecha(diaActivoLeyenda)
    : [];

  const leyendaTitulo = useMemo(() => {
    if (!diaActivoLeyenda) return "—";
    if (modoVista === "semana") {
      if (diaActivoLeyenda.includes("-")) return formatearDiaYNumero(diaActivoLeyenda);
      const dia = DIAS_SEMANA.find((d) => String(d.key) === diaActivoLeyenda);
      return dia?.nombre ?? "—";
    }
    return formatearDiaYNumero(diaActivoLeyenda);
  }, [diaActivoLeyenda, modoVista]);

  const leyendaSubtitulo = useMemo(() => {
    if (!diaActivoLeyenda || modoVista === "semana") {
      if (diaActivoLeyenda?.includes("-")) return formatearFechaLarga(diaActivoLeyenda);
      return "—";
    }
    return formatearFechaLarga(diaActivoLeyenda);
  }, [diaActivoLeyenda, modoVista]);

  const hintAccion = MODOS_ACCION.find((m) => m.id === modoAccion)?.hint ?? "";

  const asignar = (cat: CategoriaMuscular | null) => {
    if (modoVista === "semana") {
      if (dowActivo === null) return;
      const fechaEspecifica = diaSeleccionado?.includes("-") ? diaSeleccionado : null;

      if (fechaEspecifica) {
        if (modoAccion === "agregar" && cat) {
          agregarCategoriaAFecha(fechaEspecifica, cat);
        } else {
          asignarFecha(fechaEspecifica, cat ? [cat] : []);
        }
        return;
      }

      if (modoAccion === "agregar" && cat) {
        const act = [...categoriasParaDow(dowActivo)];
        if (!act.includes(cat)) asignarDiaSemana(dowActivo, [...act, cat]);
      } else {
        asignarDiaSemana(dowActivo, cat ? [cat] : []);
      }
      return;
    }
    const target = diaActivoLeyenda;
    if (!target) return;
    if (modoAccion === "agregar" && cat) {
      agregarCategoriaAFecha(target, cat);
    } else {
      asignarFecha(target, cat ? [cat] : []);
    }
    setDiaSeleccionado(target);
  };

  const onDragStart = (date: string, e: React.DragEvent) => {
    if (modoAccion === "agregar") {
      e.preventDefault();
      return;
    }
    const categorias = getCategoriasParaFecha(date);
    setDragPayload({ date, categorias });
    e.dataTransfer.setData("text/plain", date);
    e.dataTransfer.effectAllowed = modoAccion === "copiar" ? "copy" : "move";
  };

  const onDragEnd = () => {
    setDragPayload(null);
    setDropTarget(null);
  };

  const onDragOverCell = (date: string, e: React.DragEvent) => {
    if (modoAccion === "agregar") return;
    e.preventDefault();
    e.dataTransfer.dropEffect = modoAccion === "copiar" ? "copy" : "move";
    setDropTarget(date);
    if (modoVista === "fechas") setDiaSeleccionado(date);
  };

  const onDropCell = (date: string, e: React.DragEvent) => {
    e.preventDefault();
    if (modoAccion === "agregar") return;
    const from = dragPayload?.date || e.dataTransfer.getData("text/plain");
    if (!from || from === date) return;

    if (modoAccion === "copiar") {
      copiarFechaADia(from, date);
    } else {
      intercambiarFechas(from, date);
    }

    setDragPayload(null);
    setDropTarget(null);
    setDiaSeleccionado(date);
  };

  const renderCeldaMes = (dia: Date) => {
    const key = formatDateKey(dia);
    const categorias = getCategoriasParaFecha(key);
    const esHoy = key === formatDateKey(new Date());
    const sel = diaSeleccionado === key;
    const esDrop = dropTarget === key;
    const esDrag = dragPayload?.date === key;
    const esDescanso = categorias.length === 0;
    const col = categorias[0] ? COLORES_CATEGORIA[categorias[0]] : null;
    const puedeArrastrar = modoAccion !== "agregar";

    return (
      <div
        key={key}
        role="button"
        tabIndex={0}
        draggable={puedeArrastrar}
        onDragStart={(e) => onDragStart(key, e)}
        onDragEnd={onDragEnd}
        onDragOver={(e) => onDragOverCell(key, e)}
        onDragLeave={() => setDropTarget((t) => (t === key ? null : t))}
        onDrop={(e) => onDropCell(key, e)}
        onClick={() => setDiaSeleccionado(key)}
        onKeyDown={(e) => e.key === "Enter" && setDiaSeleccionado(key)}
        className={`h-full min-h-0 rounded-md p-1 text-left border transition flex flex-col ${
          puedeArrastrar ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
        } ${
          esDrop
            ? "border-violet-500 ring-1 ring-violet-300"
            : sel
            ? "border-indigo-500 ring-1 ring-indigo-200"
            : "border-transparent hover:border-gray-300"
        } ${esDrag ? "opacity-45" : ""}`}
        style={{
          backgroundColor: esDescanso
            ? ESTILO_DESCANSO.light
            : col
            ? col.light
            : esHoy
            ? "#F8FAFC"
            : "#FAFAFA",
        }}
      >
        <span
          className={`text-xs font-bold leading-none block shrink-0 ${
            esHoy ? "text-indigo-600" : "text-gray-600"
          }`}
        >
          {dia.getDate()}
        </span>
        <EtiquetasCategorias categorias={categorias} grande />
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full h-[min(94vh,760px)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-4 py-2 flex justify-between items-center shrink-0">
          <h2 className="text-sm font-bold">📚 Planificador de rutina</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-white/90 hover:text-white text-lg w-7 h-7 rounded-full hover:bg-white/20"
          >
            ×
          </button>
        </div>

        <div className="flex border-b border-gray-200 shrink-0 text-[10px]">
          <button
            type="button"
            onClick={() => {
              setModoVista("fechas");
              setDiaSeleccionado(fechaInicial ?? formatDateKey(new Date()));
            }}
            className={`flex-1 py-1.5 font-semibold ${
              modoVista === "fechas"
                ? "text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50"
                : "text-gray-500"
            }`}
          >
            Calendario mensual
          </button>
          <button
            type="button"
            onClick={() => {
              setModoVista("semana");
              if (!diaSeleccionado) setDiaSeleccionado(String(new Date().getDay()));
            }}
            className={`flex-1 py-1.5 font-semibold ${
              modoVista === "semana"
                ? "text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50"
                : "text-gray-500"
            }`}
          >
            Plantilla semanal
          </button>
        </div>

        {/* 3 modos de acción — claros y sin doble clic */}
        <div className="shrink-0 px-2 py-1.5 border-b border-gray-100 bg-gray-50 flex flex-wrap gap-1">
          {MODOS_ACCION.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModoAccion(m.id)}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold transition ${
                modoAccion === m.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="shrink-0 text-[9px] text-gray-500 px-3 py-1 bg-gray-50 border-b border-gray-100 leading-snug">
          {hintAccion}
        </p>

        <div className="flex-1 min-h-0 flex flex-col overflow-hidden px-2 pt-2 pb-1">
          {modoVista === "fechas" && (
            <div className="flex flex-col flex-1 min-h-0">
              <div className="flex items-center justify-between mb-1 shrink-0">
                <button
                  type="button"
                  onClick={() => cambiarMes(-1)}
                  className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-semibold"
                >
                  ←
                </button>
                <h3 className="font-semibold text-secondary capitalize text-xs">{mesLabel}</h3>
                <button
                  type="button"
                  onClick={() => cambiarMes(1)}
                  className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-semibold"
                >
                  →
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-1 shrink-0">
                {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                  <div key={d} className="text-center text-[10px] font-bold text-gray-500">
                    {d}
                  </div>
                ))}
              </div>

              <div
                className="flex-1 grid gap-1 min-h-0"
                style={{ gridTemplateRows: `repeat(${semanas.length}, minmax(0, 1fr))` }}
              >
                {semanas.map((week, wi) => (
                  <div key={wi} className="grid grid-cols-7 gap-1 min-h-0 h-full">
                    {week.map((dia) =>
                      dia.getMonth() === month ? (
                        renderCeldaMes(dia)
                      ) : (
                        <div key={`pad-${wi}-${formatDateKey(dia)}`} className="h-full min-h-0" aria-hidden />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {modoVista === "semana" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex-1 min-h-0 border border-gray-200 rounded-lg overflow-hidden text-[11px] flex flex-col">
                {/* Encabezado de columnas */}
                <div className="grid grid-cols-[76px_1fr_96px] bg-slate-800 text-white shrink-0">
                  <div className="py-2 px-2 text-[10px] font-bold border-r border-slate-700">Día</div>
                  <div className="py-2 px-2 text-[10px] font-bold border-r border-slate-700">
                    Ejercicios
                  </div>
                  <div className="py-2 px-2 text-[10px] font-bold text-right">Grupos</div>
                </div>

                {/* Una fila por día (Lun → Dom) */}
                <div className="flex-1 min-h-0 overflow-y-auto">
                  {ORDEN_SEMANA_LUN_DOM.map((dow) => {
                    const dia = DIAS_SEMANA.find((d) => d.key === dow)!;
                    const cats = categoriasParaDow(dow);
                    const ejercicios = ejerciciosParaCategorias(cats, items);
                    const esDescanso = cats.length === 0;
                    const col = cats[0] ? COLORES_CATEGORIA[cats[0]] : null;
                    const sel = dowActivo === dow;

                    return (
                      <button
                        key={dow}
                        type="button"
                        onClick={() => seleccionarDow(dow)}
                        className={`grid grid-cols-[76px_1fr_96px] w-full text-left border-b border-gray-100 last:border-b-0 transition ${
                          sel ? "ring-2 ring-inset ring-indigo-400 bg-indigo-50/40" : "hover:bg-gray-50"
                        }`}
                        style={{
                          backgroundColor: sel
                            ? undefined
                            : esDescanso
                            ? ESTILO_DESCANSO.light
                            : col?.light ?? "#FAFAFA",
                        }}
                      >
                        <div
                          className={`p-2 border-r border-gray-100 flex flex-col justify-center shrink-0 ${
                            sel ? "bg-indigo-600 text-white" : "bg-slate-100 text-secondary"
                          }`}
                        >
                          <p className={`text-[10px] font-bold leading-none ${sel ? "opacity-90" : "text-gray-500"}`}>
                            {dia.corto}
                          </p>
                          <p className="text-[11px] font-bold leading-tight mt-0.5">{dia.nombre}</p>
                        </div>

                        <div className="p-2 border-r border-gray-100 min-w-0">
                          <ListaEjerciciosSemana ejercicios={ejercicios} />
                        </div>

                        <div className="p-2 flex items-start justify-end min-w-0">
                          <EtiquetasCategoriasFila categorias={cats} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Panel fijo — altura constante para que no salte la ventana */}
        <div className="shrink-0 border-t border-indigo-100 bg-indigo-50/60 px-3 py-2 h-[118px] flex flex-col">
          <div className="flex gap-2 h-[52px] shrink-0">
            <span className="text-indigo-600 text-[11px] font-bold mt-0.5">✓</span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-indigo-600 uppercase tracking-wide h-[14px] leading-[14px]">
                Día seleccionado
              </p>
              <p className="text-[12px] font-bold text-secondary capitalize h-[16px] leading-[16px] truncate">
                {leyendaTitulo}
              </p>
              <p className="text-[11px] text-gray-500 capitalize h-[14px] leading-[14px] truncate">
                {leyendaSubtitulo}
              </p>
              <div className="h-[16px] mt-1 flex items-center gap-1 overflow-hidden">
                {categoriasSel.length > 0 ? (
                  categoriasSel.map((c, i) => (
                    <span
                      key={`${c}-${i}`}
                      className="text-[11px] font-bold px-1.5 py-0 rounded leading-[16px] shrink-0"
                      style={{
                        backgroundColor: COLORES_CATEGORIA[c].bg,
                        color: COLORES_CATEGORIA[c].text,
                      }}
                    >
                      {c}
                    </span>
                  ))
                ) : (
                  <span className="text-[11px] font-semibold px-1.5 py-0 rounded bg-gray-400 text-white leading-[16px]">
                    Descanso
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mt-auto content-start h-[36px] overflow-hidden">
            {CATEGORIAS_EJERCICIOS.map((cat) => {
              const col = COLORES_CATEGORIA[cat];
              const activo = categoriasSel.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  disabled={!diaActivoLeyenda}
                  onClick={() => asignar(cat)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-bold leading-tight disabled:opacity-40 h-[20px] ${
                    activo ? "ring-1 ring-indigo-500" : ""
                  }`}
                  style={{ backgroundColor: col.bg, color: col.text }}
                >
                  {cat}
                </button>
              );
            })}
            <button
              type="button"
              disabled={!diaActivoLeyenda}
              onClick={() => asignar(null)}
              className="px-1.5 py-0.5 rounded text-[11px] font-semibold bg-gray-400 text-white disabled:opacity-40 h-[20px] leading-tight"
            >
              Descanso
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 px-3 py-1.5 bg-gray-50 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-lg font-semibold text-[10px]"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
