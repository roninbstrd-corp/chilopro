import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data", "usuarios");

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Asegurar que existe el directorio
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Leer usuarios
    const usuariosFile = path.join(dataDir, "usuarios.json");
    let usuarios: any[] = [];

    if (fs.existsSync(usuariosFile)) {
      const data = fs.readFileSync(usuariosFile, "utf-8");
      usuarios = JSON.parse(data);
    }

    // Buscar usuario
    const usuario = usuarios.find(
      (u) => u.email === email && u.password === password
    );

    if (usuario) {
      // No devolver la contraseña
      const { password: _, ...userWithoutPassword } = usuario;
      return NextResponse.json(userWithoutPassword);
    }

    return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Error del servidor" }, { status: 500 });
  }
}
