"use client";

import { useState } from "react";
import {
  elegirSabiduriaExtra,
  etiquetaSabiduria,
  iconoSabiduria,
  type ItemSabiduria,
} from "@/lib/sabiduria/contenido";

interface SabiduriaPostEntrenoModalProps {
  item: ItemSabiduria;
  onClose: () => void;
  encabezado?: string;
}

export default function SabiduriaPostEntrenoModal({
  item,
  onClose,
  encabezado = "Sabiduría post-entreno",
}: SabiduriaPostEntrenoModalProps) {
  const [extra, setExtra] = useState<ItemSabiduria | null>(null);

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[95] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-b from-amber-50 to-orange-50 rounded-2xl shadow-2xl max-w-md w-full border border-amber-200/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: "0 20px 50px rgba(120, 53, 15, 0.25), inset 0 1px 0 rgba(255,255,255,0.8)",
        }}
      >
        <div className="bg-gradient-to-r from-amber-800 to-amber-950 text-amber-50 px-4 py-3 flex justify-between items-start">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-amber-200/80 mb-0.5">
              📜 {encabezado}
            </p>
            <h2 className="text-base font-bold leading-tight">{item.titulo}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-amber-100/80 hover:text-white text-lg w-7 h-7 rounded-full hover:bg-white/10 shrink-0"
          >
            ×
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{iconoSabiduria(item.tipo)}</span>
            <span className="text-[11px] font-bold uppercase text-amber-900/70 tracking-wide">
              {etiquetaSabiduria(item.tipo)}
            </span>
          </div>

          <p className="text-sm text-amber-950/90 leading-relaxed font-medium">{item.cuerpo}</p>

          {(item.autor || item.fuente) && (
            <p className="text-[11px] text-amber-800/60 mt-3 italic">
              {item.autor && `— ${item.autor}`}
              {item.fuente && ` · ${item.fuente}`}
            </p>
          )}

          {!extra && (
            <button
              type="button"
              onClick={() => setExtra(elegirSabiduriaExtra(item.id))}
              className="mt-4 text-[11px] text-amber-800 hover:text-amber-950 underline"
            >
              Otra curiosidad →
            </button>
          )}

          {extra && (
            <div className="mt-4 pt-4 border-t border-amber-200/80">
              <p className="text-[10px] font-bold text-amber-800 uppercase mb-1">
                {iconoSabiduria(extra.tipo)} {etiquetaSabiduria(extra.tipo)}
              </p>
              <p className="text-xs font-semibold text-amber-950">{extra.titulo}</p>
              <p className="text-xs text-amber-900/80 mt-1 leading-relaxed">{extra.cuerpo}</p>
            </div>
          )}
        </div>

        <div className="px-5 pb-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 bg-amber-900 hover:bg-amber-950 text-amber-50 rounded-xl font-bold text-sm transition"
          >
            Guardar en la mente · Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
