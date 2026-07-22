"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ComidaNav from "@/components/ComidaNav";
import ListaIngredientesComida, {
  BotonAgregarBiblioteca,
} from "@/components/comida/ListaIngredientesComida";
import {
  addRegistro,
  formatearMinutos,
  getItemById,
  hoyISO,
  horaProbableHambre,
} from "@/lib/comida";

export default function ItemComidaPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id as string;
  const id = rawId ? decodeURIComponent(rawId) : "";
  const [item, setItem] = useState(getItemById(id));
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setItem(getItemById(id));
  }, [id]);

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="font-bold text-secondary mb-2">No encontramos este platillo</p>
          <Link href="/comida/platillos" className="text-primary font-semibold">
            Ver platillos
          </Link>
        </div>
      </div>
    );
  }

  const agregarRegistro = () => {
    const now = new Date();
    addRegistro({
      platilloId: item.id,
      nombre: item.nombre,
      emoji: item.emoji,
      macros: item.macros,
      fecha: hoyISO(now),
      hora: now.toTimeString().slice(0, 5),
    });
    setToast("Sumado al registro de hoy");
    setTimeout(() => setToast(null), 2500);
  };

  const areaLabel =
    item.area === "platillo"
      ? "Platillo"
      : item.area === "licuado"
      ? "Licuado"
      : item.area === "bebida"
      ? "Bebida"
      : "Receta";

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 to-stone-50 py-10 px-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-gray-600 hover:text-primary mb-4"
        >
          ← Volver
        </button>
        <ComidaNav />

        <div className="bg-white rounded-2xl border shadow-lg overflow-hidden">
          <div className="bg-gradient-to-br from-secondary to-secondary-light text-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                  {areaLabel}
                </p>
                <span className="text-5xl block my-2">{item.emoji}</span>
                <h1 className="text-2xl font-bold">{item.nombre}</h1>
                <p className="text-white/85 text-sm mt-2">{item.descripcion}</p>
                <p className="text-xs text-white/70 mt-2">Porción: {item.porcion}</p>
              </div>
              <BotonAgregarBiblioteca itemId={item.id} />
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-sm font-bold text-secondary mb-3">Macros</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  ["Calorías", `${item.macros.kcal}`, "kcal"],
                  ["Proteína", `${item.macros.proteina}`, "g"],
                  ["Grasas", `${item.macros.grasas}`, "g"],
                  ["Carbos", `${item.macros.carbos}`, "g"],
                ].map(([l, v, u]) => (
                  <div key={l} className="bg-stone-50 rounded-xl p-3 text-center">
                    <p className="text-[10px] text-gray-500 font-bold uppercase">{l}</p>
                    <p className="text-xl font-bold text-secondary">
                      {v}
                      <span className="text-xs font-normal text-gray-500"> {u}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-amber-100 rounded-xl p-4">
              <h2 className="text-sm font-bold text-amber-900 mb-3">
                Tiempos estimados (promedio amable)
              </h2>
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Saciedad</p>
                  <p className="font-bold text-secondary">
                    {formatearMinutos(item.tiempos.saciedadMin)}
                  </p>
                  <p className="text-[10px] text-gray-500">Te sientes lleno</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Digestión</p>
                  <p className="font-bold text-secondary">
                    {formatearMinutos(item.tiempos.digestionMin)}
                  </p>
                  <p className="text-[10px] text-gray-500">Proceso digestivo</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Hambre otra vez</p>
                  <p className="font-bold text-primary">
                    ~{formatearMinutos(item.tiempos.hambreEstimadaMin)}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Aprox. {horaProbableHambre(item.tiempos.hambreEstimadaMin)}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-amber-800/80 mt-3 leading-relaxed">
                Más proteína y fibra suelen alargar la saciedad; más grasa ralentiza la digestión.
                Son estimaciones — tu cuerpo manda.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-secondary mb-2">Ingredientes</h2>
              <p className="text-[10px] text-gray-500 mb-2">
                ✓ en despensa · 🕒 pedido · ✗ falta · + a compras
              </p>
              <ListaIngredientesComida ingredientes={item.ingredientes} origenId={item.id} />
            </div>

            <button
              type="button"
              onClick={agregarRegistro}
              className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-bold"
            >
              + Registrar en el día de hoy
            </button>
          </div>
        </div>
      </div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-secondary text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
