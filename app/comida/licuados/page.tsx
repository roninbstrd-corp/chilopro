"use client";

import { useEffect, useMemo, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import TarjetaComida from "@/components/comida/TarjetaComida";
import { getLicuadosCatalogo, type ItemComida } from "@/lib/comida";

const TIPOS = [
  { id: "todos", label: "Todos" },
  { id: "energia", label: "Energía" },
  { id: "verde", label: "Verdes" },
  { id: "proteico", label: "Proteicos" },
  { id: "saciedad", label: "Saciedad" },
] as const;

export default function LicuadosPage() {
  const [filtro, setFiltro] = useState<string>("todos");
  const [lista, setLista] = useState<ItemComida[]>([]);

  useEffect(() => {
    setLista(getLicuadosCatalogo());
  }, []);

  const filtrados = useMemo(() => {
    if (filtro === "todos") return lista;
    return lista.filter((l) => l.tags.includes(filtro));
  }, [lista, filtro]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/70 to-stone-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Licuados</h1>
        <p className="text-sm text-gray-600 mb-4">
          Toca un licuado para ver ingredientes, tiempos y conexión con tu despensa. Usa + para
          guardarlo en tu biblioteca.
        </p>
        <ComidaNav />

        <div className="flex flex-wrap gap-2 mb-5">
          {TIPOS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFiltro(t.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                filtro === t.id
                  ? "bg-secondary text-white border-secondary"
                  : "bg-white border-stone-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {filtrados.map((item) => (
            <TarjetaComida key={item.id} item={item} showDespensa />
          ))}
        </div>
      </div>
    </div>
  );
}
