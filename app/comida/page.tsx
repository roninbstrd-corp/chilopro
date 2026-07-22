"use client";

import Link from "next/link";
import ComidaNav from "@/components/ComidaNav";

const SECCIONES = [
  {
    href: "/tu-dia",
    emoji: "☀️",
    title: "Tu día",
    desc: "Resumen de hoy: entreno, comidas, agua y perfil en un solo lugar.",
  },
  {
    href: "/comida/platillos",
    emoji: "🍝",
    title: "Platillos",
    desc: "Catálogo, despensa, subir platillos y biblioteca (platillos, licuados, bebidas).",
  },
  {
    href: "/comida/registro",
    emoji: "📊",
    title: "Registro nutricional",
    desc: "Lo que comiste hoy, esta semana, el mes o el año — con metas según tu cuerpo.",
  },
  {
    href: "/comida/bebida",
    emoji: "💧",
    title: "Bebida / Agua",
    desc: "Calcula tu agua diaria por edad y peso, y lleva el vaso a vaso.",
  },
  {
    href: "/comida/dieta",
    emoji: "🎯",
    title: "Dieta",
    desc: "Planes más estrictos, fotos de progreso y comparativa de alimentos.",
  },
  {
    href: "/comida/licuados",
    emoji: "🥤",
    title: "Licuados",
    desc: "Energía, verdes, proteicos y saciedad. Ve qué ingredientes te faltan.",
  },
  {
    href: "/comida/compras",
    emoji: "🛒",
    title: "Compras",
    desc: "Lista de próximas compras con relojito mientras no las marques.",
  },
  {
    href: "/comida/despensa",
    emoji: "🧊",
    title: "Despensa / Refri",
    desc: "Lo que ya tienes y avisos de próxima compra a tu ritmo.",
  },
  {
    href: "/comida/alarma",
    emoji: "⏰",
    title: "Reloj / Alarma",
    desc: "Recuerdos amables de cuándo comer (con permiso de notificaciones).",
  },
  {
    href: "/comida/ciencia",
    emoji: "🔬",
    title: "Ciencia",
    desc: "PYY/GLP-1, trifuerzas, ayuno… elige los temas que te interesan.",
  },
];

export default function ComidaHubPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50/80 via-stone-50 to-amber-50/40 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-secondary mb-2">
          <span className="text-primary">Comida</span> ChiloPro
        </h1>
        <p className="text-gray-600 mb-6 max-w-2xl">
          Nutrición con calma: menús, registro, agua, dietas, licuados, despensa y un poco de
          ciencia — todo en un solo lugar.
        </p>
        <ComidaNav />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECCIONES.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="bg-white border border-stone-200 hover:border-primary/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
            >
              <span className="text-3xl block mb-3">{s.emoji}</span>
              <h2 className="font-bold text-secondary group-hover:text-primary transition">
                {s.title}
              </h2>
              <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
