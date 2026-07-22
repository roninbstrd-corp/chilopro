const MUSIC_URL =
  "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bfac6d8.mp3?filename=lofi-study-112191.mp3";

let audio: HTMLAudioElement | null = null;
let baseVolume = 0.35;
let duckVolume = 0.12;
let enabled = false;

function ensureAudio() {
  if (typeof window === "undefined") return null;
  if (!audio) {
    audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = baseVolume;
    audio.crossOrigin = "anonymous";
  }
  return audio;
}

export function setMusicEnabled(on: boolean) {
  enabled = on;
  const el = ensureAudio();
  if (!el) return;
  if (on) {
    el.play().catch(() => {});
  } else {
    el.pause();
  }
}

export function isMusicEnabled() {
  return enabled;
}

export function setMusicDucking(ducking: boolean) {
  const el = ensureAudio();
  if (!el || !enabled) return;
  el.volume = ducking ? duckVolume : baseVolume;
}

export function setMusicVolume(vol: number) {
  baseVolume = Math.max(0, Math.min(1, vol));
  duckVolume = baseVolume * 0.35;
  const el = ensureAudio();
  if (el && enabled) el.volume = baseVolume;
}

export function stopMusic() {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  enabled = false;
}

export function setupMediaSession(title: string, onPause?: () => void, onPlay?: () => void) {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title,
    artist: "ChiloPro Ready & Start",
    album: "Modo entrenamiento",
  });
  navigator.mediaSession.setActionHandler("pause", () => onPause?.());
  navigator.mediaSession.setActionHandler("play", () => onPlay?.());
}

export function clearMediaSession() {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  navigator.mediaSession.metadata = null;
}
