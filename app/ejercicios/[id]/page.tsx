"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

// Base de datos de ejercicios
const ejerciciosDB: any = {
  1: {
    id: 1,
    nombre: "Press de Banca",
    categoria: "Pecho",
    nivel: "Intermedio",
    musculos: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
    descripcion: "El press de banca es uno de los ejercicios fundamentales para desarrollar fuerza y tamaño en el pecho. También trabaja tríceps y deltoides anteriores.",
    videoNovato: "https://www.youtube.com/embed/4Y2ZdHCOXok", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/rT7DgCr-3pg", // Video técnica avanzada
    instrucciones: [
      "Acuéstate en el banco con los pies firmes en el suelo",
      "Agarra la barra con las manos ligeramente más anchas que los hombros",
      "Baja la barra controladamente hasta el pecho",
      "Presiona hacia arriba explosivamente hasta extender los brazos",
      "Mantén la espalda arqueada naturalmente y los omóplatos retraídos"
    ],
    seriesRecomendadas: "3-4 series de 8-12 repeticiones",
    descanso: "2-3 minutos entre series",
    tips: [
      "No rebotes la barra en el pecho",
      "Mantén el core activo durante todo el movimiento",
      "Controla la fase excéntrica (bajar) tanto como la concéntrica (subir)"
    ],
    variaciones: ["Press inclinado", "Press declinado", "Press con mancuernas"]
  },
  2: {
    id: 2,
    nombre: "Sentadillas",
    categoria: "Piernas",
    nivel: "Principiante",
    musculos: ["Cuádriceps", "Glúteos", "Femoral"],
    descripcion: "El ejercicio rey para desarrollar piernas. Trabaja todo el tren inferior y el core. Fundamental en cualquier rutina.",
    videoNovato: "https://www.youtube.com/embed/Dy28eq2PjcM", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/YaXPRqUwItQ", // Video técnica avanzada
    instrucciones: [
      "Párate con los pies separados al ancho de los hombros",
      "Mantén la espalda recta y el pecho hacia arriba",
      "Baja como si te fueras a sentar, llevando las caderas hacia atrás",
      "Baja hasta que tus muslos estén paralelos al suelo",
      "Presiona con los talones para volver a la posición inicial"
    ],
    seriesRecomendadas: "3-4 series de 12-15 repeticiones",
    descanso: "1-2 minutos entre series",
    tips: [
      "Mantén las rodillas alineadas con los dedos de los pies",
      "No dejes que las rodillas se doblen hacia adentro",
      "Ve profundo pero sin comprometer la forma"
    ],
    variaciones: ["Sentadillas goblet", "Sentadillas con salto", "Sentadillas búlgaras"]
  },
  3: {
    id: 3,
    nombre: "Dominadas",
    categoria: "Espalda",
    nivel: "Avanzado",
    musculos: ["Dorsales", "Bíceps", "Romboides"],
    descripcion: "Uno de los mejores ejercicios para espalda y bíceps. Requiere fuerza pero los resultados valen la pena.",
    videoNovato: "https://www.youtube.com/embed/eGo4IYlbE5g", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/nC1aPA1OWW0", // Video técnica avanzada
    instrucciones: [
      "Agarra la barra con las palmas hacia afuera, más ancho que los hombros",
      "Cuelga con los brazos completamente extendidos",
      "Tira del cuerpo hacia arriba hasta que el mentón pase la barra",
      "Baja controladamente hasta la posición inicial",
      "Mantén el core activo durante todo el movimiento"
    ],
    seriesRecomendadas: "3-4 series hasta el fallo",
    descanso: "2-3 minutos entre series",
    tips: [
      "No balancees el cuerpo - usa control",
      "Si no puedes hacer dominadas, usa máquina asistida o bandas",
      "Enfócate en apretar los omóplatos al subir"
    ],
    variaciones: ["Dominadas asistidas", "Dominadas con peso", "Dominadas con agarre cerrado"]
  },
  4: {
    id: 4,
    nombre: "Plancha",
    categoria: "Core",
    nivel: "Principiante",
    musculos: ["Abdominales", "Core", "Hombros"],
    descripcion: "Excelente ejercicio isométrico para fortalecer todo el core. Perfecto para principiantes y avanzados.",
    videoNovato: "https://www.youtube.com/embed/pSHjTRCQxIw", // Video tutorial básico
    videoPro: "https://www.youtube.com/embed/WyF8R_M1nG0", // Video técnica avanzada
    instrucciones: [
      "Colócate en posición de plancha sobre los antebrazos",
      "Los codos deben estar directamente debajo de los hombros",
      "Mantén el cuerpo en línea recta de cabeza a talones",
      "Aprieta el core y los glúteos",
      "Mantén la posición sin arquear la espalda baja"
    ],
    seriesRecomendadas: "3-4 series de 30-60 segundos",
    descanso: "30-60 segundos entre series",
    tips: [
      "Respira normalmente - no contengas la respiración",
      "Si es muy difícil, empieza con plancha de rodillas",
      "Para avanzados, agrega variaciones como plancha lateral"
    ],
    variaciones: ["Plancha de rodillas", "Plancha lateral", "Plancha con elevación de pierna"]
  },
};

function formatDateForInput(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toICSDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function lbToKg(lb: number) {
  return lb * 0.45359237;
}

function kgToLb(kg: number) {
  return kg / 0.45359237;
}

export default function EjercicioDetallePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [ejercicio, setEjercicio] = useState<any>(null);
  const [videoActivo, setVideoActivo] = useState<"novato" | "pro">("novato");
  const [maxLbPerSide, setMaxLbPerSide] = useState("");
  const [reps, setReps] = useState("");
  const [notas, setNotas] = useState("");
  const [historial, setHistorial] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMax, setEditMax] = useState("");
  const [editReps, setEditReps] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [isPro, setIsPro] = useState(false);
  const [mostrarAnalisis, setMostrarAnalisis] = useState(false);
  const [analysisTicket, setAnalysisTicket] = useState<string[]>([]);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [mostrarModalProgreso, setMostrarModalProgreso] = useState(false);
  const [ultimaSesion, setUltimaSesion] = useState<any | null>(null);
  const [guardandoProgreso, setGuardandoProgreso] = useState(false);
  const [planDate, setPlanDate] = useState(formatDateForInput(new Date(Date.now() + 24 * 60 * 60 * 1000)));
  const [varianteSeleccionada, setVarianteSeleccionada] = useState("");
  const [histFrom, setHistFrom] = useState("");
  const [histTo, setHistTo] = useState("");
  const [unitMode, setUnitMode] = useState<"lb" | "kg">("lb");

  const FAVORITES_KEY = "chilopro-favs";

  useEffect(() => {
    const id = params?.id as string;
    const ej = ejerciciosDB[id as keyof typeof ejerciciosDB];
    setEjercicio(ej || null);

    const proSaved = localStorage.getItem("chilopro-pro");
    setIsPro(proSaved === "true");

    if (ej) {
      setVarianteSeleccionada(ej.variaciones?.[0] || "");
    }
  }, [params]);

  useEffect(() => {
    recargarHistorial();
  }, [ejercicio, user]);

  const recargarHistorial = async () => {
    if (!ejercicio) return;
    const userId = user?.id || "guest";
    try {
      const res = await fetch(`/api/progress?userId=${encodeURIComponent(userId)}&exerciseId=${ejercicio.id}`);
      if (res.ok) {
        const data = await res.json();
        setHistorial(Array.isArray(data) ? data : []);
        return;
      }
    } catch (e) {
      console.error("Error cargando progreso desde backend:", e);
    }
    const saved = localStorage.getItem(`chilopro-progress-${ejercicio.id}`);
    setHistorial(saved ? JSON.parse(saved) : []);
  };

  const toggleFavorito = () => {
    if (!ejercicio?.id) return;
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const current: number[] = raw ? JSON.parse(raw) : [];
      const idNum = Number(ejercicio.id);
      const exists = current.includes(idNum);
      const next = exists ? current.filter((x) => x !== idNum) : [idNum, ...current];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch (e) {
      console.error("Error guardando favorito:", e);
    }
  };

  const guardarSesion = async () => {
    if (!ejercicio || !maxLbPerSide) return;
    setGuardandoProgreso(true);

    const maxLb = unitMode === "kg"
      ? Number(kgToLb(Number(maxLbPerSide)).toFixed(2))
      : Number(maxLbPerSide);

    if (Number.isNaN(maxLb)) {
      setGuardandoProgreso(false);
      return;
    }

    const payload = {
      userId: user?.id || "guest",
      exerciseId: ejercicio.id,
      maxLbPerSide: maxLb,
      reps: Number(reps || 0),
      notes: notas,
      variation: varianteSeleccionada || "",
    };
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        const entryFromBackend = data?.entry || null;
        await recargarHistorial();
        setUltimaSesion(entryFromBackend);
        setMostrarModalProgreso(true);
      } else {
        throw new Error("No se pudo guardar en backend");
      }
    } catch (e) {
      console.error("Fallback localStorage por error backend:", e);
      const nueva = {
        date: new Date().toISOString(),
        maxLbPerSide: maxLb,
        reps: Number(reps || 0),
        notes: notas,
        variation: varianteSeleccionada || "",
      };
      const updated = [nueva, ...historial];
      setHistorial(updated);
      localStorage.setItem(`chilopro-progress-${ejercicio.id}`, JSON.stringify(updated));
      setUltimaSesion(nueva);
      setMostrarModalProgreso(true);
    } finally {
      setGuardandoProgreso(false);
    }
    setMaxLbPerSide("");
    setReps("");
    setNotas("");
  };

  const iniciarEdicion = (entry: any) => {
    setEditingId(entry.id);
    setEditMax(String(entry.maxLbPerSide ?? ""));
    setEditReps(String(entry.reps ?? ""));
    setEditNotes(String(entry.notes ?? entry.notas ?? ""));
  };

  const guardarEdicion = async () => {
    if (!editingId) return;
    try {
      const res = await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          maxLbPerSide: Number(editMax),
          reps: Number(editReps || 0),
          notes: editNotes,
          variation: varianteSeleccionada || "",
        }),
      });
      if (res.ok) {
        await recargarHistorial();
        setEditingId(null);
      }
    } catch (e) {
      console.error("Error editando sesión:", e);
    }
  };

  const eliminarSesion = async (id: string) => {
    try {
      const res = await fetch("/api/progress", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        await recargarHistorial();
      }
    } catch (e) {
      console.error("Error eliminando sesión:", e);
    }
  };

  const deshacerUltimaSesion = async () => {
    if (!historial.length) return;
    const latest = [...historial].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    if (!latest?.id) return;
    await eliminarSesion(latest.id);
  };

  const historialFiltrado = historial
    .filter((h) => {
      const d = new Date(h.date);
      const fromOk = histFrom ? d >= new Date(`${histFrom}T00:00:00`) : true;
      const toOk = histTo ? d <= new Date(`${histTo}T23:59:59`) : true;
      return fromOk && toOk;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getChartPoints = () => {
    if (historialFiltrado.length === 0) return "";
    const ordered = [...historialFiltrado]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-8);
    const values = ordered.map((e) => Number(e.maxLbPerSide) || 0);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const spread = Math.max(1, max - min);
    return ordered
      .map((e, i) => {
        const x = (i / Math.max(1, ordered.length - 1)) * 100;
        const y = 100 - (((Number(e.maxLbPerSide) || 0) - min) / spread) * 100;
        return `${x},${y}`;
      })
      .join(" ");
  };

  const getVariationBars = () => {
    const map = new Map<string, number>();
    for (const h of historialFiltrado) {
      const key = h.variation || "Sin variación";
      const current = map.get(key) || 0;
      map.set(key, Math.max(current, Number(h.maxLbPerSide) || 0));
    }
    const items = Array.from(map.entries()).map(([name, value]) => ({ name, value }));
    const max = Math.max(1, ...items.map((i) => i.value));
    return items.map((i) => ({
      ...i,
      width: (i.value / max) * 100,
    }));
  };

  const formatBothUnits = (lb: number) => {
    const kg = lbToKg(lb);
    return `${lb.toFixed(1)} lb / ${kg.toFixed(1)} kg`;
  };

  const generarAnalisis = () => {
    if (historial.length === 0) {
      return {
        nivel: "Sin datos suficientes",
        recomendacion: "Registra al menos 2 sesiones para analizar tu progreso.",
        ticket: [
          "Estado: inicial",
          "Falta historial para calcular tendencia.",
          "Siguiente paso: registra peso y repeticiones de 2-3 sesiones."
        ],
      };
    }

    const sorted = [...historial].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const delta = last.maxLbPerSide - first.maxLbPerSide;
    const days = Math.max(1, (new Date(last.date).getTime() - new Date(first.date).getTime()) / (1000 * 60 * 60 * 24));
    const weeks = days / 7;
    const rate = delta / Math.max(1, weeks);
    const subir = (last.reps || 0) >= 8;

    let nivel = "Estable";
    if (rate >= 1.5) nivel = "Excelente";
    else if (rate >= 0.5) nivel = "Bueno";

    const recomendacion = subir
      ? "Puedes intentar subir 2.5 lb por lado en la siguiente sesión."
      : "Mantén el peso actual hasta lograr 8-12 repeticiones con buena técnica.";

    return {
      nivel,
      recomendacion,
      ticket: [
        `Nivel actual: ${nivel}`,
        `Cambio total: ${delta.toFixed(1)} lb por lado`,
        `Ritmo estimado: ${rate.toFixed(2)} lb/semana por lado`,
        `Último máximo: ${last.maxLbPerSide} lb por lado`,
        `Reps última sesión: ${last.reps || 0}`,
        "Promedio estimado disciplinado (press banca): +5 a +10 lb por lado en 4-12 semanas.",
        recomendacion,
      ],
    };
  };

  const descargarCalendario = () => {
    if (!ejercicio || !planDate) return;
    const start = new Date(`${planDate}T18:00:00`);
    const end = new Date(`${planDate}T19:00:00`);
    const summary = `ChiloPro: ${ejercicio.nombre} (${varianteSeleccionada || "Sesion"})`;
    const description = `Entrenamiento programado.\nSeries recomendadas: ${ejercicio.seriesRecomendadas}\nDescanso: ${ejercicio.descanso}`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ChiloPro//Workout Planner//ES",
      "BEGIN:VEVENT",
      `UID:chilopro-${ejercicio.id}-${Date.now()}@chilopro.com`,
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${toICSDate(start)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plan-${ejercicio.nombre.toLowerCase().replace(/\s+/g, "-")}-${planDate}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!ejercicio) {
    return (
      <div className="py-12 px-4 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Ejercicio no encontrado</h2>
          <p className="text-gray-600 mb-4">El ejercicio que buscas no existe</p>
          <button
            onClick={() => router.push("/ejercicios")}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Volver a Ejercicios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => router.back()}
            className="mb-6 text-white/80 hover:text-white transition flex items-center gap-2"
          >
            ← Volver
          </button>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  ejercicio.nivel === "Principiante" ? "bg-green-500/20 text-green-200" :
                  ejercicio.nivel === "Intermedio" ? "bg-yellow-500/20 text-yellow-200" :
                  "bg-red-500/20 text-red-200"
                }`}>
                  {ejercicio.nivel}
                </span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  📁 {ejercicio.categoria}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{ejercicio.nombre}</h1>
              <p className="text-xl text-orange-100 mb-6">{ejercicio.descripcion}</p>
              <div className="flex flex-wrap gap-2">
                {ejercicio.musculos.map((musculo: string, idx: number) => (
                  <span key={idx} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    💪 {musculo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Video Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex gap-4 mb-6 border-b border-gray-200 pb-4">
            <button
              onClick={() => setVideoActivo("novato")}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                videoActivo === "novato"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              📚 Tutorial para Novatos
            </button>
            <button
              onClick={() => setVideoActivo("pro")}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                videoActivo === "pro"
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              ⚡ Técnica Profesional
            </button>
          </div>

          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg bg-gray-900">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={videoActivo === "novato" ? ejercicio.videoNovato : ejercicio.videoPro}
              title={`${ejercicio.nombre} - ${videoActivo === "novato" ? "Tutorial Novatos" : "Técnica Pro"}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Columna Principal */}
          <div className="md:col-span-2 space-y-6">
            {/* Instrucciones */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">📋 Instrucciones Paso a Paso</h2>
              <ol className="space-y-4">
                {ejercicio.instrucciones.map((instruccion: string, idx: number) => (
                  <li key={idx} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700 pt-1">{instruccion}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">💡 Tips Pro</h2>
              <ul className="space-y-3">
                {ejercicio.tips.map((tip: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary text-xl">✓</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Variaciones */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary mb-6">🔄 Variaciones</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {ejercicio.variaciones.map((variacion: string, idx: number) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 font-semibold">{variacion}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold text-secondary mb-6">📊 Programa de Entrenamiento</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Series y Repeticiones</p>
                  <p className="text-gray-700 font-semibold">{ejercicio.seriesRecomendadas}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Tiempo de Descanso</p>
                  <p className="text-gray-700 font-semibold">{ejercicio.descanso}</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary mb-2">💾 Guardar Ejercicio</h3>
              <p className="text-sm text-gray-600 mb-4">Agrega este ejercicio a tus favoritos</p>
              <button
                onClick={toggleFavorito}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition"
              >
                💾 Guardar
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">📈 Carga Progresiva</h3>
              <p className="text-sm text-gray-600 mb-4">
                Registra tu máximo por lado (ej. 20, 25, 30 lb) para calcular progresión.
              </p>
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setUnitMode("lb")}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                    unitMode === "lb" ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Lb
                </button>
                <button
                  onClick={() => setUnitMode("kg")}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                    unitMode === "kg" ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Kg
                </button>
              </div>
              <div className="space-y-3">
                <input
                  type="number"
                  step="0.5"
                  value={maxLbPerSide}
                  onChange={(e) => setMaxLbPerSide(e.target.value)}
                  placeholder={`Máximo hoy (${unitMode} por lado)`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
                {maxLbPerSide && (
                  <p className="text-xs text-gray-500">
                    Equivalencia:{" "}
                    {unitMode === "lb"
                      ? `${Number(maxLbPerSide).toFixed(1)} lb / ${lbToKg(Number(maxLbPerSide)).toFixed(1)} kg`
                      : `${kgToLb(Number(maxLbPerSide)).toFixed(1)} lb / ${Number(maxLbPerSide).toFixed(1)} kg`}
                  </p>
                )}
                <input
                  type="number"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  placeholder="Repeticiones logradas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
                <textarea
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Notas rápidas de técnica/sensación"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  rows={2}
                />
                <button
                  onClick={guardarSesion}
                  disabled={guardandoProgreso}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {guardandoProgreso ? "Guardando..." : "Guardar progreso de hoy"}
                </button>
                <button
                  onClick={deshacerUltimaSesion}
                  disabled={!historial.length}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold transition disabled:opacity-50"
                >
                  Deshacer última sesión
                </button>
              </div>
              <div className="mt-4 text-xs text-gray-500">
                Últimas sesiones guardadas: {historial.length}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">📉 Gráfica de Progreso</h3>
              {historialFiltrado.length > 0 ? (
                <div>
                  <svg viewBox="0 0 100 100" className="w-full h-36 bg-gray-50 rounded-lg p-2">
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      className="text-primary"
                      strokeWidth="2"
                      points={getChartPoints()}
                    />
                  </svg>
                  <p className="text-xs text-gray-500 mt-2">
                    Últimas {Math.min(8, historialFiltrado.length)} sesiones ({unitMode === "lb" ? "base lb" : "equivalencia kg"}).
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-500">Aún no hay datos para graficar.</p>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">📊 Comparativo por variación</h3>
              {getVariationBars().length ? (
                <div className="space-y-2">
                  {getVariationBars().map((bar) => (
                    <div key={bar.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-700">{bar.name}</span>
                        <span className="text-gray-500">{formatBothUnits(bar.value)} /lado</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded h-2">
                        <div className="bg-primary h-2 rounded" style={{ width: `${bar.width}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No hay suficientes datos por variación.</p>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">🧾 Historial de Sesiones</h3>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <input
                  type="date"
                  value={histFrom}
                  onChange={(e) => setHistFrom(e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded"
                />
                <input
                  type="date"
                  value={histTo}
                  onChange={(e) => setHistTo(e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded"
                />
              </div>
              {historialFiltrado.length === 0 ? (
                <p className="text-sm text-gray-500">Sin sesiones registradas todavía.</p>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {historialFiltrado.map((h) => (
                    <div key={h.id || h.date} className="border border-gray-200 rounded-lg p-3">
                      {editingId === h.id ? (
                        <div className="space-y-2">
                          <input
                            type="number"
                            step="0.5"
                            value={editMax}
                            onChange={(e) => setEditMax(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded"
                            placeholder="lb por lado"
                          />
                          <input
                            type="number"
                            value={editReps}
                            onChange={(e) => setEditReps(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded"
                            placeholder="reps"
                          />
                          <textarea
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded"
                            rows={2}
                            placeholder="notas"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={guardarEdicion}
                              className="flex-1 bg-primary text-white py-1 rounded font-semibold"
                            >
                              Guardar
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="flex-1 bg-gray-200 py-1 rounded font-semibold"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <p className="font-semibold text-secondary">
                                {formatBothUnits(Number(h.maxLbPerSide))} /lado · {Number(h.reps || 0)} reps
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(h.date).toLocaleDateString()}
                              </p>
                              {h.variation && (
                                <p className="text-xs text-primary mt-1">Variación: {h.variation}</p>
                              )}
                            </div>
                            {h.id && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => iniciarEdicion(h)}
                                  className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => eliminarSesion(h.id)}
                                  className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded"
                                >
                                  Eliminar
                                </button>
                              </div>
                            )}
                          </div>
                          {(h.notes || h.notas) && (
                            <p className="text-sm text-gray-600 mt-2">{h.notes || h.notas}</p>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">🗓️ Plan para mañana</h3>
              <div className="space-y-3">
                <input
                  type="date"
                  value={planDate}
                  onChange={(e) => setPlanDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
                <select
                  value={varianteSeleccionada}
                  onChange={(e) => setVarianteSeleccionada(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  {ejercicio.variaciones.map((v: string, idx: number) => (
                    <option key={idx} value={v}>{v}</option>
                  ))}
                </select>
                <button
                  onClick={descargarCalendario}
                  className="w-full bg-secondary hover:bg-secondary-light text-white py-2 rounded-lg font-semibold transition"
                >
                  Exportar al calendario (.ics)
                </button>
                <p className="text-xs text-gray-500">
                  En celular, abre el archivo .ics y se agrega al calendario automáticamente.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-secondary mb-4">🎯 Análisis (Pro)</h3>
              {!isPro ? (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    Desbloquea análisis inteligente de progresión para saber cuándo subir peso.
                  </p>
                  <button
                    onClick={() => {
                      setIsPro(true);
                      localStorage.setItem("chilopro-pro", "true");
                    }}
                    className="w-full bg-accent hover:opacity-90 text-secondary py-2 rounded-lg font-bold transition"
                  >
                    Activar Pro (demo)
                  </button>
                </div>
              ) : (
                <button
                  onClick={async () => {
                    if (!ejercicio) return;
                    setAnalysisLoading(true);
                    const userId = user?.id || "guest";
                    try {
                      const res = await fetch(
                        `/api/progress/analysis?userId=${encodeURIComponent(userId)}&exerciseId=${ejercicio.id}`
                      );
                      if (res.ok) {
                        const data = await res.json();
                        setAnalysisTicket(data.ticket || []);
                      } else {
                        const local = generarAnalisis();
                        setAnalysisTicket(local.ticket || []);
                      }
                    } catch (e) {
                      const local = generarAnalisis();
                      setAnalysisTicket(local.ticket || []);
                    } finally {
                      setAnalysisLoading(false);
                      setMostrarAnalisis(true);
                    }
                  }}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-semibold transition"
                >
                  {analysisLoading ? "Analizando..." : "Ver análisis tipo ticket"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {mostrarAnalisis && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <h3 className="text-2xl font-bold text-secondary mb-3">🧾 Ticket de Análisis</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {(analysisTicket.length ? analysisTicket : generarAnalisis().ticket).map((linea: string, idx: number) => (
                <p key={idx}>• {linea}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setMostrarAnalisis(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-semibold"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarModalProgreso && ultimaSesion && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-1">✅ Progreso guardado</h3>
                <p className="text-sm text-gray-600">
                  {new Date(ultimaSesion.date).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => setMostrarModalProgreso(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-lg font-semibold"
              >
                Cerrar
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Máximo:</span> {formatBothUnits(Number(ultimaSesion.maxLbPerSide || 0))} / lado
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Reps:</span> {Number(ultimaSesion.reps || 0)}
              </p>
              {ultimaSesion.variation && (
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Variación:</span> {ultimaSesion.variation}
                </p>
              )}
              {(ultimaSesion.notes || ultimaSesion.notas) && (
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Notas:</span> {String(ultimaSesion.notes || ultimaSesion.notas)}
                </p>
              )}
            </div>

            <div className="mt-5">
              <h4 className="text-lg font-bold text-secondary mb-3">📈 Tendencia (últimas {Math.min(8, historialFiltrado.length)} sesiones)</h4>
              {historialFiltrado.length > 0 ? (
                <>
                  <svg viewBox="0 0 100 100" className="w-full h-36 bg-gray-50 rounded-lg p-2">
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      className="text-primary"
                      strokeWidth="2"
                      points={getChartPoints()}
                    />
                  </svg>
                  <div className="mt-2 text-xs text-gray-500">
                    Se muestra usando tus registros de carga progresiva.
                  </div>
                </>
              ) : (
                <p className="text-sm text-gray-500">Aún no hay datos suficientes para la gráfica.</p>
              )}
            </div>

            <div className="mt-5">
              <h4 className="text-lg font-bold text-secondary mb-2">🧾 Últimos registros</h4>
              {historialFiltrado.length ? (
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {historialFiltrado.slice(0, 5).map((h) => (
                    <div key={h.id || h.date} className="border border-gray-200 rounded-lg p-2">
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {formatBothUnits(Number(h.maxLbPerSide || 0))} / lado
                          </p>
                          <p className="text-xs text-gray-500">{new Date(h.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-xs text-gray-600">
                          {Number(h.reps || 0)} reps
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Sin registros aún.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
