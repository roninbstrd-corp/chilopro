"use client";

import { useEffect, useState } from "react";
import { sabiduriaActiva, setSabiduriaActiva } from "@/lib/sabiduria/prefs";

interface SabiduriaPergaminoToggleProps {
  className?: string;
  compact?: boolean;
}

export default function SabiduriaPergaminoToggle({
  className = "",
  compact = false,
}: SabiduriaPergaminoToggleProps) {
  const [activo, setActivo] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setActivo(sabiduriaActiva());
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !activo;
    setActivo(next);
    setSabiduriaActiva(next);
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      title={
        activo
          ? "Sabiduría post-entreno activa — clic para apagar"
          : "Sabiduría post-entreno apagada — clic para encender"
      }
      className={`inline-flex items-center gap-1 rounded-full border transition ${
        activo
          ? "bg-amber-100 border-amber-300 text-amber-900 shadow-sm"
          : "bg-gray-100 border-gray-300 text-gray-500 opacity-70"
      } ${compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"} ${className}`}
    >
      <span className={activo ? "" : "grayscale"}>📜</span>
      {!compact && (
        <span className="font-semibold hidden sm:inline">
          {activo ? "Sabiduría ON" : "Sabiduría OFF"}
        </span>
      )}
    </button>
  );
}
