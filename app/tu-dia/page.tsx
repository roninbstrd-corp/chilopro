"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRutina } from "@/contexts/RutinaContext";
import { buildPlanSesion } from "@/lib/ready-start/build-session";
import { diaRutinaHoy } from "@/lib/sin-pesas";
import {
  aguaRecomendadaMl,
  evaluarIngesta,
  getAguaHoy,
  getPerfil,
  getRegistro,
  hoyISO,
  metasDiarias,
  setPerfil,
  sumarMacros,
  type PerfilNutricional,
} from "@/lib/comida";

const PERFIL_DEFAULT: PerfilNutricional = {
  edad: 28,
  pesoKg: 75,
  alturaCm: 175,
  sexo: "hombre",
  actividad: "moderado",
  objetivo: "mantener",
};

export default function TuDiaPage() {
  const hoy = hoyISO();
  const { getCategoriasParaFecha, items } = useRutina();
  const [perfil, setPerfilState] = useState<PerfilNutricional>(PERFIL_DEFAULT);
  const [editPerfil, setEditPerfil] = useState(false);
  const [agua, setAgua] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPerfilState(getPerfil() ?? PERFIL_DEFAULT);
    setAgua(getAguaHoy());
  }, []);

  const categorias = getCategoriasParaFecha(hoy);
  const plan = useMemo(
    () => buildPlanSesion(hoy, categorias, items),
    [hoy, categorias, items]
  );

  const comidasHoy = useMemo(
    () => getRegistro().filter((r) => r.fecha === hoy),
    [hoy, agua, saved]
  );
  const macrosHoy = useMemo(
    () => sumarMacros(comidasHoy.map((c) => c.macros)),
    [comidasHoy]
  );
  const metas = useMemo(() => metasDiarias(perfil), [perfil]);
  const evalComida = evaluarIngesta(macrosHoy, metas);
  const metaAgua = aguaRecomendadaMl(
    perfil.pesoKg,
    perfil.edad,
    perfil.actividad !== "sedentario"
  );
  const pctAgua = Math.min(100, Math.round((agua / metaAgua) * 100));
  const sinPesasHoy = diaRutinaHoy();

  const guardarPerfil = () => {
    setPerfil(perfil);
    setEditPerfil(false);
    setSaved((s) => !s);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/60 via-stone-50 to-amber-50/40 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-secondary mb-1">
          Tu <span className="text-primary">día</span>
        </h1>
        <p className="text-gray-600 text-sm mb-8">
          {new Date().toLocaleDateString("es-MX", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>

        {/* Perfil */}
        <section className="bg-white rounded-2xl border shadow-sm p-5 mb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-secondary">Tu perfil</h2>
            <button
              type="button"
              onClick={() => setEditPerfil((v) => !v)}
              className="text-xs font-semibold text-primary"
            >
              {editPerfil ? "Cerrar" : "Editar"}
            </button>
          </div>
          {editPerfil ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                className="col-span-2 sm:col-span-3 bg-secondary text-white py-2.5 rounded-xl font-bold text-sm"
              >
                Guardar perfil
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-600">
              {perfil.edad} años · {perfil.pesoKg} kg · {perfil.alturaCm} cm · Meta ≈{" "}
              <strong>{metas.kcal} kcal</strong> · Agua <strong>{metaAgua} ml</strong>
            </p>
          )}
        </section>

        {/* Entrenamiento */}
        <section className="bg-white rounded-2xl border shadow-sm p-5 mb-6">
          <div className="flex justify-between items-start mb-3">
            <h2 className="font-bold text-secondary">🏋️ Entrenamiento de hoy</h2>
            <Link href="/rutinas" className="text-xs text-primary font-semibold">
              Rutinas →
            </Link>
          </div>
          {plan.esDescanso ? (
            <p className="text-sm text-gray-600">Día de descanso en tu plan. Recupera bien.</p>
          ) : (
            <>
              <p className="text-sm text-gray-700 mb-2">
                Grupos:{" "}
                <strong>{plan.categorias.join(", ") || "Sin categoría"}</strong>
              </p>
              {plan.ejercicios.length > 0 ? (
                <ul className="space-y-1.5 mb-3">
                  {plan.ejercicios.map((ej) => (
                    <li key={ej.id} className="text-sm flex justify-between">
                      <span>{ej.nombre}</span>
                      <span className="text-gray-500 text-xs">
                        {ej.series}×{ej.repeticiones}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-amber-800 bg-amber-50 rounded-lg px-3 py-2 mb-3">
                  Toca {plan.categorias.join(" / ")} pero aún no hay ejercicios en rutina.{" "}
                  <Link href="/ejercicios" className="font-semibold underline">
                    Agregar ejercicios
                  </Link>
                </p>
              )}
            </>
          )}
          <div className="border-t pt-3 mt-3">
            <p className="text-xs font-bold text-gray-500 mb-1">Sin pesas (rutina del día)</p>
            <p className="text-sm text-secondary font-semibold">{sinPesasHoy.etiqueta}</p>
            <p className="text-xs text-gray-500">{sinPesasHoy.descripcion}</p>
            <Link
              href="/ejercicios/sin-pesas"
              className="text-xs text-primary font-semibold mt-1 inline-block"
            >
              Ir a sin pesas →
            </Link>
          </div>
          <Link
            href="/ejercicios"
            className="mt-4 inline-block bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl"
          >
            🎧 Ready & Start
          </Link>
        </section>

        {/* Comida */}
        <section className="bg-white rounded-2xl border shadow-sm p-5 mb-6">
          <div className="flex justify-between items-start mb-3">
            <h2 className="font-bold text-secondary">🍽️ Comidas de hoy</h2>
            <Link href="/comida/registro" className="text-xs text-primary font-semibold">
              Registro →
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              ["kcal", `${macrosHoy.kcal}/${metas.kcal}`],
              ["P", `${macrosHoy.proteina}g`],
              ["G", `${macrosHoy.grasas}g`],
              ["C", `${macrosHoy.carbos}g`],
            ].map(([l, v]) => (
              <div key={l} className="bg-stone-50 rounded-lg p-2 text-center">
                <p className="text-[10px] text-gray-500 font-bold">{l}</p>
                <p className="text-sm font-bold text-secondary">{v}</p>
              </div>
            ))}
          </div>
          <p
            className={`text-xs rounded-lg px-3 py-2 mb-3 ${
              evalComida.tono === "ok"
                ? "bg-emerald-50 text-emerald-900"
                : "bg-amber-50 text-amber-900"
            }`}
          >
            {evalComida.mensaje}
          </p>
          {comidasHoy.length === 0 ? (
            <p className="text-sm text-gray-500">
              Sin registros.{" "}
              <Link href="/comida/platillos" className="text-primary font-semibold">
                Agregar desde Platillos
              </Link>
            </p>
          ) : (
            <ul className="space-y-2">
              {comidasHoy.map((c) => (
                <li
                  key={c.id}
                  className="flex items-center gap-2 text-sm border-b border-stone-100 pb-2"
                >
                  <span>{c.emoji}</span>
                  <span className="flex-1">{c.nombre}</span>
                  <span className="text-xs text-gray-500">{c.hora}</span>
                  <span className="text-xs font-bold text-amber-800">{c.macros.kcal}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Agua */}
        <section className="bg-gradient-to-br from-sky-500 to-cyan-700 text-white rounded-2xl p-5 shadow-lg mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-bold">💧 Agua hoy</h2>
              <p className="text-2xl font-bold mt-1">
                {agua} / {metaAgua} ml
              </p>
              <div className="h-2 rounded-full bg-white/25 mt-2 overflow-hidden max-w-xs">
                <div className="h-full bg-white rounded-full" style={{ width: `${pctAgua}%` }} />
              </div>
            </div>
            <Link
              href="/comida/bebida"
              className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-semibold"
            >
              + Agua
            </Link>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/comida/platillos?tab=mios"
            className="text-sm font-semibold bg-white border px-4 py-2 rounded-xl"
          >
            Platillos
          </Link>
          <Link
            href="/comida/platillos?tab=mios"
            className="text-sm font-semibold bg-white border px-4 py-2 rounded-xl"
          >
            Mi biblioteca →
          </Link>
          <Link
            href="/comida/compras"
            className="text-sm font-semibold bg-white border px-4 py-2 rounded-xl"
          >
            Compras
          </Link>
        </div>
      </div>
    </div>
  );
}
