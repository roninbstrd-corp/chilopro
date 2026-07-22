import type { ItemComida } from "./types";

/** Normaliza para comparar ingredientes ↔ despensa */
export function normNombre(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export type EstadoIngrediente = "tengo" | "pedido" | "falta";

export function estadoIngrediente(
  nombre: string,
  tieneFn: (n: string) => boolean,
  pedidoFn: (n: string) => boolean
): EstadoIngrediente {
  const n = normNombre(nombre);
  const despensa = tieneFn(nombre) || matchParcial(n, tieneFn);
  if (despensa) return "tengo";
  if (pedidoFn(nombre) || matchParcial(n, pedidoFn)) return "pedido";
  return "falta";
}

function matchParcial(n: string, fn: (nombre: string) => boolean): boolean {
  const palabras = n.split(/\s+/).filter((p) => p.length > 2);
  return palabras.some((p) => fn(p));
}

export function puedeHacerConDespensa(
  item: ItemComida,
  tieneFn: (n: string) => boolean
): { ok: boolean; faltan: string[]; tiene: number; total: number } {
  const faltan: string[] = [];
  let tiene = 0;
  for (const ing of item.ingredientes) {
    const ok =
      tieneFn(ing) ||
      matchParcial(normNombre(ing), tieneFn);
    if (ok) tiene++;
    else faltan.push(ing);
  }
  return {
    ok: faltan.length === 0,
    faltan,
    tiene,
    total: item.ingredientes.length,
  };
}

export function porcentajeDespensa(
  item: ItemComida,
  tieneFn: (n: string) => boolean
): number {
  const { tiene, total } = puedeHacerConDespensa(item, tieneFn);
  if (total === 0) return 100;
  return Math.round((tiene / total) * 100);
}

/** Ideas de platillos/licuados que usan este producto */
export function ideasParaProducto(
  nombreProducto: string,
  catalogo: ItemComida[]
): ItemComida[] {
  const n = normNombre(nombreProducto);
  return catalogo.filter((item) =>
    item.ingredientes.some((ing) => {
      const ni = normNombre(ing);
      return ni.includes(n) || n.includes(ni) || compartenPalabra(n, ni);
    })
  );
}

function compartenPalabra(a: string, b: string): boolean {
  const pa = a.split(/\s+/).filter((x) => x.length > 3);
  const pb = b.split(/\s+/).filter((x) => x.length > 3);
  return pa.some((x) => pb.some((y) => x.includes(y) || y.includes(x)));
}

export const EMOJI_PRODUCTO: Record<string, string> = {
  huevo: "🥚",
  huevos: "🥚",
  pollo: "🍗",
  arroz: "🍚",
  avena: "🥣",
  leche: "🥛",
  agua: "💧",
  espinaca: "🥬",
  platano: "🍌",
  yogurt: "🥛",
  almendra: "🥜",
  pasta: "🍝",
  carne: "🥩",
  atun: "🐟",
  salmon: "🐟",
  frijol: "🫘",
  proteina: "💪",
  whey: "💪",
};

export function emojiParaProducto(nombre: string): string {
  const n = normNombre(nombre);
  for (const [k, e] of Object.entries(EMOJI_PRODUCTO)) {
    if (n.includes(k)) return e;
  }
  return "📦";
}
