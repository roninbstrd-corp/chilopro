export interface FiltroFoto {
  brillo: number;
  contraste: number;
  oscurecerBordes: number;
}

export const FILTRO_NEUTRO: FiltroFoto = {
  brillo: 0,
  contraste: 0,
  oscurecerBordes: 0,
};

export function aplicarFiltroCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  filtro: FiltroFoto
) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const d = imageData.data;
  const c = filtro.contraste;
  const factor = (259 * (c + 255)) / (255 * (259 - c));
  const b = filtro.brillo;
  const vignette = filtro.oscurecerBordes / 100;
  const cx = width / 2;
  const cy = height / 2;
  const maxDist = Math.sqrt(cx * cx + cy * cy);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      let r = d[i];
      let g = d[i + 1];
      let bl = d[i + 2];

      r = factor * (r - 128) + 128 + b;
      g = factor * (g - 128) + 128 + b;
      bl = factor * (bl - 128) + 128 + b;

      if (vignette > 0) {
        const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) / maxDist;
        const darken = 1 - vignette * dist * 0.85;
        r *= darken;
        g *= darken;
        bl *= darken;
      }

      d[i] = Math.max(0, Math.min(255, r));
      d[i + 1] = Math.max(0, Math.min(255, g));
      d[i + 2] = Math.max(0, Math.min(255, bl));
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

export async function solicitarCamara(): Promise<MediaStream | null> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    return null;
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });
  } catch {
    try {
      return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    } catch {
      return null;
    }
  }
}

export function capturarFrame(
  video: HTMLVideoElement,
  filtro: FiltroFoto,
  espejo = true
): string | null {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx || canvas.width === 0) return null;

  if (espejo) {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, 0, 0);
  if (espejo) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  if (filtro.brillo !== 0 || filtro.contraste !== 0 || filtro.oscurecerBordes !== 0) {
    aplicarFiltroCanvas(ctx, canvas.width, canvas.height, filtro);
  }

  return canvas.toDataURL("image/jpeg", 0.92);
}
