import { Platform, Vibration } from "react-native";

// A small buzzer for "time's up" (web: Web Audio, so there is no sound file to load).
// Browsers only allow sound after a tap, so unlockSound() is called from the Start button.

let context: AudioContext | null = null;

export function unlockSound() {
  if (Platform.OS !== "web" || typeof window === "undefined") return;
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    context = context ?? new Ctor();
    if (context.state === "suspended") context.resume().catch(() => undefined);
  } catch {
    context = null;
  }
}

/** Three falling beeps and a vibration (where the device supports it). Silent if sound is not unlocked. */
export function playTimeUp() {
  try {
    if (Platform.OS !== "web") Vibration.vibrate(600);
    else if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate([200, 100, 200, 100, 400]);
  } catch {
    // Vibration is a bonus.
  }
  if (!context || context.state !== "running") return;
  const start = context.currentTime;
  [880, 660, 440].forEach((frequency, index) => {
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    const at = start + index * 0.28;
    const length = index === 2 ? 0.6 : 0.2;
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.25, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    oscillator.connect(gain).connect(context!.destination);
    oscillator.start(at);
    oscillator.stop(at + length + 0.05);
  });
}
