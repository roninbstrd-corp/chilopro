"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ComidaNav from "@/components/ComidaNav";
import TarjetaComida from "@/components/comida/TarjetaComida";
import {
  addDespensaItem,
  getCatalogoCompleto,
  getConfigAviso,
  getDespensa,
  ideasParaProducto,
  setConfigAviso,
  toggleDespensa,
  type ConfigAvisoCompra,
  type ItemDespensa,
} from "@/lib/comida";

export default function DespensaPage() {
  const [items, setItems] = useState<ItemDespensa[]>([]);
  const [nuevo, setNuevo] = useState("");
  const [tipoNuevo, setTipoNuevo] = useState<"alimento" | "bebida">("alimento");
  const [sel, setSel] = useState<ItemDespensa | null>(null);
  const [filtro, setFiltro] = useState<"todos" | "alimento" | "bebida">("todos");
  const [aviso, setAviso] = useState<ConfigAvisoCompra>({
    modo: "dias",
    diasAnticipacion: 3,
    diaPago: 15,
  });
  const [showAviso, setShowAviso] = useState(false);

  const catalogo = useMemo(() => getCatalogoCompleto(), [items, sel]);

  useEffect(() => {
    setItems(getDespensa());
    setAviso(getConfigAviso());
  }, []);

  const visibles = useMemo(() => {
    if (filtro === "todos") return items;
    return items.filter((i) => (i.tipo ?? "alimento") === filtro);
  }, [items, filtro]);

  const ideas = useMemo(() => {
    if (!sel) return [];
    return ideasParaProducto(sel.nombre, catalogo).slice(0, 6);
  }, [sel, catalogo]);

  const add = () => {
    if (!nuevo.trim()) return;
    setItems(addDespensaItem(nuevo.trim(), tipoNuevo));
    setNuevo("");
  };

  const guardarAviso = () => {
    setConfigAviso(aviso);
    setShowAviso(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Despensa / Refrigerador</h1>
        <p className="text-sm text-gray-600 mb-4">
          Registro visual de lo que tienes — comida y bebidas. Toca un producto para ver qué puedes
          cocinar.
        </p>
        <ComidaNav />

        <div className="flex flex-wrap gap-2 mb-4">
          <button
            type="button"
            onClick={() => setShowAviso(true)}
            className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl"
          >
            Próxima compra
          </button>
          <Link
            href="/comida/compras"
            className="bg-white border text-sm font-semibold px-4 py-2 rounded-xl"
          >
            Lista de compras
          </Link>
          {(["todos", "alimento", "bebida"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFiltro(f)}
              className={`text-xs font-bold px-3 py-2 rounded-xl border ${
                filtro === f ? "bg-secondary text-white border-secondary" : "bg-white"
              }`}
            >
              {f === "todos" ? "Todo" : f === "alimento" ? "🍎 Alimentos" : "💧 Bebidas"}
            </button>
          ))}
        </div>

        {showAviso && (
          <div className="bg-white border rounded-2xl p-5 mb-6 shadow-sm space-y-3">
            <h2 className="font-bold text-secondary">¿Cuándo avisarte?</h2>
            <select
              value={aviso.modo}
              onChange={(e) =>
                setAviso({ ...aviso, modo: e.target.value as ConfigAvisoCompra["modo"] })
              }
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="dias">Días de anticipación</option>
              <option value="semanal">Semanalmente</option>
              <option value="quincenal">Quincenalmente</option>
              <option value="dia_pago">Cerca del día de pago</option>
            </select>
            {aviso.modo === "dias" && (
              <input
                type="number"
                min={1}
                max={30}
                value={aviso.diasAnticipacion}
                onChange={(e) =>
                  setAviso({ ...aviso, diasAnticipacion: Number(e.target.value) || 3 })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            )}
            <button
              type="button"
              onClick={guardarAviso}
              className="w-full bg-secondary text-white py-2 rounded-xl font-bold text-sm"
            >
              Guardar
            </button>
          </div>
        )}

        <div className="flex gap-2 mb-6">
          <select
            value={tipoNuevo}
            onChange={(e) => setTipoNuevo(e.target.value as "alimento" | "bebida")}
            className="border rounded-xl px-2 py-2 text-sm"
          >
            <option value="alimento">Alimento</option>
            <option value="bebida">Bebida</option>
          </select>
          <input
            value={nuevo}
            onChange={(e) => setNuevo(e.target.value)}
            placeholder="Ej: Pasta, agua, huevos…"
            className="flex-1 border rounded-xl px-3 py-2 text-sm"
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <button
            type="button"
            onClick={add}
            className="bg-secondary text-white px-4 rounded-xl font-bold"
          >
            +
          </button>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            {visibles.length === 0 ? (
              <p className="text-sm text-gray-500 py-12 text-center">
                Despensa vacía. Agrega lo que tienes en casa.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {visibles.map((it) => (
                  <button
                    key={it.ingredienteId}
                    type="button"
                    onClick={() => setSel(it)}
                    className={`text-left rounded-2xl border-2 p-4 transition ${
                      sel?.ingredienteId === it.ingredienteId
                        ? "border-primary bg-orange-50 shadow-md"
                        : "border-stone-200 bg-white hover:border-primary/40"
                    }`}
                  >
                    <span className="text-3xl block mb-2">{it.emoji ?? "📦"}</span>
                    <p className="font-bold text-sm text-secondary leading-snug">{it.nombre}</p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {it.cantidad} · {it.tipo === "bebida" ? "Bebida" : "Alimento"}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            {sel ? (
              <div className="bg-white border rounded-2xl p-5 shadow-sm sticky top-4">
                <span className="text-4xl">{sel.emoji}</span>
                <h2 className="font-bold text-lg text-secondary mt-2">{sel.nombre}</h2>
                <p className="text-xs text-gray-500 mb-4">
                  Ideas de qué hacer con esto en tu cocina:
                </p>
                {ideas.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Aún no hay recetas que lo usen. Explora{" "}
                    <Link href="/comida/platillos" className="text-primary font-semibold">
                      platillos
                    </Link>
                    .
                  </p>
                ) : (
                  <div className="space-y-3">
                    {ideas.map((item) => (
                      <Link
                        key={item.id}
                        href={`/comida/item/${encodeURIComponent(item.id)}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 border border-stone-100"
                      >
                        <span className="text-2xl">{item.emoji}</span>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-secondary truncate">
                            {item.nombre}
                          </p>
                          <p className="text-[10px] text-gray-500">{item.macros.kcal} kcal</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setItems(toggleDespensa(sel.nombre, false));
                    setSel(null);
                  }}
                  className="mt-4 text-xs text-red-600 font-semibold"
                >
                  Se acabó — quitar de despensa
                </button>
              </div>
            ) : (
              <div className="bg-stone-100 border border-dashed border-stone-300 rounded-2xl p-8 text-center text-sm text-gray-500">
                Selecciona un producto para ver ideas de platillos y licuados.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
