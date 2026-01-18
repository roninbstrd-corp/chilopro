"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="bg-secondary text-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Chilo<span className="text-primary">Pro</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 items-center">
            <Link href="/gimnasios" className="hover:text-primary transition">
              Gimnasios
            </Link>
            <Link href="/ejercicios" className="hover:text-primary transition">
              Ejercicios
            </Link>
            <Link href="/comunidad" className="hover:text-primary transition">
              Comunidad
            </Link>
            <Link href="/gym-on" className="hover:text-primary transition">
              Gym On
            </Link>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="px-4 py-2 rounded hover:bg-secondary-light transition"
                >
                  Dashboard
                </Link>
                {(user.tipo === "admin" || user.tipo === "programador") && (
                  <Link
                    href="/admin"
                    className="px-4 py-2 rounded hover:bg-secondary-light transition"
                  >
                    🔧 Admin
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="bg-primary hover:bg-primary-dark px-4 py-2 rounded transition"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 rounded hover:bg-secondary-light transition"
                >
                  Iniciar Sesión
                </Link>
                <Link
                  href="/registro"
                  className="bg-primary hover:bg-primary-dark px-4 py-2 rounded transition"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link
              href="/gimnasios"
              className="block py-2 hover:text-primary transition"
              onClick={() => setMenuOpen(false)}
            >
              Gimnasios
            </Link>
            <Link
              href="/ejercicios"
              className="block py-2 hover:text-primary transition"
              onClick={() => setMenuOpen(false)}
            >
              Ejercicios
            </Link>
            <Link
              href="/comunidad"
              className="block py-2 hover:text-primary transition"
              onClick={() => setMenuOpen(false)}
            >
              Comunidad
            </Link>
            <Link
              href="/gym-on"
              className="block py-2 hover:text-primary transition"
              onClick={() => setMenuOpen(false)}
            >
              Gym On
            </Link>
            <div className="pt-4 border-t border-gray-700 space-y-2">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block py-2 text-center hover:text-primary transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  {(user.tipo === "admin" || user.tipo === "programador") && (
                    <Link
                      href="/admin"
                      className="block py-2 text-center hover:text-primary transition"
                      onClick={() => setMenuOpen(false)}
                    >
                      🔧 Admin
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="w-full bg-primary hover:bg-primary-dark py-2 text-center rounded transition"
                  >
                    Cerrar Sesión
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="block py-2 text-center hover:text-primary transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Iniciar Sesión
                  </Link>
                  <Link
                    href="/registro"
                    className="block bg-primary hover:bg-primary-dark py-2 text-center rounded transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
