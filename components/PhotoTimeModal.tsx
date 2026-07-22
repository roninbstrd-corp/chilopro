"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FILTRO_NEUTRO,
  capturarFrame,
  solicitarCamara,
  type FiltroFoto,
} from "@/lib/photo-time/camera-utils";
import { analizarLuzVideo, type AnalisisLuz } from "@/lib/photo-time/light-meter";
import PoseTipsModal from "@/components/PoseTipsModal";
import { speak } from "@/lib/ready-start/voice-coach";
import {
  guardarFotoLocal,
  tieneFotoTipo,
  type TipoFotoProgreso,
} from "@/lib/fotos-progreso/storage";
import { semanaActual } from "@/lib/fotos-progreso/seguimiento";

export type ModoFoto = "pump" | "antes" | "despues" | "semana1" | "semana5" | "libre";

interface PhotoTimeModalProps {
  onClose: () => void;
  onSkip: () => void;
  modo?: ModoFoto;
  pumpScore?: number;
  razon?: string;
  categoria?: string;
  userId?: string;
  onFotoGuardada?: () => void;
}

type Vista = "invitacion" | "permiso" | "camara" | "preview";

const COPY: Record<
  ModoFoto,
  { titulo: string; subtitulo: string; boton: string; skip: string }
> = {
  pump: {
    titulo: "¡Photo Time!",
    subtitulo: "Pico de pump muscular — mejor momento para la foto.",
    boton: "Photo Time",
    skip: "Ahora no — seguir entrenando",
  },
  antes: {
    titulo: "Foto ANTES",
    subtitulo: "Registra tu punto de partida. Se guarda solo en tu celular.",
    boton: "Tomar ANTES",
    skip: "Omitir por ahora",
  },
  despues: {
    titulo: "Foto DESPUÉS",
    subtitulo: "Compara con tu foto de antes y nota tu avance.",
    boton: "Tomar DESPUÉS",
    skip: "Después la tomo",
  },
  semana1: {
    titulo: "Semana 1 · Día 1",
    subtitulo: "Tu foto base para comparar en la semana 5. Solo en tu dispositivo.",
    boton: "Foto base",
    skip: "Recordarme luego",
  },
  semana5: {
    titulo: "Semana 5 · Checkpoint",
    subtitulo: "Compara con tu primera foto. Tu progreso en 4 semanas.",
    boton: "Foto progreso",
    skip: "Más tarde",
  },
  libre: {
    titulo: "Photo Time",
    subtitulo: "Captura tu momento fitness cuando quieras.",
    boton: "Abrir cámara",
    skip: "Cerrar",
  },
};

function tipoGuardado(modo: ModoFoto): TipoFotoProgreso {
  if (modo === "semana1") return "semana1_inicio";
  if (modo === "semana5") return "semana5";
  if (modo === "antes") return "antes";
  if (modo === "despues") return "despues";
  if (modo === "pump") return "pump";
  return "libre";
}

export default function PhotoTimeModal({
  onClose,
  onSkip,
  modo = "pump",
  pumpScore = 0,
  razon = "",
  categoria,
  userId,
  onFotoGuardada,
}: PhotoTimeModalProps) {
  const copy = COPY[modo];
  const [vista, setVista] = useState<Vista>("invitacion");
  const [poseTips, setPoseTips] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [filtro, setFiltro] = useState<FiltroFoto>(FILTRO_NEUTRO);
  const [luz, setLuz] = useState<AnalisisLuz | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errorCam, setErrorCam] = useState<string | null>(null);
  const [guardadoLocal, setGuardadoLocal] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const luzTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const headerSub = useMemo(() => {
    if (modo === "pump" && pumpScore > 0) return `Pump score ${pumpScore}% · ventana óptima`;
    if (modo === "antes" || modo === "despues") return "Antes / después · caché local";
    if (modo === "semana1" || modo === "semana5") return `Semana ${semanaActual(userId)} · solo en tu celular`;
    return "Modo selfie · caché local";
  }, [modo, pumpScore, userId]);

  useEffect(() => {
    streamRef.current = stream;
  }, [stream]);

  const detenerStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStream(null);
  }, []);

  useEffect(() => {
    if (modo === "pump") {
      void speak("Photo time. Momento ideal para capturar tu pump.", {
        priority: true,
        duckMs: 4000,
      });
    }
    return () => {
      detenerStream();
      if (luzTimer.current) clearInterval(luzTimer.current);
    };
  }, [modo, detenerStream]);

  const abrirCamara = async () => {
    setErrorCam(null);
    const permisoPrevio = localStorage.getItem("chilopro-camera-granted");
    if (!permisoPrevio) {
      setVista("permiso");
      return;
    }
    await iniciarCamara();
  };

  const iniciarCamara = async () => {
    const media = await solicitarCamara();
    if (!media) {
      setErrorCam("No se pudo acceder a la cámara. Revisa permisos en Ajustes del navegador.");
      setVista("invitacion");
      return;
    }
    localStorage.setItem("chilopro-camera-granted", "true");
    setStream(media);
    setVista("camara");
  };

  useEffect(() => {
    if (vista !== "camara" || !stream || !videoRef.current) return;
    const video = videoRef.current;
    video.srcObject = stream;
    void video.play();

    luzTimer.current = setInterval(() => {
      if (video.readyState >= 2) setLuz(analizarLuzVideo(video));
    }, 800);

    return () => {
      if (luzTimer.current) clearInterval(luzTimer.current);
    };
  }, [vista, stream]);

  const tomarFoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const data = capturarFrame(video, filtro, true);
    if (data) {
      setPreview(data);
      setVista("preview");
      detenerStream();
    }
  };

  const guardarEnCache = async () => {
    if (!preview || guardadoLocal) return;
    const tipo = tipoGuardado(modo);
    await guardarFotoLocal(userId, tipo, preview, semanaActual(userId));
    if (modo === "antes" && semanaActual(userId) <= 4) {
      const ya = await tieneFotoTipo(userId, "semana1_inicio");
      if (!ya) {
        await guardarFotoLocal(userId, "semana1_inicio", preview, semanaActual(userId));
      }
    }
    setGuardadoLocal(true);
    onFotoGuardada?.();
  };

  useEffect(() => {
    if (vista === "preview" && preview) void guardarEnCache();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vista, preview]);

  const descargar = () => {
    if (!preview) return;
    const a = document.createElement("a");
    a.href = preview;
    a.download = `chilopro-${modo}-${Date.now()}.jpg`;
    a.click();
  };

  const luzColor =
    luz?.nivel === "ideal"
      ? "text-emerald-600 bg-emerald-50 border-emerald-200"
      : luz?.selfieOk
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-red-600 bg-red-50 border-red-200";

  return (
    <>
      {poseTips && <PoseTipsModal onClose={() => setPoseTips(false)} categoria={categoria} />}

      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[85] flex items-center justify-center p-3 sm:p-4"
        onClick={onSkip}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[min(94vh,720px)] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-pink-600 via-primary to-orange-500 text-white px-4 py-3 flex justify-between items-center shrink-0">
            <div>
              <h2 className="text-base font-bold">📸 {copy.titulo}</h2>
              <p className="text-[10px] text-white/85">{headerSub}</p>
            </div>
            <button
              type="button"
              onClick={onSkip}
              className="text-white/90 hover:text-white text-xl w-8 h-8 rounded-full hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto min-h-0 relative">
            {vista === "invitacion" && (
              <div className="p-6 flex flex-col items-center text-center">
                <p className="text-5xl mb-3">📸</p>
                <h3 className="text-xl font-bold text-secondary mb-1">{copy.titulo}</h3>
                {razon && <p className="text-sm text-gray-600 mb-1">{razon}</p>}
                <p className="text-xs text-gray-500 mb-6 max-w-xs">{copy.subtitulo}</p>

                {errorCam && (
                  <p className="text-xs text-red-600 bg-red-50 rounded-lg p-2 mb-4">{errorCam}</p>
                )}

                <button
                  type="button"
                  onClick={abrirCamara}
                  className="w-44 h-44 rounded-full bg-gradient-to-br from-pink-500 to-primary text-white shadow-xl hover:scale-105 active:scale-95 transition-transform flex flex-col items-center justify-center gap-2 ring-4 ring-primary/25 mb-4"
                >
                  <span className="text-4xl">📷</span>
                  <span className="text-sm font-bold leading-tight px-2">{copy.boton}</span>
                </button>

                <button
                  type="button"
                  onClick={onSkip}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  {copy.skip}
                </button>
              </div>
            )}

            {vista === "permiso" && (
              <div className="p-8 text-center">
                <div className="text-6xl mb-4">📷</div>
                <h3 className="text-xl font-bold text-secondary mb-2">Acceso a la cámara</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Las fotos se guardan en la caché de tu celular. ChiloPro no las sube a ningún
                  servidor.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setVista("invitacion")}
                    className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={iniciarCamara}
                    className="flex-1 py-3 bg-primary text-white rounded-xl font-bold"
                  >
                    Permitir cámara
                  </button>
                </div>
              </div>
            )}

            {vista === "camara" && (
              <div className="flex flex-col h-full">
                <div className="relative bg-black aspect-[3/4] max-h-[420px] mx-auto w-full overflow-hidden">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover scale-x-[-1]"
                    playsInline
                    muted
                    autoPlay
                  />
                  {luz && (
                    <div
                      className={`absolute top-2 left-2 right-2 text-[10px] font-semibold px-2 py-1.5 rounded-lg border ${luzColor}`}
                    >
                      💡 {luz.etiqueta} · {luz.consejo}
                    </div>
                  )}
                </div>

                <div className="p-3 space-y-3 bg-gray-50 border-t">
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Filtros</p>
                  <label className="block text-xs">
                    <span className="text-gray-600">
                      Brillo {filtro.brillo > 0 ? "+" : ""}
                      {filtro.brillo}
                    </span>
                    <input
                      type="range"
                      min={-40}
                      max={40}
                      value={filtro.brillo}
                      onChange={(e) =>
                        setFiltro((f) => ({ ...f, brillo: Number(e.target.value) }))
                      }
                      className="w-full accent-primary"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="text-gray-600">Contraste {filtro.contraste}</span>
                    <input
                      type="range"
                      min={-50}
                      max={50}
                      value={filtro.contraste}
                      onChange={(e) =>
                        setFiltro((f) => ({ ...f, contraste: Number(e.target.value) }))
                      }
                      className="w-full accent-primary"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="text-gray-600">
                      Oscurecer bordes {filtro.oscurecerBordes}%
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={80}
                      value={filtro.oscurecerBordes}
                      onChange={(e) =>
                        setFiltro((f) => ({ ...f, oscurecerBordes: Number(e.target.value) }))
                      }
                      className="w-full accent-primary"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={tomarFoto}
                    className="w-full py-3 bg-primary text-white rounded-xl font-bold text-sm"
                  >
                    📸 Capturar
                  </button>
                </div>
              </div>
            )}

            {vista === "preview" && preview && (
              <div className="p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Captura" className="w-full rounded-xl shadow-lg mb-2" />
                {guardadoLocal && (
                  <p className="text-[10px] text-emerald-600 font-semibold text-center mb-3">
                    ✓ Guardada en caché de tu dispositivo
                  </p>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={descargar}
                    className="flex-1 py-3 bg-gray-100 text-secondary rounded-xl font-bold text-sm"
                  >
                    ⬇ Descargar
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3 bg-primary text-white rounded-xl font-bold text-sm"
                  >
                    ¡Listo!
                  </button>
                </div>
              </div>
            )}

            {(vista === "invitacion" || vista === "camara") && (
              <button
                type="button"
                onClick={() => setPoseTips(true)}
                className="absolute bottom-3 right-3 text-[10px] text-gray-400 hover:text-indigo-600 bg-white/90 border border-gray-200 px-2 py-1 rounded-full shadow-sm opacity-70 hover:opacity-100"
              >
                pose tips
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
