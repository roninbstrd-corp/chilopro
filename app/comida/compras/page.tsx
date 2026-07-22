"use client";

import { useEffect, useMemo, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import {
  PRODUCTOS_EJEMPLO,
  addCompra,
  addRecetaNueva,
  getCantidadCompra,
  getCompras,
  marcarComprado,
  quitarUnaCompra,
  type ItemCompra,
} from "@/lib/comida";

export default function ComprasPage() {
  const [lista, setLista] = useState<ItemCompra[]>([]);
  const [custom, setCustom] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [, setTick] = useState(0);

  const refresh = () => {
    setLista(getCompras());
    setTick((t) => t + 1);
  };

  useEffect(() => {
    refresh();
  }, []);

  const cantidades = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of PRODUCTOS_EJEMPLO) {
      map[p.id] = getCantidadCompra(p.nombre);
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lista]);

  const add = (nombre: string, origen?: string, kcalUnidad?: number) => {
    setLista(addCompra(nombre, origen, { kcalUnitaria: kcalUnidad }));
    refresh();
  };

  const quitar = (nombre: string) => {
    setLista(quitarUnaCompra(nombre));
    refresh();
  };

  const pendientes = lista.filter((c) => !c.comprado);
  const hechos = lista.filter((c) => c.comprado);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/60 to-stone-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Compras</h1>
        <p className="text-sm text-gray-600 mb-4">
          Productos para comidas y recetas. Usa + / − en ejemplos rápidos y mira las kcal.
        </p>
        <ComidaNav />

        <div className="flex gap-2 mb-6">
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Producto personalizado…"
            className="flex-1 border rounded-xl px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => {
              if (!custom.trim()) return;
              add(custom.trim(), "manual");
              setCustom("");
            }}
            className="bg-primary text-white px-4 rounded-xl font-bold"
          >
            +
          </button>
        </div>

        <h2 className="font-bold text-secondary mb-2 text-sm">Ejemplos rápidos</h2>
        <div className="grid sm:grid-cols-2 gap-2 mb-8">
          {PRODUCTOS_EJEMPLO.map((p) => {
            const qty = cantidades[p.id] ?? 0;
            const kcalTotal = p.kcalUnidad * Math.max(1, qty || 1);
            return (
              <div
                key={p.id}
                className={`bg-white border rounded-xl px-3 py-2.5 flex items-center gap-2 transition ${
                  qty > 0 ? "border-primary/40 ring-1 ring-primary/20" : "border-stone-200"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-secondary truncate">{p.nombre}</p>
                    {qty > 0 && (
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full shrink-0">
                        ✓ {qty}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {p.kcalUnidad} kcal / unidad
                    {qty > 0 && (
                      <span className="text-gray-500">
                        {" "}
                        · {qty} = {p.kcalUnidad * qty} kcal
                      </span>
                    )}
                    {qty === 0 && (
                      <span className="text-gray-400"> · 1 = {kcalTotal} kcal</span>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addRecetaNueva(p.nombre, "compras");
                    setToast(`Idea guardada: ${p.nombre}`);
                    setTimeout(() => setToast(null), 1800);
                  }}
                  className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-1 rounded-lg shrink-0"
                >
                  + Receta
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={qty === 0}
                    onClick={() => quitar(p.nombre)}
                    className="w-7 h-7 rounded-full border border-stone-300 text-secondary font-bold disabled:opacity-30"
                  >
                    −
                  </button>
                  <span className="w-5 text-center text-xs font-bold text-secondary">{qty}</span>
                  <button
                    type="button"
                    onClick={() => add(p.nombre, "ejemplo", p.kcalUnidad)}
                    className="w-7 h-7 rounded-full bg-primary text-white font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <h2 className="font-bold text-secondary mb-3">
          Próximas compras ({pendientes.length} líneas)
        </h2>
        <div className="space-y-2 mb-8">
          {pendientes.length === 0 && (
            <p className="text-sm text-gray-500">Lista vacía — suma desde licuados o aquí.</p>
          )}
          {pendientes.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-amber-100 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <span className="text-amber-600">🕒</span>
              <div className="flex-1">
                <p className="font-semibold text-sm text-secondary">
                  {c.nombre}
                  {(c.cantidad ?? 1) > 1 && (
                    <span className="text-primary ml-1">×{c.cantidad}</span>
                  )}
                </p>
                <p className="text-[10px] text-gray-400">
                  {c.kcalUnitaria != null && (
                    <span>
                      ≈ {c.kcalUnitaria * (c.cantidad ?? 1)} kcal total ·{" "}
                    </span>
                  )}
                  desde {new Date(c.agregadoEn).toLocaleDateString("es-MX")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLista(marcarComprado(c.id));
                  refresh();
                }}
                className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg"
              >
                Ya lo compré
              </button>
            </div>
          ))}
        </div>

        {hechos.length > 0 && (
          <>
            <h2 className="font-bold text-gray-500 mb-2 text-sm">Comprados (en despensa)</h2>
            <ul className="text-sm text-gray-600 space-y-1">
              {hechos.slice(0, 10).map((c) => (
                <li key={c.id}>
                  ✓ {c.nombre}
                  {(c.cantidad ?? 1) > 1 ? ` ×${c.cantidad}` : ""}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-secondary text-white px-4 py-2 rounded-xl text-sm z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
