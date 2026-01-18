"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import PermissionsModal from "@/components/PermissionsModal";

export default function Home() {
  const [showPermissions, setShowPermissions] = useState(false);

  useEffect(() => {
    // Verificar si ya se pidieron permisos
    const permissionsRequested = localStorage.getItem("chilopro-permissions-requested");
    if (!permissionsRequested) {
      // Esperar 2 segundos antes de mostrar para que la página cargue
      setTimeout(() => {
        setShowPermissions(true);
      }, 2000);
    }
  }, []);
  return (
    <div className="flex flex-col">
      {showPermissions && (
        <PermissionsModal
          onComplete={() => {
            setShowPermissions(false);
          }}
        />
      )}
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary to-secondary-light text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Chilo<span className="text-primary">Pro</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Tu compañero inteligente de fitness: gimnasios, ejercicios, comunidad y más
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/gimnasios"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition"
            >
              Buscar Gimnasios
            </Link>
            <Link
              href="/ejercicios"
              className="bg-white hover:bg-gray-100 text-secondary px-8 py-4 rounded-lg text-lg font-semibold transition"
            >
              Explorar Ejercicios
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-secondary">
            Todo lo que necesitas en un solo lugar
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
              <div className="text-4xl mb-4">🏋️‍♂️</div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Busca Gimnasios Chilos</h3>
              <p className="text-gray-600">
                Encuentra los mejores gimnasios cerca de ti con filtros inteligentes y reseñas de la comunidad
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Biblioteca de Ejercicios</h3>
              <p className="text-gray-600">
                Videos, GIFs, imágenes y descripciones detalladas de cientos de ejercicios profesionales
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Comunidad Fitness</h3>
              <p className="text-gray-600">
                Conéctate con otros, comparte logros, rutinas y forma parte de una comunidad activa
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Gym On</h3>
              <p className="text-gray-600">
                Entrenamiento guiado en tiempo real con audio, indicaciones de respiración y seguimiento
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">¿Listo para comenzar?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Únete a ChiloPro y lleva tu entrenamiento al siguiente nivel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/registro"
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-lg text-lg font-semibold transition"
            >
              Crear Cuenta Gratis
            </Link>
            <Link
              href="/pro"
              className="bg-secondary hover:bg-secondary-light text-white px-8 py-4 rounded-lg text-lg font-semibold transition border-2 border-white"
            >
              Conocer ChiloPro PRO
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600 text-lg">Ejercicios Disponibles</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">100+</div>
              <div className="text-gray-600 text-lg">Gimnasios en Red</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">10K+</div>
              <div className="text-gray-600 text-lg">Usuarios Activos</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
