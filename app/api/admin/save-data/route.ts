import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Función para obtener el directorio del mes actual
function getCurrentMonthDir() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return path.join(process.cwd(), "data", "storage", `${year}-${month}`);
}

export async function POST(request: NextRequest) {
  try {
    const { tipo, datos } = await request.json(); // tipo: 'gimnasios' | 'ejercicios'

    const monthDir = getCurrentMonthDir();
    if (!fs.existsSync(monthDir)) {
      fs.mkdirSync(monthDir, { recursive: true });
    }

    const filePath = path.join(monthDir, `${tipo}.json`);
    let existingData: any[] = [];

    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      existingData = JSON.parse(data);
    }

    // Si tiene ID, actualizar; si no, crear nuevo
    if (datos.id) {
      const index = existingData.findIndex((item) => item.id === datos.id);
      if (index >= 0) {
        existingData[index] = { ...datos, fechaModificacion: new Date().toISOString() };
      } else {
        existingData.push({ ...datos, fechaCreacion: new Date().toISOString() });
      }
    } else {
      datos.id = `${tipo}_${Date.now()}`;
      datos.fechaCreacion = new Date().toISOString();
      existingData.push(datos);
    }

    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    return NextResponse.json({ success: true, id: datos.id });
  } catch (error) {
    console.error("Save data error:", error);
    return NextResponse.json({ error: "Error al guardar" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tipo = searchParams.get("tipo");
    const month = searchParams.get("month"); // formato: 2024-01

    if (!tipo) {
      return NextResponse.json({ error: "Tipo requerido" }, { status: 400 });
    }

    const monthDir = month
      ? path.join(process.cwd(), "data", "storage", month)
      : getCurrentMonthDir();

    const filePath = path.join(monthDir, `${tipo}.json`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json([]);
    }

    const data = fs.readFileSync(filePath, "utf-8");
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    console.error("Get data error:", error);
    return NextResponse.json({ error: "Error al leer" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { tipo, id } = await request.json();
    const monthDir = getCurrentMonthDir();
    const filePath = path.join(monthDir, `${tipo}.json`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Archivo no encontrado" }, { status: 404 });
    }

    let data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    data = data.filter((item: any) => item.id !== id);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Error al eliminar" }, { status: 500 });
  }
}
