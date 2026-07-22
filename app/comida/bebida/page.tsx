"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ComidaNav from "@/components/ComidaNav";
import TarjetaComida from "@/components/comida/TarjetaComida";
import {
  addAguaMl,
  addDespensaItem,
  aguaRecomendadaMl,
  getAguaHoy,
  getBebidasCatalogo,
  getDespensa,
  getPerfil,
  type ItemDespensa,
} from "@/lib/comida";

export default function BebidaPage() {
  const [tomado, setTomado] = useState(0);
  const [meta, setMeta] = useState(2500);
  const [despensaBebidas, setDespensaBebidas] = useState<ItemDespensa[]>([]);
  const [nuevaBebida, setNuevaBebida] = useState("");

  const bebidas = useMemo(() => getBebidasCatalogo(), []);

  useEffect(() => {
    const p = getPerfil();
    const peso = p?.pesoKg ?? 75;
    const edad = p?.edad ?? 28;
    const activo = p?.actividad !== "sedentario";
    setMeta(aguaRecomendadaMl(peso, edad, activo));
    setTomado(getAguaHoy());
    refreshDespensa();
  }, []);

  const refreshDespensa = () => {
    setDespensaBebidas(getDespensa().filter((d) => d.tipo === "bebida"));
  };

  const pct = Math.min(100, Math.round((tomado / meta) * 100));

  const beber = (ml: number) => setTomado(addAguaMl(ml));

  const addBebidaDespensa = () => {
    if (!nuevaBebida.trim()) return;
    addDespensaItem(nuevaBebida.trim(), "bebida");
    setNuevaBebida("");
    refreshDespensa();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-stone-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Bebida · Agua</h1>
        <p className="text-sm text-gray-600 mb-2">
          Hidratación y despensa de bebidas. Tu perfil (edad, peso) se ajusta en{" "}
          <Link href="/tu-dia" className="text-primary font-semibold">
            Tu día
          </Link>{" "}
          o en{" "}
          <Link href="/comida/registro" className="text-primary font-semibold">
            Registro nutricional
          </Link>
          .
        </p>
        <ComidaNav />

        <div className="bg-gradient-to-br from-sky-500 to-cyan-700 text-white rounded-2xl p-6 shadow-lg mb-8">
          <p className="text-xs font-bold uppercase text-white/70">Tu meta de hoy</p>
          <p className="text-4xl font-bold mt-1">{meta} ml</p>
          <div className="mt-4 h-3 rounded-full bg-white/25 overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-sm mt-2">
            Llevas <strong>{tomado} ml</strong> ({pct}%)
          </p>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[200, 250, 500].map((ml) => (
              <button
                key={ml}
                type="button"
                onClick={() => beber(ml)}
                className="bg-white/20 hover:bg-white/30 rounded-lg py-2 text-xs font-bold"
              >
                +{ml} ml
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-5 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-secondary">Despensa de bebidas</h2>
            <Link href="/comida/despensa" className="text-xs text-primary font-semibold">
              Despensa completa →
            </Link>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              value={nuevaBebida}
              onChange={(e) => setNuevaBebida(e.target.value)}
              placeholder="Ej: Agua, leche de almendra…"
              className="flex-1 border rounded-xl px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={addBebidaDespensa}
              className="bg-primary text-white px-4 rounded-xl font-bold"
            >
              +
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {despensaBebidas.length === 0 && (
              <p className="text-sm text-gray-500">Sin bebidas registradas.</p>
            )}
            {despensaBebidas.map((b) => (
              <span
                key={b.ingredienteId}
                className="inline-flex items-center gap-1.5 bg-cyan-50 border border-cyan-100 px-3 py-1.5 rounded-full text-sm"
              >
                {b.emoji} {b.nombre}
              </span>
            ))}
          </div>
        </div>

        <h2 className="font-bold text-secondary mb-3">Bebidas y licuados ligeros</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {bebidas.map((item) => (
            <TarjetaComida key={item.id} item={item} showDespensa />
          ))}
        </div>
      </div>
    </div>
  );
}
