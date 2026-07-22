export interface PosicionUsuario {
  lat: number;
  lng: number;
}

export type ErrorUbicacion =
  | "no_soportado"
  | "denegado"
  | "no_disponible"
  | "timeout"
  | "desconocido";

const STORAGE_KEY = "chilopro-ultima-ubicacion";
const STORAGE_TTL_MS = 30 * 60 * 1000;

export function mensajeErrorUbicacion(code: ErrorUbicacion): string {
  switch (code) {
    case "no_soportado":
      return "Tu navegador no soporta geolocalización. Prueba Chrome o Safari actualizado.";
    case "denegado":
      return "Permiso denegado. En iPhone: Ajustes → Safari → Ubicación. En Android: ícono de candado en la barra del navegador.";
    case "no_disponible":
      return "No pudimos obtener tu posición. Activa el GPS o la ubicación del dispositivo.";
    case "timeout":
      return "Tardó demasiado. Verifica que el GPS esté activo e inténtalo de nuevo.";
    default:
      return "Error al obtener ubicación. Inténtalo otra vez.";
  }
}

function mapGeolocationError(err: GeolocationPositionError): ErrorUbicacion {
  switch (err.code) {
    case err.PERMISSION_DENIED:
      return "denegado";
    case err.POSITION_UNAVAILABLE:
      return "no_disponible";
    case err.TIMEOUT:
      return "timeout";
    default:
      return "desconocido";
  }
}

export function guardarUbicacionCache(pos: PosicionUsuario) {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...pos, ts: Date.now() })
  );
  localStorage.setItem("chilopro-location-granted", "true");
}

export function leerUbicacionCache(): PosicionUsuario | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as PosicionUsuario & { ts?: number };
    if (data.ts && Date.now() - data.ts > STORAGE_TTL_MS) return null;
    if (typeof data.lat === "number" && typeof data.lng === "number") {
      return { lat: data.lat, lng: data.lng };
    }
  } catch {
    /* noop */
  }
  return null;
}

export function solicitarUbicacionUsuario(): Promise<PosicionUsuario> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      reject("no_soportado" as ErrorUbicacion);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const result = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        guardarUbicacionCache(result);
        resolve(result);
      },
      (err) => reject(mapGeolocationError(err)),
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  });
}

export async function estadoPermisoUbicacion(): Promise<PermissionState | "unsupported"> {
  if (typeof navigator === "undefined" || !("permissions" in navigator)) {
    return "unsupported";
  }
  try {
    const r = await navigator.permissions.query({ name: "geolocation" });
    return r.state;
  } catch {
    return "unsupported";
  }
}
