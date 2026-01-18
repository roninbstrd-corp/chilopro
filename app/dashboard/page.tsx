"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [ejerciciosGuardados, setEjerciciosGuardados] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="py-12 px-4 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">
            Bienvenido, <span className="text-primary">{user.nombre}</span>
          </h1>
          <p className="text-gray-600">Tu centro de control de ChiloPro</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link
            href="/ejercicios"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="text-4xl mb-4">💪</div>
            <h3 className="text-xl font-bold text-secondary mb-2">Ejercicios</h3>
            <p className="text-gray-600">Explora la biblioteca de ejercicios</p>
          </Link>

          <Link
            href="/gym-on"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-bold text-secondary mb-2">Gym On</h3>
            <p className="text-gray-600">Inicia tu entrenamiento guiado</p>
          </Link>

          <Link
            href="/gimnasios"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="text-4xl mb-4">🏋️‍♂️</div>
            <h3 className="text-xl font-bold text-secondary mb-2">Gimnasios</h3>
            <p className="text-gray-600">Encuentra tu gym chilo</p>
          </Link>
        </div>

        {/* Mis Ejercicios Guardados */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-secondary mb-4">💾 Mis Ejercicios Guardados</h2>
          {ejerciciosGuardados.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">Aún no has guardado ningún ejercicio</p>
              <Link
                href="/ejercicios"
                className="text-primary hover:underline font-semibold"
              >
                Explorar Ejercicios →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {ejerciciosGuardados.map((ej) => (
                <div key={ej.id} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-bold text-secondary">{ej.nombre}</h4>
                  <p className="text-sm text-gray-600">{ej.categoria}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Acceso Admin/Programador */}
        {(user.tipo === "admin" || user.tipo === "programador") && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-primary mb-4">
              🔧 Panel de Administración
            </h2>
            <Link
              href="/admin"
              className="inline-block bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Ir al Panel Admin
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
