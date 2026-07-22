"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/contexts/AuthContext";
import { todosLosEjercicios, CATEGORIAS_EJERCICIOS } from "@/lib/ejercicios";
import {
  PLAN_SEMANAL_DEFAULT,
  migratePlanFechas,
  migratePlanSemanal,
  type CategoriaMuscular,
  type DiaSemana,
  type PlanDia,
  diaSemanaDeFecha,
} from "@/lib/plan-semanal";

export interface RutinaItem {
  ejercicioId: number;
  cantidad: number;
}

export interface CalendarEntry {
  id: string;
  date: string;
  ejercicioIds: number[];
  titulo?: string;
}

interface RutinaContextType {
  items: RutinaItem[];
  calendar: CalendarEntry[];
  planSemanal: Record<DiaSemana, PlanDia>;
  planPorFecha: Record<string, PlanDia>;
  totalEjercicios: number;
  conteoPorCategoria: Record<string, number>;
  ultimaCategoriaAgregada: string | null;
  getCantidad: (ejercicioId: number) => number;
  getTotalPorCategoria: (categoria: string) => number;
  getCategoriasParaFecha: (date: string) => PlanDia;
  getCategoriaParaFecha: (date: string) => CategoriaMuscular | null;
  getDiasParaCategoria: (categoria: CategoriaMuscular) => DiaSemana[];
  agregar: (ejercicioId: number) => void;
  quitar: (ejercicioId: number) => void;
  limpiarRutina: () => void;
  limpiarCategoria: (categoria: string) => void;
  asignarDiaSemana: (dia: DiaSemana, categorias: PlanDia) => void;
  asignarFecha: (date: string, categorias: PlanDia) => void;
  agregarCategoriaAFecha: (date: string, categoria: CategoriaMuscular) => void;
  intercambiarFechas: (fechaA: string, fechaB: string) => void;
  copiarFechaADia: (desde: string, hacia: string) => void;
  agendarDia: (date: string, ejercicioIds: number[], titulo?: string) => void;
  quitarAgenda: (id: string) => void;
  entradasParaFecha: (date: string) => CalendarEntry[];
  entradasRango: (from: Date, to: Date) => CalendarEntry[];
}

const RutinaContext = createContext<RutinaContextType | undefined>(undefined);

function storageKey(userId: string | undefined, suffix: string) {
  return `chilopro-${suffix}-${userId || "guest"}`;
}

function formatDateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function RutinaProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [items, setItems] = useState<RutinaItem[]>([]);
  const [calendar, setCalendar] = useState<CalendarEntry[]>([]);
  const [planSemanal, setPlanSemanal] =
    useState<Record<DiaSemana, PlanDia>>(PLAN_SEMANAL_DEFAULT);
  const [planPorFecha, setPlanPorFecha] = useState<Record<string, PlanDia>>({});
  const [hydrated, setHydrated] = useState(false);
  const [ultimaCategoriaAgregada, setUltimaCategoriaAgregada] = useState<string | null>(null);

  useEffect(() => {
    try {
      const rutinaRaw = localStorage.getItem(storageKey(userId, "rutina"));
      const calRaw = localStorage.getItem(storageKey(userId, "calendario"));
      const planSemRaw = localStorage.getItem(storageKey(userId, "plan-semanal"));
      const planFechaRaw = localStorage.getItem(storageKey(userId, "plan-fechas"));
      setItems(
        rutinaRaw
          ? JSON.parse(rutinaRaw).map((i: RutinaItem) => ({
              ...i,
              cantidad: Math.min(1, i.cantidad || 1),
            }))
          : []
      );
      setCalendar(calRaw ? JSON.parse(calRaw) : []);
      setPlanSemanal(migratePlanSemanal(planSemRaw ? JSON.parse(planSemRaw) : null));
      setPlanPorFecha(migratePlanFechas(planFechaRaw ? JSON.parse(planFechaRaw) : null));
    } catch {
      setItems([]);
      setCalendar([]);
    }
    setHydrated(true);
  }, [userId]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey(userId, "rutina"), JSON.stringify(items));
  }, [items, userId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey(userId, "calendario"), JSON.stringify(calendar));
  }, [calendar, userId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey(userId, "plan-semanal"), JSON.stringify(planSemanal));
  }, [planSemanal, userId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey(userId, "plan-fechas"), JSON.stringify(planPorFecha));
  }, [planPorFecha, userId, hydrated]);

  const resolverCategorias = useCallback(
    (date: string): PlanDia => {
      if (Object.prototype.hasOwnProperty.call(planPorFecha, date)) {
        return [...(planPorFecha[date] ?? [])];
      }
      const dow = diaSemanaDeFecha(date);
      return [...(planSemanal[dow] ?? [])];
    },
    [planPorFecha, planSemanal]
  );

  const fijarFecha = useCallback((date: string, categorias: PlanDia) => {
    setPlanPorFecha((prev) => ({ ...prev, [date]: [...categorias] }));
  }, []);

  const getCategoriasParaFecha = useCallback(
    (date: string) => resolverCategorias(date),
    [resolverCategorias]
  );

  const getCategoriaParaFecha = useCallback(
    (date: string): CategoriaMuscular | null => {
      const cats = resolverCategorias(date);
      return cats[0] ?? null;
    },
    [resolverCategorias]
  );

  const getDiasParaCategoria = useCallback(
    (categoria: CategoriaMuscular): DiaSemana[] => {
      return (Object.entries(planSemanal) as [string, PlanDia][])
        .filter(([, cats]) => cats.includes(categoria))
        .map(([dow]) => Number(dow) as DiaSemana);
    },
    [planSemanal]
  );

  const asignarDiaSemana = useCallback((dia: DiaSemana, categorias: PlanDia) => {
    setPlanSemanal((prev) => ({ ...prev, [dia]: [...categorias] }));
  }, []);

  const asignarFecha = useCallback(
    (date: string, categorias: PlanDia) => {
      fijarFecha(date, categorias);
    },
    [fijarFecha]
  );

  const agregarCategoriaAFecha = useCallback(
    (date: string, categoria: CategoriaMuscular) => {
      const actuales = resolverCategorias(date);
      if (actuales.includes(categoria)) return;
      fijarFecha(date, [...actuales, categoria]);
    },
    [resolverCategorias, fijarFecha]
  );

  const intercambiarFechas = useCallback(
    (fechaA: string, fechaB: string) => {
      if (fechaA === fechaB) return;
      const a = resolverCategorias(fechaA);
      const b = resolverCategorias(fechaB);
      fijarFecha(fechaA, b);
      fijarFecha(fechaB, a);
    },
    [resolverCategorias, fijarFecha]
  );

  const copiarFechaADia = useCallback(
    (desde: string, hacia: string) => {
      if (desde === hacia) return;
      const origen = resolverCategorias(desde);
      fijarFecha(hacia, [...origen]);
    },
    [resolverCategorias, fijarFecha]
  );

  const getCantidad = useCallback(
    (ejercicioId: number) => items.find((i) => i.ejercicioId === ejercicioId)?.cantidad ?? 0,
    [items]
  );

  const agregar = useCallback((ejercicioId: number) => {
    const ej = todosLosEjercicios.find((e) => e.id === ejercicioId);
    if (ej) setUltimaCategoriaAgregada(ej.categoria);

    setItems((prev) => {
      const existing = prev.find((i) => i.ejercicioId === ejercicioId);
      if (existing) return prev;
      return [...prev, { ejercicioId, cantidad: 1 }];
    });
  }, []);

  useEffect(() => {
    if (!ultimaCategoriaAgregada) return;
    const t = setTimeout(() => setUltimaCategoriaAgregada(null), 2500);
    return () => clearTimeout(t);
  }, [ultimaCategoriaAgregada]);

  const quitar = useCallback((ejercicioId: number) => {
    setItems((prev) => prev.filter((i) => i.ejercicioId !== ejercicioId));
  }, []);

  const limpiarRutina = useCallback(() => setItems([]), []);

  const limpiarCategoria = useCallback((categoria: string) => {
    setItems((prev) =>
      prev.filter((item) => {
        const ej = todosLosEjercicios.find((e) => e.id === item.ejercicioId);
        return ej?.categoria !== categoria;
      })
    );
  }, []);

  const agendarDia = useCallback((date: string, ejercicioIds: number[], titulo?: string) => {
    if (ejercicioIds.length === 0) return;
    setCalendar((prev) => [
      ...prev,
      {
        id: `${date}-${Date.now()}`,
        date,
        ejercicioIds: Array.from(new Set(ejercicioIds)),
        titulo,
      },
    ]);
  }, []);

  const quitarAgenda = useCallback((id: string) => {
    setCalendar((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const entradasParaFecha = useCallback(
    (date: string) => calendar.filter((e) => e.date === date),
    [calendar]
  );

  const entradasRango = useCallback(
    (from: Date, to: Date) => {
      const fromKey = formatDateKey(from);
      const toKey = formatDateKey(to);
      return calendar.filter((e) => e.date >= fromKey && e.date <= toKey);
    },
    [calendar]
  );

  const totalEjercicios = useMemo(() => items.length, [items]);

  const conteoPorCategoria = useMemo(() => {
    const map: Record<string, number> = {};
    for (const cat of CATEGORIAS_EJERCICIOS) map[cat] = 0;
    for (const item of items) {
      const ej = todosLosEjercicios.find((e) => e.id === item.ejercicioId);
      if (ej) map[ej.categoria] = (map[ej.categoria] || 0) + 1;
    }
    return map;
  }, [items]);

  const getTotalPorCategoria = useCallback(
    (categoria: string) => conteoPorCategoria[categoria] ?? 0,
    [conteoPorCategoria]
  );

  const value = useMemo(
    () => ({
      items,
      calendar,
      planSemanal,
      planPorFecha,
      totalEjercicios,
      conteoPorCategoria,
      ultimaCategoriaAgregada,
      getCantidad,
      getTotalPorCategoria,
      getCategoriasParaFecha,
      getCategoriaParaFecha,
      getDiasParaCategoria,
      agregar,
      quitar,
      limpiarRutina,
      limpiarCategoria,
      asignarDiaSemana,
      asignarFecha,
      agregarCategoriaAFecha,
      intercambiarFechas,
      copiarFechaADia,
      agendarDia,
      quitarAgenda,
      entradasParaFecha,
      entradasRango,
    }),
    [
      items,
      calendar,
      planSemanal,
      planPorFecha,
      totalEjercicios,
      conteoPorCategoria,
      ultimaCategoriaAgregada,
      getCantidad,
      getTotalPorCategoria,
      getCategoriasParaFecha,
      getCategoriaParaFecha,
      getDiasParaCategoria,
      agregar,
      quitar,
      limpiarRutina,
      limpiarCategoria,
      asignarDiaSemana,
      asignarFecha,
      agregarCategoriaAFecha,
      intercambiarFechas,
      copiarFechaADia,
      agendarDia,
      quitarAgenda,
      entradasParaFecha,
      entradasRango,
    ]
  );

  return <RutinaContext.Provider value={value}>{children}</RutinaContext.Provider>;
}

export function useRutina() {
  const ctx = useContext(RutinaContext);
  if (!ctx) throw new Error("useRutina must be used within RutinaProvider");
  return ctx;
}

export { formatDateKey };
