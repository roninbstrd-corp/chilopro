export type LuzNivel = "muy_baja" | "baja" | "ideal" | "alta" | "muy_alta";

export interface AnalisisLuz {
  brillo: number;
  nivel: LuzNivel;
  etiqueta: string;
  consejo: string;
  selfieOk: boolean;
}

function brilloPixel(r: number, g: number, b: number) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

/** Analiza región central (selfie / torso) del frame de cámara */
export function analizarLuzVideo(video: HTMLVideoElement): AnalisisLuz | null {
  if (video.videoWidth === 0) return null;

  const canvas = document.createElement("canvas");
  const w = 120;
  const h = 120;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const vw = video.videoWidth;
  const vh = video.videoHeight;
  const cropW = vw * 0.55;
  const cropH = vh * 0.55;
  const sx = (vw - cropW) / 2;
  const sy = vh * 0.12;

  ctx.drawImage(video, sx, sy, cropW, cropH, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;

  let sum = 0;
  const n = data.length / 4;
  for (let i = 0; i < data.length; i += 4) {
    sum += brilloPixel(data[i], data[i + 1], data[i + 2]);
  }
  const brillo = sum / n;

  let nivel: LuzNivel;
  let etiqueta: string;
  let consejo: string;
  let selfieOk: boolean;

  if (brillo < 45) {
    nivel = "muy_baja";
    etiqueta = "Muy oscuro";
    consejo = "Busca una ventana o luz frontal. Evita contraluz.";
    selfieOk = false;
  } else if (brillo < 75) {
    nivel = "baja";
    etiqueta = "Poca luz";
    consejo = "Acércate a una fuente de luz suave frente a ti.";
    selfieOk = false;
  } else if (brillo <= 165) {
    nivel = "ideal";
    etiqueta = "Iluminación ideal";
    consejo = "¡Perfecto! Buena luz en rostro y torso.";
    selfieOk = true;
  } else if (brillo <= 200) {
    nivel = "alta";
    etiqueta = "Luz fuerte";
    consejo = "Un poco brillante — gira ligeramente o baja exposición.";
    selfieOk = true;
  } else {
    nivel = "muy_alta";
    etiqueta = "Sobreexpuesto";
    consejo = "Demasiada luz directa. Busca sombra suave o reduce ventana.";
    selfieOk = false;
  }

  return { brillo: Math.round(brillo), nivel, etiqueta, consejo, selfieOk };
}
