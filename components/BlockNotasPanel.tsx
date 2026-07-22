"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { guardarNotas, leerNotas } from "@/lib/sabiduria/prefs";
import SabiduriaPergaminoBar from "@/components/SabiduriaPergaminoBar";

export default function BlockNotasPanel() {
  const { user } = useAuth();
  const userId = user?.id;
  const [abierto, setAbierto] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [texto, setTexto] = useState("");
  const [guardado, setGuardado] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setTexto(leerNotas(userId));
  }, [userId]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (!abierto || pinned) return;
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [abierto, pinned]);

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const onChange = (v: string) => {
    setTexto(v);
    setGuardado(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      guardarNotas(v, userId);
      setGuardado(true);
      setTimeout(() => setGuardado(false), 1500);
    }, 450);
  };

  const abrir = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAbierto(true);
  };

  const programarCierre = () => {
    if (pinned) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAbierto(false), 350);
  };

  return (
    <div
      ref={panelRef}
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex items-stretch flex-row-reverse"
      onMouseEnter={abrir}
      onMouseLeave={programarCierre}
    >
      {/* Tab post-it */}
      <button
        type="button"
        onClick={() => {
          setAbierto((o) => !o);
          if (abierto && pinned) setPinned(false);
        }}
        className={`relative flex flex-col items-center justify-center w-9 transition-all duration-300 ${
          abierto ? "rounded-r-md" : "rounded-r-lg"
        }`}
        style={{
          background: "linear-gradient(165deg, #E8D5B5 0%, #D4BC8A 55%, #C4A574 100%)",
          boxShadow: "3px 2px 10px rgba(0,0,0,0.18)",
          minHeight: abierto ? 120 : 88,
        }}
        title="Block de notas"
        aria-label="Abrir notas"
      >
        <span className="text-lg leading-none mb-0.5">📝</span>
        <span
          className="text-[9px] font-bold text-amber-900/80 tracking-tight"
          style={{ writingMode: "vertical-rl" }}
        >
          NOTAS
        </span>
        {texto.trim().length > 0 && (
          <span className="absolute -right-1 top-2 w-2 h-2 rounded-full bg-primary" />
        )}
      </button>

      {/* Panel */}
      <div
        className={`bg-gradient-to-b from-stone-50 to-amber-50/80 border-r border-amber-200/80 shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
          abierto ? "w-[min(25vw,340px)] opacity-100" : "w-0 opacity-0 pointer-events-none"
        }`}
        style={{ maxHeight: "min(80vh, 520px)" }}
      >
        <div className="w-[min(25vw,340px)] h-full flex flex-col p-4">
          <div className="flex items-start justify-between mb-2 gap-2">
            <div>
              <h3 className="font-bold text-secondary text-sm">Block de notas</h3>
              <p className="text-[10px] text-gray-500">Ideas · pendientes · reflexiones</p>
            </div>
            <div className="flex gap-1 items-start shrink-0">
              <SabiduriaPergaminoBar compact />
              <button
                type="button"
                onClick={() => setPinned((p) => !p)}
                className={`text-xs px-2 py-1 rounded-md transition ${
                  pinned ? "bg-primary text-white" : "bg-white/70 text-gray-600 hover:bg-white"
                }`}
                title={pinned ? "Desfijar" : "Fijar abierto"}
              >
                {pinned ? "📌" : "📍"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPinned(false);
                  setAbierto(false);
                }}
                className="text-xs px-2 py-1 rounded-md bg-white/70 text-gray-600 hover:bg-white"
              >
                ✕
              </button>
            </div>
          </div>

          <textarea
            value={texto}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Escribe aquí…&#10;&#10;• Idea de rutina&#10;• Comprar proteína&#10;• Meta del mes"
            className="flex-1 min-h-[200px] w-full resize-none rounded-lg border border-amber-200/80 bg-white/90 p-3 text-sm text-secondary leading-relaxed placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30"
            spellCheck
          />

          <div className="mt-2 flex items-center justify-between text-[10px] text-gray-500">
            <span>{texto.length} caracteres</span>
            <span className={guardado ? "text-emerald-600 font-semibold" : ""}>
              {guardado ? "✓ Guardado" : "Autoguardado"}
            </span>
          </div>

          <p className="mt-2 text-[9px] text-gray-400 leading-snug">
            📜 Pergamino ON/OFF · 💡 Ver dato fitness en cualquier momento.
          </p>
        </div>
      </div>
    </div>
  );
}
