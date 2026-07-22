"use client";

import { useState } from "react";
import Link from "next/link";
import {
  addCompra,
  agregarABiblioteca,
  enListaCompras,
  estaEnBiblioteca,
  estadoIngrediente,
  quitarDeCompras,
  tieneEnDespensa,
  type EstadoIngrediente,
} from "@/lib/comida";

interface Props {
  ingredientes: string[];
  origenId?: string;
  compacto?: boolean;
}

function IconoEstado({ estado }: { estado: EstadoIngrediente }) {
  if (estado === "tengo")
    return (
      <span className="text-[10px] font-bold text-emerald-600 w-4 text-center" title="Lo tienes">
        ✓
      </span>
    );
  if (estado === "pedido")
    return (
      <span className="text-xs text-amber-600 w-4 text-center" title="En próximas compras">
        🕒
      </span>
    );
  return (
    <span className="text-[10px] font-bold text-red-500 w-4 text-center" title="No lo tienes">
      ✗
    </span>
  );
}

export default function ListaIngredientesComida({
  ingredientes,
  origenId,
  compacto,
}: Props) {
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  return (
    <ul className={compacto ? "space-y-1" : "space-y-2"}>
      {ingredientes.map((ing) => {
        const estado = estadoIngrediente(ing, tieneEnDespensa, enListaCompras);
        return (
          <li
            key={ing}
            className={`flex items-center gap-2 ${compacto ? "text-xs" : "text-sm"} text-gray-700`}
          >
            <IconoEstado estado={estado} />
            <span className="flex-1">{ing}</span>
            {estado === "falta" && (
              <button
                type="button"
                onClick={() => {
                  addCompra(ing, origenId);
                  refresh();
                }}
                className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold shrink-0"
                title="Agregar a próximas compras"
              >
                +
              </button>
            )}
            {estado === "pedido" && (
              <button
                type="button"
                onClick={() => {
                  quitarDeCompras(ing);
                  refresh();
                }}
                className="text-[10px] font-bold text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded-lg shrink-0"
                title="Quitar de próximas compras"
              >
                Quitar
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

interface BtnBibliotecaProps {
  itemId: string;
  className?: string;
  onAgregado?: () => void;
}

export function BotonAgregarBiblioteca({
  itemId,
  className = "",
  onAgregado,
}: BtnBibliotecaProps) {
  const [ok, setOk] = useState(false);
  const enLibro = estaEnBiblioteca(itemId) || ok;

  if (enLibro) {
    return (
      <div className="flex flex-col items-end gap-1">
        <Link
          href={`/comida/item/${encodeURIComponent(itemId)}`}
          className="text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2 py-1 rounded-full transition"
        >
          En tu comida ✓
        </Link>
        <Link href="/comida/platillos?tab=mios" className="text-[9px] text-primary font-semibold">
          Mi biblioteca →
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        agregarABiblioteca(itemId);
        setOk(true);
        onAgregado?.();
      }}
      className={`w-9 h-9 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-lg shadow ${className}`}
      title="Agregar a tu base de comida"
    >
      +
    </button>
  );
}
