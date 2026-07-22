"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatDateKey, useRutina } from "@/contexts/RutinaContext";
import { useAuth } from "@/contexts/AuthContext";
import { buildPlanSesion } from "@/lib/ready-start/build-session";
import {
  clearMediaSession,
  setMusicDucking,
  setMusicEnabled,
  setMusicVolume,
  setupMediaSession,
  stopMusic,
} from "@/lib/ready-start/background-audio";
import {
  requestMotionPermission,
  resetMotionRepCounter,
  startMotionRepCounter,
  stopMotionRepCounter,
} from "@/lib/ready-start/motion-reps";
import type { EjercicioSesion, FaseEntrenamiento } from "@/lib/ready-start/types";
import {
  cancelSpeech,
  setDuckCallback,
  setVoiceMuted,
  speak,
} from "@/lib/ready-start/voice-coach";
import { formatearFechaLarga } from "@/lib/plan-semanal";
import { evaluarVentanaPump } from "@/lib/photo-time/pump-window";
import PhotoTimeModal, { type ModoFoto } from "@/components/PhotoTimeModal";
import SabiduriaPostEntrenoModal from "@/components/SabiduriaPostEntrenoModal";
import SabiduriaPergaminoBar from "@/components/SabiduriaPergaminoBar";
import ComparacionProgresoModal from "@/components/ComparacionProgresoModal";
import { elegirSabiduriaPostEntreno, type ItemSabiduria } from "@/lib/sabiduria/contenido";
import { sabiduriaActiva } from "@/lib/sabiduria/prefs";
import {
  etiquetaSemana,
  necesitaComparacionSemana5,
  necesitaFotoSemana1,
  registrarPrimeraVisita,
  semanaActual,
} from "@/lib/fotos-progreso/seguimiento";

interface ReadyStartModalProps {
  onClose: () => void;
}

const CALENTAMIENTO_SEG = 300;

export default function ReadyStartModal({ onClose }: ReadyStartModalProps) {
  const { user } = useAuth();
  const userId = user?.id;
  const { items, getCategoriasParaFecha } = useRutina();

  const hoy = formatDateKey(new Date());
  const plan = useMemo(
    () => buildPlanSesion(hoy, getCategoriasParaFecha(hoy), items),
    [hoy, getCategoriasParaFecha, items]
  );

  const [fase, setFase] = useState<FaseEntrenamiento>("preparacion");
  const [activa, setActiva] = useState(false);
  const [pausada, setPausada] = useState(false);
  const [vozActiva, setVozActiva] = useState(true);
  const [musicaOn, setMusicaOn] = useState(true);
  const [motionOn, setMotionOn] = useState(false);
  const [checkBt, setCheckBt] = useState(false);
  const [checkSilencio, setCheckSilencio] = useState(false);

  const [idxEj, setIdxEj] = useState(0);
  const [serie, setSerie] = useState(1);
  const [reps, setReps] = useState(0);
  const [segRestantes, setSegRestantes] = useState(CALENTAMIENTO_SEG);
  const [instruccion, setInstruccion] = useState("Prepara tu sesión y pulsa Ready & Start");
  const [pasosEstimados, setPasosEstimados] = useState(0);
  const [fotoModal, setFotoModal] = useState<{
    modo: ModoFoto;
    pumpScore?: number;
    razon?: string;
  } | null>(null);
  const [segActivos, setSegActivos] = useState(0);
  const [ejerciciosHechos, setEjerciciosHechos] = useState(0);
  const [repsSesion, setRepsSesion] = useState(0);
  const [sabiduriaItem, setSabiduriaItem] = useState<ItemSabiduria | null>(null);
  const [comparacionOpen, setComparacionOpen] = useState(false);
  const [bannerSemana1, setBannerSemana1] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const announcedRef = useRef<Set<string>>(new Set());
  const pausadaRef = useRef(pausada);
  const photoTimeShownRef = useRef(false);

  useEffect(() => {
    pausadaRef.current = pausada;
  }, [pausada]);

  useEffect(() => {
    registrarPrimeraVisita(userId);
    void (async () => {
      if (await necesitaComparacionSemana5(userId)) {
        setComparacionOpen(true);
      } else if (await necesitaFotoSemana1(userId)) {
        setBannerSemana1(true);
      }
    })();
  }, [userId]);

  useEffect(() => {
    if (fase !== "completado" || !sabiduriaActiva()) return;
    setSabiduriaItem(elegirSabiduriaPostEntreno(plan.categorias));
  }, [fase, plan.categorias]);

  const abrirFoto = (modo: ModoFoto, extra?: { pumpScore?: number; razon?: string }) => {
    setFotoModal({ modo, ...extra });
    if (modo === "semana1") setBannerSemana1(false);
    if (modo === "pump") setPausada(true);
  };

  const limpiarActiveTimer = useCallback(() => {
    if (activeTimerRef.current) {
      clearInterval(activeTimerRef.current);
      activeTimerRef.current = null;
    }
  }, []);

  const ofrecerPhotoTime = useCallback(
    (justFinishedExercise: boolean) => {
      const { shouldShow, razon, pumpScore } = evaluarVentanaPump({
        activeSeconds: segActivos,
        exercisesCompleted: ejerciciosHechos,
        totalExercises: plan.ejercicios.length,
        totalRepsSession: repsSesion,
        photoTimeShown: photoTimeShownRef.current,
        justFinishedExercise,
      });
      if (!shouldShow) return false;
      photoTimeShownRef.current = true;
      abrirFoto("pump", { pumpScore, razon });
      return true;
    },
    [segActivos, ejerciciosHechos, plan.ejercicios.length, repsSesion]
  );

  const pendingAfterPhotoRef = useRef<number | null>(null);

  const ejercicioActual: EjercicioSesion | null = plan.ejercicios[idxEj] ?? null;

  useEffect(() => {
    if (!activa || pausada) {
      limpiarActiveTimer();
      return;
    }
    activeTimerRef.current = setInterval(() => {
      setSegActivos((s) => s + 1);
    }, 1000);
    return () => limpiarActiveTimer();
  }, [activa, pausada, limpiarActiveTimer]);

  useEffect(() => {
    if (!activa || pausada || fotoModal?.modo === "pump" || photoTimeShownRef.current) return;
    const { shouldShow, razon, pumpScore } = evaluarVentanaPump({
      activeSeconds: segActivos,
      exercisesCompleted: ejerciciosHechos,
      totalExercises: plan.ejercicios.length,
      totalRepsSession: repsSesion,
      photoTimeShown: false,
      justFinishedExercise: false,
    });
    if (shouldShow) {
      photoTimeShownRef.current = true;
      abrirFoto("pump", { pumpScore, razon });
      setPausada(true);
    }
  }, [
    segActivos,
    activa,
    pausada,
    fotoModal,
    ejerciciosHechos,
    repsSesion,
    plan.ejercicios.length,
  ]);

  const limpiarTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const liberarWakeLock = useCallback(async () => {
    try {
      await wakeLockRef.current?.release();
    } catch {
      /* noop */
    }
    wakeLockRef.current = null;
  }, []);

  const detenerSesion = useCallback(() => {
    limpiarTimer();
    cancelSpeech();
    stopMotionRepCounter();
    stopMusic();
    clearMediaSession();
    liberarWakeLock();
    setActiva(false);
    setPausada(false);
    setFase("preparacion");
    setIdxEj(0);
    setSerie(1);
    setReps(0);
    setSegRestantes(CALENTAMIENTO_SEG);
    announcedRef.current.clear();
    photoTimeShownRef.current = false;
    setSegActivos(0);
    setEjerciciosHechos(0);
    setRepsSesion(0);
    setSabiduriaItem(null);
    setFotoModal(null);
    setInstruccion("Prepara tu sesión y pulsa Ready & Start");
  }, [limpiarTimer, liberarWakeLock]);

  const cerrar = useCallback(() => {
    detenerSesion();
    onClose();
  }, [detenerSesion, onClose]);

  useEffect(() => {
    setVoiceMuted(!vozActiva);
  }, [vozActiva]);

  useEffect(() => {
    setDuckCallback(setMusicDucking);
    return () => {
      setDuckCallback(null);
      detenerSesion();
    };
  }, [detenerSesion]);

  useEffect(() => {
    setMusicEnabled(musicaOn && activa);
    if (musicaOn && activa) setMusicVolume(0.35);
  }, [musicaOn, activa]);

  const anunciar = useCallback(
    async (texto: string, key?: string) => {
      if (key && announcedRef.current.has(key)) return;
      if (key) announcedRef.current.add(key);
      setInstruccion(texto);
      await speak(texto, { priority: true });
    },
    []
  );

  const iniciarTimer = useCallback(
    (segundos: number, onTick: (s: number) => void, onDone: () => void) => {
      limpiarTimer();
      let s = segundos;
      setSegRestantes(s);
      timerRef.current = setInterval(() => {
        if (pausadaRef.current) return;
        s -= 1;
        setSegRestantes(s);
        onTick(s);
        if (s <= 0) {
          limpiarTimer();
          onDone();
        }
      }, 1000);
    },
    [limpiarTimer]
  );

  const entrarEjercicio = useCallback(
    async (idx: number) => {
      const ej = plan.ejercicios[idx];
      if (!ej) {
        setFase("completado");
        await anunciar("¡Sesión completada! Excelente trabajo hoy.", "fin");
        setActiva(false);
        stopMusic();
        return;
      }

      setIdxEj(idx);
      setSerie(1);
      setReps(0);
      resetMotionRepCounter();

      if (ej.esCardio) {
        setFase("cardio");
        await anunciar(
          `Cardio: ${ej.nombre}. Corre o camina durante diez minutos. ¡Vamos!`,
          `cardio-${idx}`
        );
        iniciarTimer(
          ej.duracionSeg ?? 600,
          (s) => {
            if (s === 60) void speak("Un minuto restante.", { duckMs: 2500 });
            if (s === 10) void speak("Diez segundos.", { duckMs: 2000 });
          },
          () => {
            void anunciar("Cardio terminado. Muy bien.", `cardio-fin-${idx}`).then(() =>
              entrarEjercicio(idx + 1)
            );
          }
        );
        return;
      }

      setFase("ejercicio");
      await anunciar(
        `${ej.nombre}. Serie 1 de ${ej.series}. Objetivo: ${ej.repeticiones} repeticiones. Toca la pantalla o mueve el celular para contar reps.`,
        `ej-${idx}-s1`
      );
    },
    [anunciar, iniciarTimer, plan.ejercicios]
  );

  const entrarDescanso = useCallback(
    (ej: EjercicioSesion, siguienteSerie: number, idx: number) => {
      setFase("descanso");
      const seg = Math.min(ej.descansoSeg, 120);
      void anunciar(
        `Descanso ${seg} segundos. Respira.`,
        `rest-${idx}-${siguienteSerie}`
      );
      iniciarTimer(
        seg,
        (s) => {
          if (s === 10) void speak("Diez segundos para la siguiente serie.", { duckMs: 2500 });
          if (s === 3) void speak("Tres, dos, uno.", { duckMs: 3000 });
        },
        () => {
          setSerie(siguienteSerie);
          setReps(0);
          resetMotionRepCounter();
          setFase("ejercicio");
          void anunciar(
            `Serie ${siguienteSerie} de ${ej.series}. ¡Dale!`,
            `ej-${idx}-s${siguienteSerie}`
          );
        }
      );
    },
    [anunciar, iniciarTimer]
  );

  const completarSerie = useCallback(() => {
    if (!ejercicioActual || ejercicioActual.esCardio) return;
    if (serie < ejercicioActual.series) {
      entrarDescanso(ejercicioActual, serie + 1, idxEj);
    } else {
      const doneIdx = idxEj;
      void anunciar(`¡${ejercicioActual.nombre} terminado!`, `done-${doneIdx}`).then(() => {
        setEjerciciosHechos((n) => n + 1);
        pendingAfterPhotoRef.current = doneIdx + 1;
        if (ofrecerPhotoTime(true)) return;
        entrarEjercicio(doneIdx + 1);
      });
    }
  }, [ejercicioActual, serie, idxEj, entrarDescanso, anunciar, entrarEjercicio, ofrecerPhotoTime]);

  const agregarRep = useCallback(() => {
    if (!ejercicioActual || fase !== "ejercicio") return;
    setReps((r) => {
      const next = r + 1;
      setRepsSesion((t) => t + 1);
      if (next <= 1 || next % 5 === 0 || next === ejercicioActual.repeticiones) {
        void speak(`${next} repeticiones.`, { duckMs: 1500, rate: 1.05 });
      }
      if (next >= ejercicioActual.repeticiones) {
        setTimeout(completarSerie, 400);
      }
      return next;
    });
  }, [ejercicioActual, fase, completarSerie]);

  const iniciarSesion = useCallback(async () => {
    if (plan.esDescanso && plan.ejercicios.length === 0) {
      await anunciar(
        "Hoy es día de descanso según tu plan. Puedes hacer cardio ligero o estiramientos.",
        "descanso"
      );
      setFase("completado");
      return;
    }

    try {
      if ("wakeLock" in navigator) {
        wakeLockRef.current = await navigator.wakeLock.request("screen");
      }
    } catch {
      /* wake lock opcional */
    }

    setupMediaSession("ChiloPro · Entrenamiento", () => setPausada(true), () => setPausada(false));

    setActiva(true);
    setPausada(false);
    setFase("calentamiento");
    setSegRestantes(CALENTAMIENTO_SEG);
    announcedRef.current.clear();

    const cats = plan.categorias.join(" y ");
    await anunciar(
      `Modo entrenamiento activado. Hoy toca ${cats || "tu rutina"}. Calentamiento: cinco minutos. Moviliza articulaciones y respira.`,
      "inicio"
    );

    iniciarTimer(
      CALENTAMIENTO_SEG,
      (s) => {
        if (s === 120) void speak("Dos minutos de calentamiento restantes.", { duckMs: 3000 });
        if (s === 30) void speak("Treinta segundos.", { duckMs: 2000 });
      },
      () => {
        void anunciar("Calentamiento listo. Empezamos con los ejercicios.", "warm-done").then(() =>
          entrarEjercicio(0)
        );
      }
    );
  }, [plan, anunciar, iniciarTimer, entrarEjercicio]);

  useEffect(() => {
    if (!motionOn || fase !== "ejercicio" || !activa) {
      stopMotionRepCounter();
      return;
    }
    let prevMotion = 0;
    startMotionRepCounter((total) => {
      if (total > prevMotion) {
        setRepsSesion((t) => t + (total - prevMotion));
        prevMotion = total;
      }
      setReps(total);
      if (total >= (ejercicioActual?.repeticiones ?? 999)) {
        completarSerie();
      }
    });
    return () => stopMotionRepCounter();
  }, [motionOn, fase, activa, ejercicioActual, completarSerie]);

  useEffect(() => {
    if (fase !== "cardio" || !activa || pausada) return;
    const id = setInterval(() => {
      setPasosEstimados((p) => p + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(id);
  }, [fase, activa, pausada]);

  const toggleMotion = async () => {
    if (!motionOn) {
      const ok = await requestMotionPermission();
      if (!ok) {
        setInstruccion("Permite sensores de movimiento para contar reps automáticamente.");
        return;
      }
    }
    setMotionOn((m) => !m);
  };

  const fmtTiempo = (s: number) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  };

  const cerrarFoto = useCallback(() => {
    const eraPump = fotoModal?.modo === "pump";
    setFotoModal(null);
    if (eraPump) {
      setPausada(false);
      const next = pendingAfterPhotoRef.current;
      pendingAfterPhotoRef.current = null;
      if (next !== null) void entrarEjercicio(next);
    }
  }, [fotoModal?.modo, entrarEjercicio]);

  return (
    <>
      {comparacionOpen && (
        <ComparacionProgresoModal userId={userId} onClose={() => setComparacionOpen(false)} />
      )}
      {fotoModal && (
        <PhotoTimeModal
          modo={fotoModal.modo}
          pumpScore={fotoModal.pumpScore ?? 0}
          razon={fotoModal.razon ?? ""}
          categoria={plan.categorias[0]}
          userId={userId}
          onSkip={cerrarFoto}
          onClose={cerrarFoto}
        />
      )}
      {sabiduriaItem && (
        <SabiduriaPostEntrenoModal
          item={sabiduriaItem}
          onClose={() => setSabiduriaItem(null)}
        />
      )}
    <div
      className="fixed inset-0 bg-black/65 backdrop-blur-sm z-[70] flex items-center justify-center p-3 sm:p-4"
      onClick={cerrar}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[min(94vh,720px)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-primary to-orange-500 text-white px-4 py-3 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-base font-bold">🎧 Ready & Start</h2>
            <p className="text-[11px] text-white/85">Modo entrenamiento sin distracciones</p>
          </div>
          <button
            type="button"
            onClick={cerrar}
            className="text-white/90 hover:text-white text-xl w-8 h-8 rounded-full hover:bg-white/20"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          {!activa && fase === "preparacion" && (
            <>
              <p className="text-sm text-gray-600 mb-3 capitalize">{formatearFechaLarga(hoy)}</p>

              {plan.esDescanso && plan.ejercicios.length === 0 ? (
                <div className="bg-gray-100 rounded-xl p-4 mb-4 text-center">
                  <p className="text-4xl mb-2">😴</p>
                  <p className="font-semibold text-secondary">Día de descanso</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Tu plan marca descanso hoy. Aún puedes iniciar cardio ligero.
                  </p>
                </div>
              ) : (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 mb-4">
                  <p className="text-xs font-bold text-primary uppercase mb-1">Hoy toca</p>
                  <p className="font-semibold text-secondary capitalize">
                    {plan.categorias.length > 0 ? plan.categorias.join(" · ") : "Rutina libre"}
                  </p>
                  <ul className="mt-2 text-sm text-gray-700 space-y-0.5">
                    {plan.ejercicios.slice(0, 6).map((e) => (
                      <li key={e.id}>• {e.nombre}</li>
                    ))}
                    {plan.ejercicios.length > 6 && (
                      <li className="text-gray-500">+ {plan.ejercicios.length - 6} más</li>
                    )}
                  </ul>
                </div>
              )}

              {bannerSemana1 && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm">
                  <p className="font-bold text-emerald-800">📸 {etiquetaSemana(userId)}</p>
                  <p className="text-emerald-700 text-xs mt-1">
                    Toma tu foto base (semana 1) para comparar en la semana 5. Solo se guarda en tu
                    celular.
                  </p>
                  <button
                    type="button"
                    onClick={() => abrirFoto("semana1")}
                    className="mt-2 text-xs font-bold text-primary hover:underline"
                  >
                    Tomar foto semana 1 →
                  </button>
                </div>
              )}

              <p className="text-[10px] text-gray-500 mb-3">{etiquetaSemana(userId)}</p>

              <div className="space-y-2 mb-5">
                <p className="text-xs font-bold text-gray-500 uppercase">Prepara tu celular</p>
                <label className="flex items-start gap-2 text-sm bg-gray-50 rounded-lg p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkBt}
                    onChange={(e) => setCheckBt(e.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    <strong>Audífonos Bluetooth</strong> conectados
                    <span className="block text-xs text-gray-500 mt-0.5">
                      Empareja tus audífonos desde Ajustes → Bluetooth antes de empezar.
                    </span>
                  </span>
                </label>
                <label className="flex items-start gap-2 text-sm bg-gray-50 rounded-lg p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkSilencio}
                    onChange={(e) => setCheckSilencio(e.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    <strong>Modo silencio / No molestar</strong> activado
                    <span className="block text-xs text-gray-500 mt-0.5">
                      Actívalo manualmente en el centro de control para evitar interrupciones.
                    </span>
                  </span>
                </label>
              </div>

              <div className="flex flex-col items-center py-3">
                <div className="mb-3">
                  <SabiduriaPergaminoBar />
                </div>

                <div className="grid grid-cols-3 gap-2 w-full max-w-xs mb-4">
                  <button
                    type="button"
                    onClick={() => abrirFoto("libre")}
                    className="py-2 px-1 rounded-xl bg-pink-50 border border-pink-200 text-[10px] font-bold text-pink-800 hover:bg-pink-100 transition"
                  >
                    📸 Photo Time
                  </button>
                  <button
                    type="button"
                    onClick={() => abrirFoto("antes")}
                    className="py-2 px-1 rounded-xl bg-sky-50 border border-sky-200 text-[10px] font-bold text-sky-800 hover:bg-sky-100 transition"
                  >
                    📷 Antes
                  </button>
                  <button
                    type="button"
                    onClick={() => abrirFoto(semanaActual(userId) >= 5 ? "semana5" : "semana1")}
                    className="py-2 px-1 rounded-xl bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100 transition"
                  >
                    {semanaActual(userId) >= 5 ? "📊 Sem 5" : "📌 Base"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={iniciarSesion}
                  className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-orange-600 text-white shadow-xl hover:scale-105 active:scale-95 transition-transform flex flex-col items-center justify-center gap-2 ring-4 ring-primary/20"
                >
                  <span className="text-4xl">🎧</span>
                  <span className="text-sm font-bold leading-tight px-2 text-center">
                    Ready
                    <br />
                    & Start
                  </span>
                </button>
                <p className="text-xs text-gray-500 mt-3 text-center max-w-xs">
                  Las indicaciones se escuchan por audífonos. La música baja de volumen al hablar.
                </p>
              </div>
            </>
          )}

          {(activa || fase === "completado") && (
            <div>
              <div
                className={`rounded-xl p-4 mb-4 ${
                  fase === "completado"
                    ? "bg-green-50 border border-green-200"
                    : "bg-gradient-to-br from-secondary to-gray-800 text-white"
                }`}
              >
                <p className="text-[10px] uppercase tracking-wider opacity-70 mb-1">
                  {fase === "calentamiento" && "Calentamiento"}
                  {fase === "ejercicio" && "Ejercicio"}
                  {fase === "descanso" && "Descanso"}
                  {fase === "cardio" && "Cardio"}
                  {fase === "completado" && "Completado"}
                </p>
                <p className="text-lg font-bold leading-snug">{instruccion}</p>
                {fase !== "completado" && (
                  <p className="text-3xl font-mono font-bold mt-2 text-primary">
                    {fmtTiempo(segRestantes)}
                  </p>
                )}
              </div>

              {ejercicioActual && fase === "ejercicio" && (
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-500">
                    Serie {serie} / {ejercicioActual.series}
                  </p>
                  <button
                    type="button"
                    onClick={agregarRep}
                    className="mt-2 w-full py-6 rounded-xl bg-primary/10 border-2 border-dashed border-primary text-primary font-bold text-2xl hover:bg-primary/20 transition"
                  >
                    {reps} / {ejercicioActual.repeticiones} reps
                    <span className="block text-xs font-normal mt-1">Toca para contar</span>
                  </button>
                </div>
              )}

              {fase === "cardio" && (
                <p className="text-center text-sm text-gray-600 mb-4">
                  Ritmo estimado · ~{pasosEstimados} pasos (acelerómetro)
                </p>
              )}

              {activa && fase !== "completado" && (
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => abrirFoto("despues")}
                  className="py-2 rounded-xl font-semibold text-sm bg-pink-50 text-pink-800 border border-pink-200"
                >
                  📸 Después
                </button>
                <button
                  type="button"
                  onClick={() => abrirFoto("libre")}
                  className="py-2 rounded-xl font-semibold text-sm bg-gray-100 text-gray-700"
                >
                  📷 Photo Time
                </button>
              </div>
              )}

              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setVozActiva((v) => !v)}
                  className={`py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 ${
                    vozActiva
                      ? "bg-indigo-100 text-indigo-800"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  🎧 {vozActiva ? "Voz ON" : "Silenciar voz"}
                </button>
                <button
                  type="button"
                  onClick={() => setMusicaOn((m) => !m)}
                  className={`py-3 rounded-xl font-semibold text-sm ${
                    musicaOn ? "bg-amber-100 text-amber-900" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  🎵 Música {musicaOn ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={toggleMotion}
                  className={`py-3 rounded-xl font-semibold text-sm ${
                    motionOn ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  📱 Reps {motionOn ? "auto" : "manual"}
                </button>
                <button
                  type="button"
                  onClick={() => setPausada((p) => !p)}
                  className="py-3 rounded-xl font-semibold text-sm bg-gray-100 text-gray-700"
                >
                  {pausada ? "▶ Reanudar" : "⏸ Pausar"}
                </button>
              </div>

              {fase === "completado" && (
                <>
                  <button
                    type="button"
                    onClick={() => abrirFoto("despues")}
                    className="w-full py-2.5 mb-2 bg-pink-50 text-pink-800 border border-pink-200 rounded-xl font-bold text-sm"
                  >
                    📸 Foto DESPUÉS del entrenamiento
                  </button>
                  <button
                    type="button"
                    onClick={cerrar}
                    className="w-full py-3 bg-primary text-white rounded-xl font-bold"
                  >
                    Cerrar
                  </button>
                </>
              )}

              {activa && fase !== "completado" && (
                <button
                  type="button"
                  onClick={detenerSesion}
                  className="w-full py-2 text-red-600 text-sm font-semibold"
                >
                  Detener sesión
                </button>
              )}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-gray-100 px-4 py-2 bg-gray-50 flex items-center justify-between gap-2">
          <p className="text-[10px] text-gray-500 leading-snug flex-1">
            Con pantalla bloqueada la música sigue en muchos Android. Bluetooth y silencio manual.
          </p>
          <SabiduriaPergaminoBar compact />
        </div>
      </div>
    </div>
    </>
  );
}
