"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/comida", label: "Inicio", exact: true },
  { href: "/comida/platillos", label: "Platillos" },
  { href: "/comida/registro", label: "Registro" },
  { href: "/comida/bebida", label: "Bebida" },
  { href: "/comida/dieta", label: "Dieta" },
  { href: "/comida/licuados", label: "Licuados" },
  { href: "/comida/compras", label: "Compras" },
  { href: "/comida/despensa", label: "Despensa" },
  { href: "/comida/alarma", label: "Alarma" },
  { href: "/comida/ciencia", label: "Ciencia" },
];

export default function ComidaNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1 scrollbar-thin">
      {LINKS.map((l) => {
        const active = l.exact ? path === l.href : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              active
                ? "bg-secondary text-white border-secondary"
                : "bg-white text-gray-700 border-stone-200 hover:border-primary"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
