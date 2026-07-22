"use client";

import { useEffect, useState } from "react";
import SabiduriaPostEntrenoModal from "@/components/SabiduriaPostEntrenoModal";
import { elegirSabiduriaAleatoria, type ItemSabiduria } from "@/lib/sabiduria/contenido";
import { sabiduriaActiva, setSabiduriaActiva } from "@/lib/sabiduria/prefs";

interface SabiduriaPergaminoBarProps {
  className?: string;
  compact?: boolean;
}

export default function SabiduriaPergaminoBar({
  className = "",
  compact = false,
}: SabiduriaPergaminoBarProps) {
  const [activo, setActivo] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [verItem, setVerItem] = useState<ItemSabiduria | null>(null);

  useEffect(() => {
    setActivo(sabiduriaActiva());
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !activo;
    setActivo(next);
    setSabiduriaActiva(next);
  };

  const verDato = () => {
    setVerItem(elegirSabiduriaAleatoria());
  };

  if (!mounted) return null;

  return (
    <>
      {verItem && (
        <SabiduriaPostEntrenoModal
          item={verItem}
          onClose={() => setVerItem(null)}
          encabezado="Explorar sabiduría"
        />
      )}
      <div className={`inline-flex items-center gap-1 ${className}`}>
        <button
          type="button"
          onClick={toggle}
          title={
            activo
              ? "Sabiduría post-entreno ON — clic para apagar"
              : "Sabiduría post-entreno OFF — clic para encender"
          }
          className={`inline-flex items-center gap-1 rounded-full border transition ${
            activo
              ? "bg-amber-100 border-amber-300 text-amber-900 shadow-sm"
              : "bg-gray-100 border-gray-300 text-gray-500 opacity-70"
          } ${compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"}`}
        >
          <span className={activo ? "" : "grayscale"}>📜</span>
          {!compact && (
            <span className="font-semibold hidden sm:inline">
              {activo ? "ON" : "OFF"}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={verDato}
          title="Ver dato, frase o recomendación fitness"
          className={`inline-flex items-center rounded-full border border-amber-200 bg-white hover:bg-amber-50 text-amber-900 transition shadow-sm ${
            compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"
          }`}
        >
          <span>💡</span>
          {!compact && <span className="font-semibold ml-1 hidden sm:inline">Ver dato</span>}
        </button>
      </div>
    </>
  );
}
