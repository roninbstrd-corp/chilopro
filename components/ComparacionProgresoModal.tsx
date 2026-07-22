"use client";

import { useEffect, useState } from "react";
import PhotoTimeModal from "@/components/PhotoTimeModal";
import { obtenerFotoMasAntigua, obtenerFotoMasReciente } from "@/lib/fotos-progreso/storage";
import {
  marcarComparacionVista,
  semanaActual,
} from "@/lib/fotos-progreso/seguimiento";

interface ComparacionProgresoModalProps {
  userId?: string;
  onClose: () => void;
}

export default function ComparacionProgresoModal({
  userId,
  onClose,
}: ComparacionProgresoModalProps) {
  const [antes, setAntes] = useState<string | null>(null);
  const [despues, setDespues] = useState<string | null>(null);
  const [fechaAntes, setFechaAntes] = useState("");
  const [tomarNueva, setTomarNueva] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    void (async () => {
      const f1 = await obtenerFotoMasAntigua(userId, "semana1_inicio");
      const f5 =
        (await obtenerFotoMasReciente(userId, "semana5")) ??
        (await obtenerFotoMasReciente(userId, "despues"));
      if (f1) {
        setAntes(f1.dataUrl);
        setFechaAntes(
          new Date(f1.fecha).toLocaleDateString("es-MX", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        );
      }
      if (f5) setDespues(f5.dataUrl);
      setCargando(false);
    })();
  }, [userId]);

  const cerrar = () => {
    marcarComparacionVista(userId);
    onClose();
  };

  if (tomarNueva) {
    return (
      <PhotoTimeModal
        modo="semana5"
        userId={userId}
        pumpScore={0}
        razon={`Semana ${semanaActual(userId)} — compara con tu día 1`}
        categoria={undefined}
        onSkip={cerrar}
        onClose={() => {
          setTomarNueva(false);
          cerrar();
        }}
        onFotoGuardada={async () => {
          const f5 = await obtenerFotoMasReciente(userId, "semana5");
          if (f5) setDespues(f5.dataUrl);
          setTomarNueva(false);
        }}
      />
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[96] flex items-center justify-center p-3"
      onClick={cerrar}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[min(94vh,680px)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 shrink-0">
          <h2 className="text-base font-bold">📊 Tu progreso · Semana 5</h2>
          <p className="text-[10px] text-white/85">
            Fotos guardadas solo en tu dispositivo — ChiloPro no las sube
          </p>
        </div>

        <div className="p-4 overflow-y-auto flex-1 min-h-0">
          {cargando ? (
            <p className="text-center text-gray-500 text-sm py-8">Cargando fotos…</p>
          ) : !antes ? (
            <div className="text-center py-6">
              <p className="text-sm text-gray-600 mb-4">
                No encontramos tu foto de la semana 1. Tómala ahora como referencia.
              </p>
              <button
                type="button"
                onClick={() => setTomarNueva(true)}
                className="px-4 py-2 bg-primary text-white rounded-xl font-bold text-sm"
              >
                Tomar foto base
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase mb-1 text-center">
                    Semana 1 · Día 1
                  </p>
                  <p className="text-[9px] text-gray-400 text-center mb-1">{fechaAntes}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={antes} alt="Semana 1" className="w-full rounded-lg border border-gray-200 aspect-[3/4] object-cover" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1 text-center">
                    Semana {semanaActual(userId)}
                  </p>
                  <p className="text-[9px] text-gray-400 text-center mb-1">Hoy</p>
                  {despues ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={despues} alt="Semana 5" className="w-full rounded-lg border-2 border-emerald-400 aspect-[3/4] object-cover" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTomarNueva(true)}
                      className="w-full aspect-[3/4] rounded-lg border-2 border-dashed border-primary bg-primary/5 flex flex-col items-center justify-center text-primary font-bold text-sm hover:bg-primary/10 transition"
                    >
                      <span className="text-3xl mb-1">📸</span>
                      Tomar foto
                    </button>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-600 text-center leading-relaxed">
                Compara postura, definición y volumen muscular. Las 4 primeras semanas construyen
                hábito; la semana 5 es tu primer gran checkpoint visual.
              </p>
            </>
          )}
        </div>

        <div className="shrink-0 p-4 border-t bg-gray-50 flex gap-2">
          {!despues && antes && (
            <button
              type="button"
              onClick={() => setTomarNueva(true)}
              className="flex-1 py-2.5 bg-primary text-white rounded-xl font-bold text-sm"
            >
              📸 Foto semana 5
            </button>
          )}
          <button
            type="button"
            onClick={cerrar}
            className="flex-1 py-2.5 bg-secondary text-white rounded-xl font-bold text-sm"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
