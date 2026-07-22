"use client";

import { useEffect, useState } from "react";
import ComidaNav from "@/components/ComidaNav";
import { getAlarmas, setAlarmas, type AlarmaComida } from "@/lib/comida";

const DIAS = ["D", "L", "M", "X", "J", "V", "S"];

export default function AlarmaPage() {
  const [alarmas, setList] = useState<AlarmaComida[]>([]);
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">("default");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    setList(getAlarmas());
    if (typeof window !== "undefined" && !("Notification" in window)) {
      setPerm("unsupported");
    } else {
      setPerm(Notification.permission);
    }
  }, []);

  const pedirPermiso = async () => {
    if (!("Notification" in window)) {
      setMsg("Este navegador no soporta notificaciones.");
      return;
    }
    const p = await Notification.requestPermission();
    setPerm(p);
    if (p === "granted") {
      setMsg("Listo. Podrás recibir recordatorios de comida.");
      new Notification("ChiloPro Comida", {
        body: "Permiso de notificaciones activado 🍽️",
      });
    } else {
      setMsg("Sin permiso no podremos avisarte. Puedes activarlo en ajustes del navegador.");
    }
  };

  const update = (next: AlarmaComida[]) => {
    setList(next);
    setAlarmas(next);
  };

  const toggle = (id: string) => {
    update(
      alarmas.map((a) => (a.id === id ? { ...a, activa: !a.activa } : a))
    );
  };

  const setHora = (id: string, hora: string) => {
    update(alarmas.map((a) => (a.id === id ? { ...a, hora } : a)));
  };

  const probar = (a: AlarmaComida) => {
    if (Notification.permission !== "granted") {
      setMsg("Primero otorga permiso de notificaciones.");
      return;
    }
    new Notification(`Hora de: ${a.etiqueta}`, {
      body: `Son las ${a.hora}. Un recordatorio amable de ChiloPro.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-stone-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-secondary mb-1">Reloj / Alarma</h1>
        <p className="text-sm text-gray-600 mb-4">
          Elige cuándo recordarte comer. Pedimos permiso de notificaciones — tú decides.
        </p>
        <ComidaNav />

        <div className="bg-white border rounded-2xl p-5 mb-6 shadow-sm">
          <p className="text-sm text-gray-700 mb-3">
            Estado del permiso:{" "}
            <strong>
              {perm === "granted"
                ? "concedido"
                : perm === "denied"
                ? "denegado"
                : perm === "unsupported"
                ? "no disponible"
                : "pendiente"}
            </strong>
          </p>
          <button
            type="button"
            onClick={pedirPermiso}
            className="w-full bg-primary text-white py-2.5 rounded-xl font-bold text-sm"
          >
            Permitir notificaciones / alarmas
          </button>
          {msg && <p className="text-xs text-gray-600 mt-3">{msg}</p>}
        </div>

        <div className="space-y-3">
          {alarmas.map((a) => (
            <div key={a.id} className="bg-white border rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <p className="font-bold text-secondary">{a.etiqueta}</p>
                  <p className="text-[10px] text-gray-500">
                    {a.dias.map((d) => DIAS[d]).join(" · ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(a.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    a.activa
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-stone-100 text-gray-500"
                  }`}
                >
                  {a.activa ? "ON" : "OFF"}
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="time"
                  value={a.hora}
                  onChange={(e) => setHora(a.id, e.target.value)}
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => probar(a)}
                  className="text-xs font-bold border px-3 rounded-lg"
                >
                  Probar
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-gray-400 mt-6 text-center">
          Nota: en el navegador las notificaciones funcionan con la pestaña abierta o con
          service workers. En app nativa se pueden usar alarmas del sistema.
        </p>
      </div>
    </div>
  );
}
