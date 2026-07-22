import type { ArticuloCiencia, DietaPlan, Licuado, Platillo } from "./types";

export const PLATILLOS_BASE: Platillo[] = [
  {
    id: "p-huevos-aguacate",
    nombre: "Huevos con aguacate",
    emoji: "🥑",
    descripcion: "Desayuno suave, rico en grasas buenas y proteína.",
    porcion: "2 huevos + ½ aguacate",
    macros: { kcal: 420, proteina: 18, grasas: 32, carbos: 8, fibra: 5 },
    tags: ["desayuno", "proteina"],
  },
  {
    id: "p-pollo-arroz",
    nombre: "Pollo con arroz y verduras",
    emoji: "🍗",
    descripcion: "Clásico post-entreno: proteína + carbos.",
    porcion: "150 g pollo + 1 taza arroz + verduras",
    macros: { kcal: 520, proteina: 42, grasas: 8, carbos: 58, fibra: 4 },
    tags: ["comida", "rendimiento"],
  },
  {
    id: "p-ensalada-atun",
    nombre: "Ensalada de atún",
    emoji: "🥗",
    descripcion: "Ligera, saciante y fácil de preparar.",
    porcion: "1 lata atún + ensalada mixta",
    macros: { kcal: 310, proteina: 28, grasas: 14, carbos: 12, fibra: 5 },
    tags: ["cena", "bajo-carb"],
  },
  {
    id: "p-avena-platano",
    nombre: "Avena con plátano",
    emoji: "🥣",
    descripcion: "Energía sostenida con fibra y potasio.",
    porcion: "½ taza avena + 1 plátano",
    macros: { kcal: 350, proteina: 10, grasas: 6, carbos: 64, fibra: 8 },
    tags: ["desayuno", "energia"],
  },
  {
    id: "p-salmon-quinoa",
    nombre: "Salmón con quinoa",
    emoji: "🐟",
    descripcion: "Omega-3 y proteína de calidad.",
    porcion: "120 g salmón + ¾ taza quinoa",
    macros: { kcal: 480, proteina: 34, grasas: 22, carbos: 32, fibra: 4 },
    tags: ["comida", "omega3"],
  },
  {
    id: "p-tacos-frijol",
    nombre: "Tacos de frijol y nopales",
    emoji: "🌮",
    descripcion: "Opción mexicana, fibra y sabor.",
    porcion: "3 tacos",
    macros: { kcal: 390, proteina: 16, grasas: 10, carbos: 58, fibra: 14 },
    tags: ["comida", "vegetariano"],
  },
  {
    id: "p-yogurt-nueces",
    nombre: "Yogur griego con nueces",
    emoji: "🥛",
    descripcion: "Snack proteico y crujiente.",
    porcion: "200 g yogur + 20 g nueces",
    macros: { kcal: 280, proteina: 22, grasas: 14, carbos: 12, fibra: 2 },
    tags: ["snack", "proteina"],
  },
  {
    id: "p-bowl-energia",
    nombre: "Bowl energético (granos)",
    emoji: "🥜",
    descripcion: "Almendras, cacahuate y semillas — mucha densidad calórica.",
    porcion: "1 bowl mixto 80 g",
    macros: { kcal: 480, proteina: 16, grasas: 38, carbos: 22, fibra: 8 },
    tags: ["snack", "energia", "granos"],
  },
];

export const LICUADOS: Licuado[] = [
  {
    id: "l-energia",
    nombre: "Rayo matutino",
    emoji: "⚡",
    tipo: "energia",
    descripcion: "Plátano, avena y mantequilla de cacahuate para arrancar.",
    macros: { kcal: 380, proteina: 12, grasas: 14, carbos: 52 },
    ingredientes: ["Plátano", "Avena", "Mantequilla de cacahuate", "Leche", "Miel"],
  },
  {
    id: "l-verde",
    nombre: "Verde Hermosillo",
    emoji: "🥬",
    tipo: "verde",
    descripcion: "Espinaca, pepino, manzana verde y limón.",
    macros: { kcal: 140, proteina: 4, grasas: 1, carbos: 28, fibra: 6 },
    ingredientes: ["Espinaca", "Pepino", "Manzana verde", "Limón", "Jengibre", "Agua"],
  },
  {
    id: "l-proteico",
    nombre: "Post-entreno Chilo",
    emoji: "💪",
    tipo: "proteico",
    descripcion: "Proteína en polvo, berries y yogurt.",
    macros: { kcal: 290, proteina: 32, grasas: 4, carbos: 28 },
    ingredientes: ["Proteína whey", "Fresas", "Arándanos", "Yogur griego", "Agua"],
  },
  {
    id: "l-saciedad",
    nombre: "Saciante ligero",
    emoji: "🌿",
    tipo: "saciedad",
    descripcion: "Fibra + proteína para bajar de peso sin pasar hambre.",
    macros: { kcal: 210, proteina: 18, grasas: 6, carbos: 22, fibra: 9 },
    ingredientes: ["Clara de huevo", "Espárragos", "Manzana", "Chía", "Canela", "Agua"],
  },
  {
    id: "l-cacao",
    nombre: "Cacao recovery",
    emoji: "🍫",
    tipo: "proteico",
    descripcion: "Cacao, plátano y proteína — como postre sano.",
    macros: { kcal: 320, proteina: 28, grasas: 6, carbos: 38 },
    ingredientes: ["Proteína chocolate", "Plátano", "Cacao puro", "Leche de almendra"],
  },
];

export const DIETAS: DietaPlan[] = [
  {
    id: "d-energia",
    nombre: "Dieta de energía",
    emoji: "⚡",
    enfoque: "Rendimiento diario",
    descripcion: "Más carbos complejos y comidas frecuentes para no bajonearte.",
    kcalDia: 2600,
    alimentosClave: ["Avena", "Arroz", "Plátano", "Pollo", "Huevo"],
    estricto: true,
  },
  {
    id: "d-granos",
    nombre: "Alta en granos y frutos secos",
    emoji: "🥜",
    enfoque: "Densidad calórica limpia",
    descripcion: "Almendras, cacahuate, nueces y semillas como base de snacks.",
    kcalDia: 2800,
    alimentosClave: ["Almendras", "Cacahuate", "Nueces", "Semillas de calabaza", "Avena"],
    estricto: true,
  },
  {
    id: "d-deficit",
    nombre: "Déficit suave",
    emoji: "🎯",
    enfoque: "Bajar grasa",
    descripcion: "Alto volumen, alta proteína, control calórico amable.",
    kcalDia: 1900,
    alimentosClave: ["Pollo", "Verduras", "Yogur", "Claras", "Fresas"],
    estricto: true,
  },
  {
    id: "d-mediterranea",
    nombre: "Estilo mediterráneo",
    emoji: "🫒",
    enfoque: "Salud a largo plazo",
    descripcion: "Aceite de oliva, pescado, legumbres y colores en el plato.",
    kcalDia: 2200,
    alimentosClave: ["Aceite de oliva", "Salmón", "Garbanzos", "Tomate", "Verduras"],
    estricto: false,
  },
];

export const CIENCIA_ARTICULOS: ArticuloCiencia[] = [
  {
    id: "c-pyy-glp1",
    titulo: "PYY y GLP-1: satiedad desde las proteínas",
    resumen:
      "Las proteínas estimulan péptidos intestinales como PYY y GLP-1, que envían señales de saciedad al cerebro y ayudan a regular el apetito.",
    tags: ["proteina", "saciedad", "hormonas", "glp1"],
    puntosClave: [
      "Una comida rica en proteína eleva PYY y GLP-1 más que una alta en grasa o azúcar.",
      "GLP-1 ralentiza el vaciado gástrico: te sientes lleno más tiempo.",
      "Distribuir proteína en 3–4 tomas mantiene mejor estas señales durante el día.",
    ],
    fuente: "Revisiones sobre péptidos gastrointestinales y control del apetito (literatura clínica).",
    actualizado: "2026-01",
  },
  {
    id: "c-trifuerza-prot",
    titulo: "La trifuerza: proteína, creatina y aminoácidos",
    resumen:
      "Proteína repará tejido, creatina mejora potencia en esfuerzos cortos, y aminoácidos esenciales (sobre todo leucina) disparan la síntesis muscular.",
    tags: ["proteina", "creatina", "aminoacidos", "fuerza"],
    puntosClave: [
      "1.6–2.2 g de proteína/kg/día suele ser un rango útil para entrenamiento.",
      "3–5 g de creatina al día es el protocolo de mantenimiento más estudiado.",
      "Los EAA / leucina potencian mTOR cuando la comida es baja en proteína.",
    ],
    fuente: "Consensos ISSN sobre proteína y creatina en deporte.",
    actualizado: "2025-11",
  },
  {
    id: "c-trifuerza-volumen",
    titulo: "Trifuerza de saciedad: alto volumen, fibra y proteína",
    resumen:
      "Comidas voluminosas (verduras, caldos), fibra soluble/insoluble y proteína juntas reducen calorías espontáneas sin sentirte restringido.",
    tags: ["fibra", "volumen", "proteina", "saciedad"],
    puntosClave: [
      "El volumen gástrico activa mecanorreceptores de saciedad.",
      "25–35 g de fibra/día apoyan microbiota y control de glucosa.",
      "Combinar las tres es más efectivo que solo “comer menos”.",
    ],
    fuente: "Estudios de densidad energética y control de peso.",
    actualizado: "2025-09",
  },
  {
    id: "c-ayuno",
    titulo: "Ayuno intermitente: qué sí y qué no promete",
    resumen:
      "El ayuno puede simplificar la ventana de comida, pero la pérdida de grasa depende del déficit calórico total, no solo del reloj.",
    tags: ["ayuno", "metabolismo", "horario"],
    puntosClave: [
      "16/8 es popular y sostenible para muchas personas.",
      "Entrena con energía: si rinde mal en ayunas, come antes.",
      "Hidrátate y prioriza proteína en la ventana de alimentación.",
    ],
    fuente: "Metanálisis de time-restricted eating vs restricción calórica continua.",
    actualizado: "2026-02",
  },
  {
    id: "c-cannabis-apetito",
    titulo: "Cannabis y apetito: el “munchies” con lupa",
    resumen:
      "El THC puede aumentar el apetito vía CB1; el efecto varía por dosis, tolerancia y contexto. No sustituye una estrategia nutricional.",
    tags: ["cannabis", "apetito", "cb1"],
    puntosClave: [
      "El sistema endocannabinoide participa en hambre y recompensa alimentaria.",
      "Si usas cannabis, planifica snacks proteicos/fibrosos para no disparar kcal vacías.",
      "La evidencia clínica en “mejorar dieta” es limitada y no es consejo médico.",
    ],
    fuente: "Revisiones sobre endocannabinoides y regulación del apetito.",
    actualizado: "2025-08",
  },
  {
    id: "c-5000kcal",
    titulo: "No todas las 5000 kcal pesan igual en tu cuerpo",
    resumen:
      "5000 kcal de queso o refrescos no impactan igual que 5000 kcal de huevo, legumbres, carne magra o fruta: satiedad, micronutrientes y adherencia cambian todo.",
    tags: ["densidad", "calidad", "kcal"],
    puntosClave: [
      "Alimentos ultraprocesados suelen facilitar comer de más sin darte cuenta.",
      "Proteína + fibra elevan el costo energético de la digestión y la saciedad.",
      "Elige calidad la mayor parte del tiempo; disfruta el resto sin culpa.",
    ],
    fuente: "Investigación sobre densidad energética y ultraprocesados.",
    actualizado: "2026-03",
  },
];

export const COMPARATIVA_5000: {
  titulo: string;
  items: { nombre: string; efecto: string; emoji: string }[];
} = {
  titulo: "Diferencia entre alimentos · ~5000 kcal",
  items: [
    {
      nombre: "Queso / ultraprocesados",
      efecto: "Fácil de comer de más, poca saciedad relativa, sodio alto.",
      emoji: "🧀",
    },
    {
      nombre: "Granos y frutos secos",
      efecto: "Densos en kcal y nutrientes; porción fácil de pasarse si no mides.",
      emoji: "🥜",
    },
    {
      nombre: "Legumbres",
      efecto: "Mucha fibra y volumen: llenan más por caloría.",
      emoji: "🫘",
    },
    {
      nombre: "Huevo y carne magra",
      efecto: "Alta proteína → más saciedad y mejor recuperación.",
      emoji: "🥚",
    },
    {
      nombre: "Fresas y fruta",
      efecto: "Baja densidad calórica: comerías un volumen enorme.",
      emoji: "🍓",
    },
    {
      nombre: "Pan refinado",
      efecto: "Rápido en sangre; conviene combinarlo con proteína/fibra.",
      emoji: "🍞",
    },
  ],
};

export const PRODUCTOS_EJEMPLO = [
  { id: "prod-pollo", nombre: "Pechuga de pollo", tipo: "alimento" as const, kcalUnidad: 165 },
  { id: "prod-huevo", nombre: "Huevos", tipo: "alimento" as const, kcalUnidad: 78 },
  { id: "prod-avena", nombre: "Avena", tipo: "alimento" as const, kcalUnidad: 150 },
  { id: "prod-almendra", nombre: "Almendras", tipo: "alimento" as const, kcalUnidad: 160 },
  { id: "prod-cacahuate", nombre: "Cacahuate", tipo: "alimento" as const, kcalUnidad: 170 },
  { id: "prod-espinaca", nombre: "Espinaca", tipo: "alimento" as const, kcalUnidad: 23 },
  { id: "prod-platano", nombre: "Plátano", tipo: "alimento" as const, kcalUnidad: 105 },
  { id: "prod-whey", nombre: "Proteína whey", tipo: "suplemento" as const, kcalUnidad: 120 },
  { id: "prod-chia", nombre: "Chía", tipo: "alimento" as const, kcalUnidad: 60 },
  { id: "prod-leche", nombre: "Leche / bebida vegetal", tipo: "bebida" as const, kcalUnidad: 110 },
  { id: "prod-arroz", nombre: "Arroz", tipo: "alimento" as const, kcalUnidad: 205 },
  { id: "prod-yogurt", nombre: "Yogur griego", tipo: "alimento" as const, kcalUnidad: 100 },
];
