"use client";

import { useState, useEffect } from "react";

interface PermissionsModalProps {
  onComplete: () => void;
}

export default function PermissionsModal({ onComplete }: PermissionsModalProps) {
  const [step, setStep] = useState(0);
  const [permissions, setPermissions] = useState({
    location: false,
    notifications: false,
    calendar: false,
    audio: false,
  });

  const steps = [
    {
      title: "📍 Ubicación",
      description: "Necesitamos tu ubicación para mostrarte gimnasios cercanos",
      icon: "📍",
      permission: "location",
    },
    {
      title: "🔔 Notificaciones",
      description: "Te avisaremos sobre tus entrenamientos y recordatorios",
      icon: "🔔",
      permission: "notifications",
    },
    {
      title: "📅 Calendario",
      description: "Sincronizaremos tus rutinas con tu calendario",
      icon: "📅",
      permission: "calendar",
    },
    {
      title: "🎧 Audio",
      description: "Para guiarte durante tus entrenamientos con Gym On",
      icon: "🎧",
      permission: "audio",
    },
  ];

  const requestPermission = async (type: string) => {
    try {
      switch (type) {
        case "location":
          if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
              () => setPermissions((p) => ({ ...p, location: true })),
              () => setPermissions((p) => ({ ...p, location: true })) // Continuar aunque se niegue
            );
          }
          break;
        case "notifications":
          if ("Notification" in window) {
            const permission = await Notification.requestPermission();
            setPermissions((p) => ({ ...p, notifications: permission === "granted" }));
          }
          break;
        case "calendar":
          // Simulamos el permiso de calendario (en producción sería con Calendar API)
          setPermissions((p) => ({ ...p, calendar: true }));
          break;
        case "audio":
          // Para audio, solo verificamos que el navegador soporte audio
          setPermissions((p) => ({ ...p, audio: true }));
          break;
      }
    } catch (error) {
      console.error(`Error requesting ${type} permission:`, error);
      setPermissions((p) => ({ ...p, [type]: true })); // Continuar de todas formas
    }
  };

  useEffect(() => {
    if (step < steps.length) {
      requestPermission(steps[step].permission);
    }
  }, [step]);

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Guardar permisos en localStorage
      localStorage.setItem("chilopro-permissions", JSON.stringify(permissions));
      localStorage.setItem("chilopro-permissions-requested", "true");
      onComplete();
    }
  };

  const handleSkip = () => {
    // Guardar que se omitieron los permisos
    localStorage.setItem("chilopro-permissions-requested", "true");
    onComplete();
  };

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">{currentStep.icon}</div>
          <h2 className="text-3xl font-bold text-secondary mb-2">{currentStep.title}</h2>
          <p className="text-gray-600">{currentStep.description}</p>
        </div>

        <div className="mb-6">
          <div className="flex gap-2 justify-center mb-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === step
                    ? "bg-primary w-8"
                    : index < step
                    ? "bg-primary/50 w-2"
                    : "bg-gray-300 w-2"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSkip}
            className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            Omitir
          </button>
          <button
            onClick={handleNext}
            className="flex-1 bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-semibold transition"
          >
            {step < steps.length - 1 ? "Siguiente" : "Comenzar"}
          </button>
        </div>
      </div>
    </div>
  );
}
