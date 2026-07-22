type RepHandler = (total: number) => void;

let handler: RepHandler | null = null;
let repCount = 0;
let lastRepAt = 0;
let listening = false;
let lastMag = 9.8;

const PEAK_DELTA = 2.8;
const MIN_GAP_MS = 550;

function onMotion(e: DeviceMotionEvent) {
  if (!listening || !handler) return;
  const a = e.accelerationIncludingGravity;
  if (a?.x == null || a?.y == null || a?.z == null) return;

  const mag = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
  const delta = mag - lastMag;
  lastMag = mag * 0.85 + lastMag * 0.15;

  const now = Date.now();
  if (delta > PEAK_DELTA && now - lastRepAt > MIN_GAP_MS) {
    repCount += 1;
    lastRepAt = now;
    handler(repCount);
  }
}

export async function requestMotionPermission(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const AnyDM = DeviceMotionEvent as typeof DeviceMotionEvent & {
    requestPermission?: () => Promise<"granted" | "denied">;
  };
  if (typeof AnyDM.requestPermission === "function") {
    try {
      const r = await AnyDM.requestPermission();
      return r === "granted";
    } catch {
      return false;
    }
  }
  return "DeviceMotionEvent" in window;
}

export function startMotionRepCounter(onRep: RepHandler) {
  handler = onRep;
  repCount = 0;
  lastRepAt = 0;
  lastMag = 9.8;
  listening = true;
  window.addEventListener("devicemotion", onMotion);
}

export function stopMotionRepCounter() {
  listening = false;
  handler = null;
  window.removeEventListener("devicemotion", onMotion);
}

export function resetMotionRepCounter() {
  repCount = 0;
  lastRepAt = 0;
}

export function getMotionRepCount() {
  return repCount;
}
