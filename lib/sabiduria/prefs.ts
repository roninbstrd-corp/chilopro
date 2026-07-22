const KEY_SABIDURIA = "chilopro-sabiduria-activa";
const KEY_NOTAS = "chilopro-notas";

export function sabiduriaActiva(): boolean {
  if (typeof window === "undefined") return true;
  const v = localStorage.getItem(KEY_SABIDURIA);
  return v === null ? true : v === "true";
}

export function setSabiduriaActiva(on: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY_SABIDURIA, String(on));
}

export function notasKey(userId?: string) {
  return `${KEY_NOTAS}-${userId || "guest"}`;
}

export function leerNotas(userId?: string): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(notasKey(userId)) ?? "";
}

export function guardarNotas(texto: string, userId?: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(notasKey(userId), texto);
}
