"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MenusRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/comida/platillos");
  }, [router]);
  return (
    <div className="min-h-screen flex items-center justify-center text-gray-500 text-sm">
      Redirigiendo a Platillos…
    </div>
  );
}
