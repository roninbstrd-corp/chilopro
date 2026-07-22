"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ComidaNav from "@/components/ComidaNav";
import {
  evaluarIngesta,
  getPerfil,
  getRegistro,
  metasDiarias,
  setPerfil,
  sumarMacros,
  type PeriodoRegistro,
  type PerfilNutricional,
  type RegistroComida,
} from "@/lib/comida";

function enPeriodo(fecha: string, periodo: PeriodoRegistro) {
  const d = new Date(fecha + "T12:00:00");
  const now = new Date();
  if (periodo === "dia") {
    return fecha === now.toISOString().slice(0, 10);
  }
  if (periodo === "semana") {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay());
    start.setHours(0, 0, 0, 0);
    return d >= start;
  }
  if (periodo === "mes") {
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }
  return d.getFullYear() === now.getFullYear();
}

const PERFIL_DEFAULT: PerfilNutricional = {
  edad: 28,
  pesoKg: 75,
  alturaCm: 175,
  sexo: "hombre",
  actividad: "moderado",
  objetivo: "mantener",
};

export default function RegistroPage() {
  const [periodo, setPeriodo] = useState<PeriodoRegistro>("dia");
  const [regs, setRegs] = useState<RegistroComida[]>([]);
  const [perfil, setPerfilState] = useState<PerfilNutricional>(PERFIL_DEFAULT);
  const [editPerfil, setEditPerfil] = useState(false);

  useEffect(() => {
    setRegs(getRegistro());
    setPerfilState(getPerfil() ?? PERFIL_DEFAULT);
  }, []);

  const filtrados = useMemo(
    () => regs.filter((r) => enPeriodo(r.fecha, periodo)),
    [regs, periodo]
  );
  const totales = useMemo(
    () => sumarMacros(filtrados.map((r) => r.macros)),
    [filtrados]
  );
  const metas = useMemo(() => metasDiarias(perfil), [perfil]);
  const evalHoy = evaluarIngesta(totales, metas);

  const guardarPerfil = () => {
    setPerfil(perfil);
    setEditPerfil(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/50 to-stone-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Registro nutricional</h1>
        <p className="text-sm text-gray-600 mb-4">
          Mira tu día, semana, mes o año. Las metas se ajustan a tu peso, altura y edad.
        </p>
        <ComidaNav />

        <div className="bg-white border border-stone-200 rounded-2xl p-5 mb-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h2 className="font-bold text-secondary">Tu cuerpo · metas suaves</h2>
            <button
              type="button"
              onClick={() => setEditPerfil((v) => !v)}
              className="text-xs font-semibold text-primary"
            >
              {editPerfil ? "Cerrar" : "Ajustar perfil"}
            </button>
          </div>
          {editPerfil ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
              {(
                [
                  ["edad", "Edad"],
                  ["pesoKg", "Peso kg"],
                  ["alturaCm", "Altura cm"],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="text-xs font-semibold text-gray-600">
                  {label}
                  <input
                    type="number"
                    value={perfil[k]}
                    onChange={(e) =>
                      setPerfilState({ ...perfil, [k]: Number(e.target.value) || 0 })
                    }
                    className="mt-1 w-full border rounded-lg px-2 py-1.5 text-sm"
                  />
                </label>
              ))}
              <label className="text-xs font-semibold text-gray-600">
                Sexo
                <select
                  value={perfil.sexo}
                  onChange={(e) =>
                    setPerfilState({
                      ...perfil,
                      sexo: e.target.value as PerfilNutricional["sexo"],
                    })
                  }
                  className="mt-1 w-full border rounded-lg px-2 py-1.5 text-sm"
                >
                  <option value="hombre">Hombre</option>
                  <option value="mujer">Mujer</option>
                  <option value="otro">Otro</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-gray-600">
                Actividad
                <select
                  value={perfil.actividad}
                  onChange={(e) =>
                    setPerfilState({
                      ...perfil,
                      actividad: e.target.value as PerfilNutricional["actividad"],
                    })
                  }
                  className="mt-1 w-full border rounded-lg px-2 py-1.5 text-sm"
                >
                  <option value="sedentario">Sedentario</option>
                  <option value="ligero">Ligero</option>
                  <option value="moderado">Moderado</option>
                  <option value="activo">Activo</option>
                  <option value="muy_activo">Muy activo</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-gray-600">
                Objetivo
                <select
                  value={perfil.objetivo}
                  onChange={(e) =>
                    setPerfilState({
                      ...perfil,
                      objetivo: e.target.value as PerfilNutricional["objetivo"],
                    })
                  }
                  className="mt-1 w-full border rounded-lg px-2 py-1.5 text-sm"
                >
                  <option value="mantener">Mantener</option>
                  <option value="bajar">Bajar</option>
                  <option value="subir">Subir</option>
                  <option value="rendimiento">Rendimiento</option>
                </select>
              </label>
              <button
                type="button"
                onClick={guardarPerfil}
                className="col-span-2 sm:col-span-3 bg-secondary text-white py-2 rounded-xl font-bold text-sm"
              >
                Guardar perfil
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-600 mb-3">
              Meta diaria ≈ <strong>{metas.kcal} kcal</strong> · P {metas.proteina}g · G{" "}
              {metas.grasas}g · C {metas.carbos}g · Agua {metas.aguaMl} ml
            </p>
          )}

          <div
            className={`rounded-xl px-4 py-3 text-sm ${
              evalHoy.tono === "ok"
                ? "bg-emerald-50 text-emerald-900"
                : evalHoy.tono === "bajo"
                ? "bg-amber-50 text-amber-900"
                : "bg-orange-50 text-orange-900"
            }`}
          >
            {periodo === "dia" ? evalHoy.mensaje : "Totales del periodo seleccionado abajo."}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {(
            [
              ["dia", "Día"],
              ["semana", "Semana"],
              ["mes", "Mes"],
              ["ano", "Año"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPeriodo(id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                periodo === id
                  ? "bg-secondary text-white border-secondary"
                  : "bg-white border-stone-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            ["kcal", totales.kcal, metas.kcal],
            ["Proteína", `${totales.proteina}g`, `${metas.proteina}g`],
            ["Grasas", `${totales.grasas}g`, `${metas.grasas}g`],
            ["Carbos", `${totales.carbos}g`, `${metas.carbos}g`],
          ].map(([label, val, meta]) => (
            <div key={String(label)} className="bg-white border rounded-xl p-4">
              <p className="text-[10px] uppercase font-bold text-gray-500">{label}</p>
              <p className="text-xl font-bold text-secondary">{val}</p>
              {periodo === "dia" && (
                <p className="text-[10px] text-gray-400">meta {meta}</p>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {filtrados.length === 0 && (
            <p className="text-center text-gray-500 py-10 text-sm">
              Aún no hay registros.{" "}
              <Link href="/comida/menus" className="text-primary font-semibold">
                Ve a Menús y pulsa +
              </Link>
            </p>
          )}
          {filtrados.map((r) => (
            <div
              key={r.id}
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <span className="text-2xl">{r.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-secondary text-sm truncate">{r.nombre}</p>
                <p className="text-[10px] text-gray-500">
                  {r.fecha} · {r.hora}
                </p>
              </div>
              <p className="text-xs font-bold text-amber-800">{r.macros.kcal} kcal</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
