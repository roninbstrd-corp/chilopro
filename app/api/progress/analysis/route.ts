import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type ProgressEntry = {
  id: string;
  userId: string;
  exerciseId: number;
  date: string;
  maxLbPerSide: number;
  reps: number;
  notes: string;
  variation?: string;
};

function getMonthDir() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return path.join(process.cwd(), "data", "storage", `${year}-${month}`);
}

function getProgressFile() {
  return path.join(getMonthDir(), "progress.json");
}

function readEntries(): ProgressEntry[] {
  const file = getProgressFile();
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf-8");
  return JSON.parse(raw) as ProgressEntry[];
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const exerciseId = Number(searchParams.get("exerciseId"));

    if (!userId || Number.isNaN(exerciseId)) {
      return NextResponse.json({ error: "userId y exerciseId son requeridos" }, { status: 400 });
    }

    const entries = readEntries()
      .filter((e) => e.userId === userId && e.exerciseId === exerciseId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (entries.length < 2) {
      return NextResponse.json({
        level: "Sin datos suficientes",
        recommendation: "Registra al menos 2 sesiones para analizar tendencia.",
        ticket: [
          "Estado: inicial",
          "Historial insuficiente para calcular ritmo de progresión.",
          "Registra peso máximo por lado y repeticiones en próximas sesiones.",
        ],
      });
    }

    const first = entries[0];
    const last = entries[entries.length - 1];
    const delta = last.maxLbPerSide - first.maxLbPerSide;
    const days = Math.max(
      1,
      (new Date(last.date).getTime() - new Date(first.date).getTime()) / (1000 * 60 * 60 * 24)
    );
    const weeks = days / 7;
    const rate = delta / Math.max(1, weeks);

    let level = "Estable";
    if (rate >= 1.5) level = "Excelente";
    else if (rate >= 0.5) level = "Bueno";

    const canIncrease = (last.reps || 0) >= 8;
    const recommendation = canIncrease
      ? "Puedes subir 2.5 lb por lado en la siguiente sesión, manteniendo técnica sólida."
      : "Mantén la carga actual hasta consolidar 8-12 repeticiones limpias.";

    return NextResponse.json({
      level,
      recommendation,
      ticket: [
        `Nivel actual: ${level}`,
        `Cambio total: ${delta.toFixed(1)} lb por lado`,
        `Ritmo estimado: ${rate.toFixed(2)} lb/semana por lado`,
        `Último máximo: ${last.maxLbPerSide} lb por lado`,
        `Reps última sesión: ${last.reps || 0}`,
        "Promedio disciplinado estimado para subir de 20 a 25-30 lb por lado: 4-12 semanas.",
        recommendation,
      ],
    });
  } catch (error) {
    return NextResponse.json({ error: "Error al generar análisis" }, { status: 500 });
  }
}
