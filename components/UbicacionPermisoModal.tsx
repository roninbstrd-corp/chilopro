"use client";

interface UbicacionPermisoModalProps {
  onPermitir: () => void;
  onCancelar: () => void;
  cargando?: boolean;
  error?: string | null;
}

export default function UbicacionPermisoModal({
  onPermitir,
  onCancelar,
  cargando = false,
  error = null,
}: UbicacionPermisoModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
      onClick={onCancelar}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-5 py-4">
          <h2 className="text-lg font-bold">📍 Acceso a tu ubicación</h2>
          <p className="text-xs text-white/85 mt-0.5">Gimnasios cercanos a ti</p>
        </div>

        <div className="p-6 text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            ChiloPro usa tu ubicación <strong>solo en tu dispositivo</strong> para ordenar los
            gimnasios por distancia. No guardamos tu posición en nuestros servidores.
          </p>

          <ul className="text-left text-xs text-gray-600 space-y-2 mb-5 bg-sky-50 rounded-xl p-4 border border-sky-100">
            <li>• Al pulsar <strong>Permitir</strong>, el navegador te pedirá confirmación.</li>
            <li>• Elige <strong>Permitir</strong> o <strong>Mientras usas el sitio</strong>.</li>
            <li>• Si antes negaste el permiso, actívalo en el candado 🔒 de la barra del navegador.</li>
          </ul>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg p-3 mb-4 text-left">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancelar}
              disabled={cargando}
              className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              Ahora no
            </button>
            <button
              type="button"
              onClick={onPermitir}
              disabled={cargando}
              className="flex-1 py-3 bg-primary hover:bg-primary-dark disabled:opacity-60 text-white rounded-xl font-bold flex items-center justify-center gap-2"
            >
              {cargando ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Localizando…
                </>
              ) : (
                "Permitir ubicación"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
