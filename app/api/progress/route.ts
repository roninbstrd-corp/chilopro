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

function ensureStorage() {
  const monthDir = getMonthDir();
  if (!fs.existsSync(monthDir)) {
    fs.mkdirSync(monthDir, { recursive: true });
  }
  const file = getProgressFile();
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([], null, 2));
  }
}

function readEntries(): ProgressEntry[] {
  ensureStorage();
  const file = getProgressFile();
  const raw = fs.readFileSync(file, "utf-8");
  return JSON.parse(raw) as ProgressEntry[];
}

function writeEntries(entries: ProgressEntry[]) {
  ensureStorage();
  const file = getProgressFile();
  fs.writeFileSync(file, JSON.stringify(entries, null, 2));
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
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json(entries);
  } catch (error) {
    return NextResponse.json({ error: "Error al leer progreso" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userId = String(body.userId || "");
    const exerciseId = Number(body.exerciseId);
    const maxLbPerSide = Number(body.maxLbPerSide);
    const reps = Number(body.reps || 0);
    const notes = String(body.notes || "");
    const variation = String(body.variation || "");

    if (!userId || Number.isNaN(exerciseId) || Number.isNaN(maxLbPerSide)) {
      return NextResponse.json({ error: "Datos incompletos para guardar progreso" }, { status: 400 });
    }

    const newEntry: ProgressEntry = {
      id: `prog_${Date.now()}`,
      userId,
      exerciseId,
      date: new Date().toISOString(),
      maxLbPerSide,
      reps,
      notes,
      variation,
    };

    const entries = readEntries();
    entries.push(newEntry);
    writeEntries(entries);

    return NextResponse.json({ success: true, entry: newEntry });
  } catch (error) {
    return NextResponse.json({ error: "Error al guardar progreso" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const id = String(body.id || "");
    const maxLbPerSide = Number(body.maxLbPerSide);
    const reps = Number(body.reps || 0);
    const notes = String(body.notes || "");
    const variation = String(body.variation || "");

    if (!id || Number.isNaN(maxLbPerSide)) {
      return NextResponse.json({ error: "id y maxLbPerSide son requeridos" }, { status: 400 });
    }

    const entries = readEntries();
    const idx = entries.findIndex((e) => e.id === id);
    if (idx < 0) {
      return NextResponse.json({ error: "Registro no encontrado" }, { status: 404 });
    }

    entries[idx] = {
      ...entries[idx],
      maxLbPerSide,
      reps,
      notes,
      variation,
    };
    writeEntries(entries);

    return NextResponse.json({ success: true, entry: entries[idx] });
  } catch (error) {
    return NextResponse.json({ error: "Error al actualizar progreso" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "id es requerido" }, { status: 400 });
    }

    const entries = readEntries();
    const filtered = entries.filter((e) => e.id !== id);
    if (filtered.length === entries.length) {
      return NextResponse.json({ error: "Registro no encontrado" }, { status: 404 });
    }
    writeEntries(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Error al eliminar progreso" }, { status: 500 });
  }
}
