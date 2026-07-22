"use client";

import { useEffect, useMemo, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import TarjetaComida from "@/components/comida/TarjetaComida";
import {
  getBibliotecaUsuario,
  getPlatillosCatalogo,
  guardarItemUsuario,
  itemDesdePlatillo,
  puedeHacerConDespensa,
  tieneEnDespensa,
  type ItemComida,
} from "@/lib/comida";

type Tab = "todos" | "nuevos" | "despensa" | "mios";

export default function PlatillosPage() {
  const [tab, setTab] = useState<Tab>("todos");
  const [lista, setLista] = useState(getPlatillosCatalogo());
  const [biblioteca, setBiblioteca] = useState<ItemComida[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    porcion: "1 porción",
    kcal: 300,
    proteina: 20,
    grasas: 10,
    carbos: 30,
    ingredientes: "",
  });

  const refresh = () => {
    setLista(getPlatillosCatalogo());
    setBiblioteca(getBibliotecaUsuario());
  };

  useEffect(() => {
    refresh();
    if (typeof window === "undefined") return;
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t === "mios" || t === "nuevos" || t === "despensa") setTab(t);
  }, []);

  const filtrados = useMemo(() => {
    if (tab === "mios") return biblioteca;
    let out = lista;
    if (tab === "nuevos") out = out.filter((p) => p.nuevo);
    if (tab === "despensa") {
      out = out
        .filter((p) => p.area === "platillo" && puedeHacerConDespensa(p, tieneEnDespensa).ok)
        .sort(
          (a, b) =>
            puedeHacerConDespensa(b, tieneEnDespensa).tiene -
            puedeHacerConDespensa(a, tieneEnDespensa).tiene
        );
    }
    return out;
  }, [lista, tab, biblioteca]);

  const casiListos = useMemo(
    () =>
      lista
        .filter((p) => p.area === "platillo")
        .filter((p) => {
          const r = puedeHacerConDespensa(p, tieneEnDespensa);
          return !r.ok && r.tiene / Math.max(1, r.total) >= 0.5;
        })
        .slice(0, 4),
    [lista]
  );

  const guardarPropio = () => {
    if (!form.nombre.trim()) return;
    const item = itemDesdePlatillo({
      nombre: form.nombre.trim(),
      emoji: "🍽️",
      descripcion: form.descripcion || "Platillo propio",
      porcion: form.porcion,
      macros: {
        kcal: form.kcal,
        proteina: form.proteina,
        grasas: form.grasas,
        carbos: form.carbos,
      },
      tags: ["propio"],
      ingredientes: form.ingredientes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    guardarItemUsuario(item);
    setShowForm(false);
    setForm({
      nombre: "",
      descripcion: "",
      porcion: "1 porción",
      kcal: 300,
      proteina: 20,
      grasas: 10,
      carbos: 30,
      ingredientes: "",
    });
    refresh();
    setToast("Platillo guardado en Mi biblioteca");
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-stone-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Platillos</h1>
        <p className="text-sm text-gray-600 mb-4">
          Catálogo, despensa, subir platillos y tu biblioteca (platillos, licuados y bebidas
          guardados).
        </p>
        <ComidaNav />

        <div className="flex flex-wrap gap-2 mb-4">
          {(
            [
              ["todos", "Todos"],
              ["nuevos", "✨ Nuevos"],
              ["despensa", "🧊 Con mi despensa"],
              ["mios", "Mi biblioteca"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                tab === id
                  ? "bg-secondary text-white border-secondary"
                  : "bg-white border-stone-200"
              }`}
            >
              {label}
              {id === "mios" && biblioteca.length > 0 && (
                <span className="ml-1 opacity-80">({biblioteca.length})</span>
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="ml-auto bg-primary hover:bg-primary-dark text-white px-4 py-1.5 rounded-full text-xs font-bold"
          >
            {showForm ? "Cerrar" : "+ Subir platillo"}
          </button>
        </div>

        {showForm && (
          <div className="bg-white border border-stone-200 rounded-2xl p-5 mb-6 shadow-sm grid sm:grid-cols-2 gap-3">
            <input
              placeholder="Nombre del platillo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              placeholder="Ingredientes separados por coma"
              value={form.ingredientes}
              onChange={(e) => setForm({ ...form, ingredientes: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm sm:col-span-2"
            />
            {(
              [
                ["kcal", "kcal"],
                ["proteina", "Proteína g"],
                ["grasas", "Grasas g"],
                ["carbos", "Carbos g"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="text-xs font-semibold text-gray-600">
                {label}
                <input
                  type="number"
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: Number(e.target.value) || 0 })
                  }
                  className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                />
              </label>
            ))}
            <button
              type="button"
              onClick={guardarPropio}
              className="sm:col-span-2 bg-secondary text-white py-2.5 rounded-xl font-bold"
            >
              Guardar platillo
            </button>
          </div>
        )}

        {tab === "mios" && (
          <p className="text-xs text-gray-500 mb-4">
            Platillos, licuados y bebidas que guardaste con +. Toca &quot;En tu comida ✓&quot; o
            cualquier tarjeta para ver el detalle.
          </p>
        )}

        {tab === "despensa" && casiListos.length > 0 && (
          <div className="mb-6 bg-amber-50 border border-amber-100 rounded-xl p-4">
            <p className="text-xs font-bold text-amber-900 mb-2">Casi listos (te falta poco)</p>
            <div className="flex flex-wrap gap-2">
              {casiListos.map((p) => (
                <span
                  key={p.id}
                  className="text-xs bg-white border border-amber-200 px-2 py-1 rounded-lg"
                >
                  {p.emoji} {p.nombre}
                </span>
              ))}
            </div>
          </div>
        )}

        {filtrados.length === 0 ? (
          <div className="text-center py-16 text-gray-500 text-sm">
            {tab === "mios" ? (
              <p>
                Aún no guardas nada. Usa <strong>+</strong> en platillos, licuados o bebidas.
              </p>
            ) : tab === "despensa" ? (
              <>
                <p className="mb-2">Ningún platillo 100% con tu despensa.</p>
                <a href="/comida/despensa" className="text-primary font-semibold">
                  Ir a Despensa
                </a>
              </>
            ) : (
              "No hay platillos en este filtro."
            )}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtrados.map((item) => (
              <TarjetaComida
                key={item.id}
                item={item}
                showDespensa={tab !== "mios"}
                onBibliotecaChange={refresh}
              />
            ))}
          </div>
        )}
      </div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-secondary text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
