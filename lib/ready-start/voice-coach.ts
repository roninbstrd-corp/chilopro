type DuckCallback = (ducking: boolean) => void;

let duckCallback: DuckCallback | null = null;
let muted = false;
let speaking = false;

export function setVoiceMuted(value: boolean) {
  muted = value;
  if (value && typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function isVoiceMuted() {
  return muted;
}

export function setDuckCallback(cb: DuckCallback | null) {
  duckCallback = cb;
}

function waitForVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      resolve([]);
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 300);
  });
}

function pickSpanishVoice(voices: SpeechSynthesisVoice[]) {
  return (
    voices.find((v) => v.lang.startsWith("es") && v.name.includes("Google")) ??
    voices.find((v) => v.lang.startsWith("es-MX")) ??
    voices.find((v) => v.lang.startsWith("es")) ??
    voices[0]
  );
}

export function cancelSpeech() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  speaking = false;
  duckCallback?.(false);
}

export async function speak(
  text: string,
  opts?: { duckMs?: number; rate?: number; priority?: boolean }
): Promise<void> {
  if (muted || typeof window === "undefined" || !window.speechSynthesis) return;

  const duckMs = opts?.duckMs ?? Math.min(8000, Math.max(3000, text.length * 55));

  if (opts?.priority) window.speechSynthesis.cancel();

  duckCallback?.(true);
  speaking = true;

  const voices = await waitForVoices();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "es-MX";
  utter.rate = opts?.rate ?? 0.95;
  utter.pitch = 1;
  const voice = pickSpanishVoice(voices);
  if (voice) utter.voice = voice;

  return new Promise((resolve) => {
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      speaking = false;
      setTimeout(() => duckCallback?.(false), 200);
      resolve();
    };

    utter.onend = done;
    utter.onerror = done;
    window.speechSynthesis.speak(utter);

    setTimeout(done, duckMs + 4000);
  });
}

export function isSpeaking() {
  return speaking;
}
