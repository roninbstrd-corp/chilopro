import { LICUADOS, PLATILLOS_BASE } from "./data";
import { calcularTiempos } from "./timing";
import type { AreaComida, ItemComida, Licuado, Macros, Platillo } from "./types";

const ING_PLATILLOS: Record<string, string[]> = {
  "p-huevos-aguacate": ["Huevos", "Aguacate", "Sal", "Pimienta"],
  "p-pollo-arroz": ["Pechuga de pollo", "Arroz", "Verduras mixtas", "Aceite de oliva"],
  "p-ensalada-atun": ["Atún en lata", "Lechuga", "Tomate", "Limón"],
  "p-avena-platano": ["Avena", "Plátano", "Leche", "Canela"],
  "p-salmon-quinoa": ["Salmón", "Quinoa", "Limón", "Espárragos"],
  "p-tacos-frijol": ["Tortillas", "Frijoles", "Nopales", "Cebolla"],
  "p-yogurt-nueces": ["Yogur griego", "Nueces", "Miel"],
  "p-bowl-energia": ["Almendras", "Cacahuate", "Semillas de calabaza", "Avena"],
  "p-pasta-albondigas": [
    "Pasta",
    "Carne molida",
    "Salsa de tomate",
    "Ajo",
    "Cebolla",
    "Queso parmesano",
  ],
};

const PLATILLOS_EXTRA: ItemComida[] = [
  {
    id: "p-pasta-albondigas",
    nombre: "Pasta con albóndigas",
    emoji: "🍝",
    descripcion:
      "Clásico reconfortante: carbos + proteína. Ideal después de entrenar piernas.",
    porcion: "1 plato mediano (~350 g)",
    macros: { kcal: 580, proteina: 32, grasas: 18, carbos: 72, fibra: 6 },
    ingredientes: ING_PLATILLOS["p-pasta-albondigas"],
    area: "platillo",
    tiempos: calcularTiempos({
      kcal: 580,
      proteina: 32,
      grasas: 18,
      carbos: 72,
      fibra: 6,
    }),
    tags: ["comida", "proteina", "pasta"],
    nuevo: true,
  },
];

function platilloAItem(p: Platillo, extra?: Partial<ItemComida>): ItemComida {
  const ingredientes = ING_PLATILLOS[p.id] ?? ["Ingredientes varios"];
  const macros = p.macros;
  return {
    id: p.id,
    nombre: p.nombre,
    emoji: p.emoji,
    descripcion: p.descripcion,
    porcion: p.porcion,
    macros,
    ingredientes,
    area: "platillo",
    tiempos: calcularTiempos(macros),
    tags: p.tags,
    propio: p.propio,
    ...extra,
  };
}

function licuadoAItem(l: Licuado): ItemComida {
  return {
    id: l.id,
    nombre: l.nombre,
    emoji: l.emoji,
    descripcion: l.descripcion,
    porcion: "1 vaso ~350 ml",
    macros: l.macros,
    ingredientes: l.ingredientes,
    area: "licuado",
    tiempos: calcularTiempos(l.macros),
    tags: [l.tipo, "licuado"],
  };
}

export const BEBIDAS_BASE: ItemComida[] = [
  {
    id: "b-agua",
    nombre: "Agua natural",
    emoji: "💧",
    descripcion: "Hidratación base sin calorías.",
    porcion: "500 ml",
    macros: { kcal: 0, proteina: 0, grasas: 0, carbos: 0 },
    ingredientes: ["Agua"],
    area: "bebida",
    tiempos: { saciedadMin: 30, digestionMin: 15, hambreEstimadaMin: 45 },
    tags: ["hidratacion"],
  },
  {
    id: "b-agua-limon",
    nombre: "Agua con limón",
    emoji: "🍋",
    descripcion: "Refrescante y ligera en electrolitos.",
    porcion: "500 ml",
    macros: { kcal: 8, proteina: 0, grasas: 0, carbos: 2 },
    ingredientes: ["Agua", "Limón"],
    area: "bebida",
    tiempos: calcularTiempos({ kcal: 8, proteina: 0, grasas: 0, carbos: 2 }),
    tags: ["hidratacion"],
  },
  {
    id: "b-smoothie-verde",
    nombre: "Smoothie verde ligero",
    emoji: "🥤",
    descripcion: "Espinaca, pepino y manzana — bebida nutritiva.",
    porcion: "400 ml",
    macros: { kcal: 120, proteina: 3, grasas: 1, carbos: 26, fibra: 5 },
    ingredientes: ["Espinaca", "Pepino", "Manzana verde", "Agua"],
    area: "bebida",
    tiempos: calcularTiempos({
      kcal: 120,
      proteina: 3,
      grasas: 1,
      carbos: 26,
      fibra: 5,
    }),
    tags: ["verde", "bebida"],
    nuevo: true,
  },
];

export function buildCatalogoBase(): ItemComida[] {
  const platillos = PLATILLOS_BASE.map((p) =>
    platilloAItem(p, {
      nuevo: p.id === "p-salmon-quinoa" || p.id === "p-tacos-frijol",
    })
  );
  const ids = new Set(platillos.map((p) => p.id));
  const extras = PLATILLOS_EXTRA.filter((e) => !ids.has(e.id));
  const licuados = LICUADOS.map(licuadoAItem);
  return [...platillos, ...extras, ...licuados, ...BEBIDAS_BASE];
}

export function itemDesdePlatillo(
  p: Omit<Platillo, "id" | "propio"> & { ingredientes?: string[] }
): ItemComida {
  const macros = p.macros;
  return {
    id: `propio-${Date.now()}`,
    nombre: p.nombre,
    emoji: p.emoji,
    descripcion: p.descripcion,
    porcion: p.porcion,
    macros,
    ingredientes: p.ingredientes ?? ["A definir"],
    area: "platillo",
    tiempos: calcularTiempos(macros),
    tags: p.tags,
    propio: true,
    enBiblioteca: true,
  };
}

export function clonarItem(item: ItemComida): ItemComida {
  return {
    ...item,
    id: `user-${item.area}-${Date.now()}`,
    propio: true,
    enBiblioteca: true,
  };
}
