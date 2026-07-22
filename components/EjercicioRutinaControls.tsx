"use client";

import { useRutina } from "@/contexts/RutinaContext";
import RutinaCountBadge from "@/components/RutinaCountBadge";

interface EjercicioRutinaControlsProps {
  ejercicioId: number;
  className?: string;
  showBadge?: boolean;
}

export default function EjercicioRutinaControls({
  ejercicioId,
  className = "",
  showBadge = true,
}: EjercicioRutinaControlsProps) {
  const { getCantidad, agregar, quitar, ultimaCategoriaAgregada } = useRutina();
  const cantidad = getCantidad(ejercicioId);
  const enRutina = cantidad > 0;

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          quitar(ejercicioId);
        }}
        disabled={!enRutina}
        title="Quitar de rutina"
        aria-label="Quitar de rutina"
        className="group relative w-[14px] h-[14px] rounded-full bg-[#FFBD2E] hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed transition shadow-sm flex items-center justify-center"
      >
        <span className="text-[9px] font-bold text-[#6b4e00] leading-none select-none">−</span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!enRutina) agregar(ejercicioId);
        }}
        disabled={enRutina}
        title={enRutina ? "Ya está en tu rutina" : "Agregar a rutina"}
        aria-label="Agregar a rutina"
        className="group relative w-[14px] h-[14px] rounded-full bg-[#28C840] hover:brightness-110 disabled:opacity-35 disabled:cursor-not-allowed transition shadow-sm flex items-center justify-center"
      >
        <span className="text-[9px] font-bold text-[#0d4a1a] leading-none select-none">+</span>
      </button>
      {showBadge && enRutina && (
        <RutinaCountBadge count={1} pulse={!!ultimaCategoriaAgregada} className="ml-0.5" />
      )}
    </div>
  );
}
