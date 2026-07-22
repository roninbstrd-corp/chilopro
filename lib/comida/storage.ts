import { PLATILLOS_BASE } from "./data";
import { buildCatalogoBase, clonarItem } from "./catalog";
import type {
  AlarmaComida,
  ConfigAvisoCompra,
  ItemComida,
  ItemCompra,
  ItemDespensa,
  PerfilNutricional,
  Platillo,
  RegistroComida,
} from "./types";
import { emojiParaProducto } from "./ingredientes";

const K = {
  perfil: "chilopro-comida-perfil",
  registro: "chilopro-comida-registro",
  platillos: "chilopro-comida-platillos-propios",
  itemsUsuario: "chilopro-comida-items-usuario",
  despensa: "chilopro-comida-despensa",
  compras: "chilopro-comida-compras",
  alarmas: "chilopro-comida-alarmas",
  agua: "chilopro-comida-agua",
  aviso: "chilopro-comida-aviso-compra",
  dietaActiva: "chilopro-comida-dieta-activa",
  fotosDieta: "chilopro-comida-fotos-dieta",
  cienciaTags: "chilopro-comida-ciencia-tags",
  recetas: "chilopro-comida-recetas-nuevas",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function getPerfil(): PerfilNutricional | null {
  return read<PerfilNutricional | null>(K.perfil, null);
}

export function setPerfil(p: PerfilNutricional) {
  write(K.perfil, p);
}

export function getItemsUsuario(): ItemComida[] {
  return read<ItemComida[]>(K.itemsUsuario, []);
}

export function getCatalogoCompleto(): ItemComida[] {
  const base = buildCatalogoBase();
  const user = getItemsUsuario();
  const byId = new Map<string, ItemComida>();
  for (const b of base) byId.set(b.id, b);
  for (const u of user) byId.set(u.id, { ...u, enBiblioteca: true, propio: true });
  return Array.from(byId.values());
}

export function getItemById(id: string): ItemComida | undefined {
  return getCatalogoCompleto().find((i) => i.id === id);
}

/** Agrega a tu biblioteca personal (área correspondiente) */
export function agregarABiblioteca(itemId: string): ItemComida | null {
  const item = buildCatalogoBase().find((i) => i.id === itemId);
  if (!item) return null;
  const user = getItemsUsuario();
  if (user.some((u) => u.id === itemId || u.nombre === item.nombre)) {
    return user.find((u) => u.id === itemId || u.nombre === item.nombre) ?? null;
  }
  const copia = clonarItem({ ...item, id: itemId, enBiblioteca: true });
  copia.id = itemId;
  copia.propio = true;
  copia.enBiblioteca = true;
  write(K.itemsUsuario, [copia, ...user]);
  return copia;
}

export function guardarItemUsuario(item: ItemComida) {
  const user = getItemsUsuario().filter((u) => u.id !== item.id);
  write(K.itemsUsuario, [{ ...item, propio: true, enBiblioteca: true }, ...user]);
  return item;
}

export function estaEnBiblioteca(itemId: string): boolean {
  return getItemsUsuario().some((u) => u.id === itemId);
}

export function getPlatillosCatalogo(): ItemComida[] {
  return getCatalogoCompleto().filter((i) => i.area === "platillo");
}

export function getLicuadosCatalogo(): ItemComida[] {
  return getCatalogoCompleto().filter((i) => i.area === "licuado");
}

export function getBebidasCatalogo(): ItemComida[] {
  return getCatalogoCompleto().filter((i) => i.area === "bebida");
}

export function getPlatillosPropios(): Platillo[] {
  return read<Platillo[]>(K.platillos, []);
}

export function getTodosPlatillos(): Platillo[] {
  return [...PLATILLOS_BASE, ...getPlatillosPropios()];
}

export function addPlatilloPropio(p: Omit<Platillo, "id" | "propio">) {
  const list = getPlatillosPropios();
  const nuevo: Platillo = {
    ...p,
    id: `propio-${Date.now()}`,
    propio: true,
  };
  write(K.platillos, [nuevo, ...list]);
  return nuevo;
}

export function getRegistro(): RegistroComida[] {
  return read<RegistroComida[]>(K.registro, []);
}

export function addRegistro(r: Omit<RegistroComida, "id">) {
  const item: RegistroComida = { ...r, id: `reg-${Date.now()}` };
  write(K.registro, [item, ...getRegistro()].slice(0, 2000));
  return item;
}

export function getDespensa(): ItemDespensa[] {
  return read<ItemDespensa[]>(K.despensa, []);
}

export function toggleDespensa(
  nombre: string,
  tener: boolean,
  opts?: { tipo?: "alimento" | "bebida"; cantidad?: string }
) {
  let list = getDespensa();
  if (tener) {
    const exists = list.find((x) => x.nombre.toLowerCase() === nombre.toLowerCase());
    if (!exists) {
      list = [
        {
          ingredienteId: `d-${Date.now()}`,
          nombre,
          cantidad: opts?.cantidad ?? "1",
          actualizado: new Date().toISOString(),
          tipo: opts?.tipo ?? (nombre.toLowerCase().includes("agua") || nombre.toLowerCase().includes("leche") ? "bebida" : "alimento"),
          emoji: emojiParaProducto(nombre),
        },
        ...list,
      ];
    }
  } else {
    list = list.filter((x) => x.nombre.toLowerCase() !== nombre.toLowerCase());
  }
  write(K.despensa, list);
  return list;
}

export function addDespensaItem(
  nombre: string,
  tipo: "alimento" | "bebida",
  cantidad = "1"
) {
  return toggleDespensa(nombre, true, { tipo, cantidad });
}

export function tieneEnDespensa(nombre: string): boolean {
  const n = nombre.toLowerCase();
  return getDespensa().some(
    (x) =>
      x.nombre.toLowerCase() === n ||
      x.nombre.toLowerCase().includes(n) ||
      n.includes(x.nombre.toLowerCase())
  );
}

export function getBibliotecaUsuario(): ItemComida[] {
  return getItemsUsuario();
}

export function getCompras(): ItemCompra[] {
  return read<ItemCompra[]>(K.compras, []);
}

function normNombreCompra(n: string) {
  return n.toLowerCase().trim();
}

export function getCantidadCompra(nombre: string): number {
  const c = getCompras().find(
    (x) => !x.comprado && normNombreCompra(x.nombre) === normNombreCompra(nombre)
  );
  return c?.cantidad ?? 0;
}

export function addCompra(
  nombre: string,
  origen?: string,
  opts?: { kcalUnitaria?: number }
) {
  const list = getCompras();
  const norm = normNombreCompra(nombre);
  const existing = list.find((c) => !c.comprado && normNombreCompra(c.nombre) === norm);
  if (existing) {
    const next = list.map((c) =>
      c.id === existing.id
        ? { ...c, cantidad: (c.cantidad ?? 1) + 1, kcalUnitaria: c.kcalUnitaria ?? opts?.kcalUnitaria }
        : c
    );
    write(K.compras, next);
    return next;
  }
  const item: ItemCompra = {
    id: `buy-${Date.now()}`,
    nombre,
    origen,
    agregadoEn: new Date().toISOString(),
    comprado: false,
    cantidad: 1,
    kcalUnitaria: opts?.kcalUnitaria,
  };
  const next = [item, ...list];
  write(K.compras, next);
  return next;
}

export function quitarUnaCompra(nombre: string) {
  const list = getCompras();
  const norm = normNombreCompra(nombre);
  const existing = list.find((c) => !c.comprado && normNombreCompra(c.nombre) === norm);
  if (!existing) return list;
  if ((existing.cantidad ?? 1) <= 1) {
    const next = list.filter((c) => c.id !== existing.id);
    write(K.compras, next);
    return next;
  }
  const next = list.map((c) =>
    c.id === existing.id ? { ...c, cantidad: (c.cantidad ?? 1) - 1 } : c
  );
  write(K.compras, next);
  return next;
}

/** Quita por completo de próximas compras (todos los pendientes con ese nombre) */
export function quitarDeCompras(nombre: string) {
  const norm = normNombreCompra(nombre);
  const next = getCompras().filter(
    (c) => c.comprado || normNombreCompra(c.nombre) !== norm
  );
  write(K.compras, next);
  return next;
}

export function marcarComprado(id: string) {
  const next = getCompras().map((c) =>
    c.id === id ? { ...c, comprado: true } : c
  );
  write(K.compras, next);
  const item = next.find((c) => c.id === id);
  if (item) toggleDespensa(item.nombre, true);
  return next;
}

export function enListaCompras(nombre: string): boolean {
  return getCompras().some(
    (c) => !c.comprado && c.nombre.toLowerCase() === nombre.toLowerCase()
  );
}

export function getAlarmas(): AlarmaComida[] {
  return read<AlarmaComida[]>(K.alarmas, [
    {
      id: "a1",
      etiqueta: "Desayuno",
      hora: "08:00",
      activa: false,
      dias: [1, 2, 3, 4, 5],
    },
    {
      id: "a2",
      etiqueta: "Comida",
      hora: "14:00",
      activa: false,
      dias: [0, 1, 2, 3, 4, 5, 6],
    },
    {
      id: "a3",
      etiqueta: "Cena",
      hora: "20:00",
      activa: false,
      dias: [0, 1, 2, 3, 4, 5, 6],
    },
  ]);
}

export function setAlarmas(list: AlarmaComida[]) {
  write(K.alarmas, list);
}

export function getAguaHoy(): number {
  const map = read<Record<string, number>>(K.agua, {});
  const hoy = new Date().toISOString().slice(0, 10);
  return map[hoy] ?? 0;
}

export function addAguaMl(ml: number) {
  const map = read<Record<string, number>>(K.agua, {});
  const hoy = new Date().toISOString().slice(0, 10);
  map[hoy] = (map[hoy] ?? 0) + ml;
  write(K.agua, map);
  return map[hoy];
}

export function getConfigAviso(): ConfigAvisoCompra {
  return read<ConfigAvisoCompra>(K.aviso, {
    modo: "dias",
    diasAnticipacion: 3,
    diaPago: 15,
  });
}

export function setConfigAviso(c: ConfigAvisoCompra) {
  write(K.aviso, c);
}

export function getDietaActiva(): string | null {
  return read<string | null>(K.dietaActiva, null);
}

export function setDietaActiva(id: string | null) {
  write(K.dietaActiva, id);
}

export function getCienciaTags(): string[] {
  return read<string[]>(K.cienciaTags, ["proteina", "saciedad", "ayuno"]);
}

export function setCienciaTags(tags: string[]) {
  write(K.cienciaTags, tags);
}

export function getRecetasNuevas(): { id: string; nombre: string; de: string }[] {
  return read(K.recetas, []);
}

export function addRecetaNueva(nombre: string, de: string) {
  const list = getRecetasNuevas();
  const item = { id: `rec-${Date.now()}`, nombre, de };
  write(K.recetas, [item, ...list]);
  return item;
}
