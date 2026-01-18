export default function GymOnPage() {
  return (
    <div className="py-12 px-4 bg-gradient-to-br from-secondary to-secondary-light text-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">
          🎧 <span className="text-primary">Gym On</span>
        </h1>
        <p className="text-xl mb-8 text-gray-300">
          Entrenamiento guiado en tiempo real con acompañamiento inteligente
        </p>

        {/* Active Session Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 mb-8 border border-white/20">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">💪</div>
            <h2 className="text-3xl font-bold mb-2">Press de Banca</h2>
            <p className="text-gray-300">Serie 2 de 3</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">12</div>
              <div className="text-sm text-gray-300">Repeticiones</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">01:30</div>
              <div className="text-sm text-gray-300">Tiempo</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">85</div>
              <div className="text-sm text-gray-300">Calorías*</div>
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4 mb-4">
            <p className="text-center text-lg font-semibold mb-2">💨 Respiración</p>
            <p className="text-center text-2xl">
              <span className="text-green-300">Inspira</span> bajando → <span className="text-blue-300">Espira</span> subiendo
            </p>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-primary hover:bg-primary-dark text-white py-4 rounded-lg font-bold text-lg transition">
              ✅ Completar Serie
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white py-4 px-6 rounded-lg font-bold transition">
              ⏭️ Siguiente
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            *Calorías disponibles con ChiloPro PRO
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-bold mb-2">Guía por Audio</h3>
            <p className="text-gray-300 text-sm">
              Conecta tus audífonos y escucha instrucciones en tiempo real durante tu entrenamiento
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-2">Control Total</h3>
            <p className="text-gray-300 text-sm">
              Marca tus repeticiones, ajusta tiempos y personaliza la pantalla como quieras
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-4">⏱️</div>
            <h3 className="text-xl font-bold mb-2">Timer Inteligente</h3>
            <p className="text-gray-300 text-sm">
              Tiempo estimado por ejercicio que se ajusta según tu ritmo real
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Seguimiento (PRO)</h3>
            <p className="text-gray-300 text-sm">
              Calorías quemadas, progreso y estadísticas detalladas de tu entrenamiento
            </p>
          </div>
        </div>

        {/* Start Workout Button */}
        <div className="text-center">
          <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg text-xl font-bold transition shadow-lg">
            🚀 Iniciar Entrenamiento
          </button>
          <p className="text-gray-300 mt-4 text-sm">
            Selecciona una rutina o crea una nueva para comenzar
          </p>
        </div>
      </div>
    </div>
  );
}
