"use client";

import Link from "next/link";
import type { ItemComida } from "@/lib/comida";
import { BotonAgregarBiblioteca } from "./ListaIngredientesComida";
import { porcentajeDespensa, tieneEnDespensa } from "@/lib/comida";

interface Props {
  item: ItemComida;
  showDespensa?: boolean;
  onBibliotecaChange?: () => void;
}

export default function TarjetaComida({ item, showDespensa, onBibliotecaChange }: Props) {
  const pct = showDespensa ? porcentajeDespensa(item, tieneEnDespensa) : null;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition relative">
      <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
        <BotonAgregarBiblioteca itemId={item.id} onAgregado={onBibliotecaChange} />
      </div>
      {item.nuevo && (
        <span className="absolute top-3 left-3 text-[9px] font-bold bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full">
          Nuevo
        </span>
      )}
      <Link href={`/comida/item/${encodeURIComponent(item.id)}`} className="block pr-10">
        <span className="text-4xl">{item.emoji}</span>
        <h3 className="font-bold text-secondary mt-2 leading-snug">{item.nombre}</h3>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{item.descripcion}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
            {item.macros.kcal} kcal
          </span>
          <span className="text-[10px] font-bold bg-sky-100 text-sky-900 px-2 py-0.5 rounded-full">
            P {item.macros.proteina}g
          </span>
        </div>
        {pct != null && (
          <div className="mt-3">
            <div className="flex justify-between text-[10px] text-gray-500 mb-0.5">
              <span>Con tu despensa</span>
              <span>{pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-stone-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  pct === 100 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-400" : "bg-stone-300"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}
      </Link>
    </div>
  );
}
