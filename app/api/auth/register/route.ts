import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data", "usuarios");

export async function POST(request: NextRequest) {
  try {
    const { nombre, email, password } = await request.json();

    // Asegurar que existe el directorio
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const usuariosFile = path.join(dataDir, "usuarios.json");
    let usuarios: any[] = [];

    if (fs.existsSync(usuariosFile)) {
      const data = fs.readFileSync(usuariosFile, "utf-8");
      usuarios = JSON.parse(data);
    }

    // Verificar si el email ya existe
    if (usuarios.find((u) => u.email === email)) {
      return NextResponse.json({ error: "El email ya está registrado" }, { status: 400 });
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
      id: `user_${Date.now()}`,
      nombre,
      email,
      password, // En producción, usar hash bcrypt
      tipo: "usuario",
      fechaRegistro: new Date().toISOString(),
    };

    usuarios.push(nuevoUsuario);
    fs.writeFileSync(usuariosFile, JSON.stringify(usuarios, null, 2));

    // No devolver la contraseña
    const { password: _, ...userWithoutPassword } = nuevoUsuario;
    return NextResponse.json(userWithoutPassword);
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Error del servidor" }, { status: 500 });
  }
}
