// The sounds (dgm's effects, chosen by the owner; sources and licenses in src/assets/sounds/CREDITS.txt), no music. They are part of
// the app, so they work offline. Browsers allow sound only after a tap: all are made ready at the first one. Nothing waits
// for a sound, and none plays while a question is read aloud.
import { settings } from "./settings";

export type Effect = "tap" | "good" | "six" | "jump-up" | "win";
/** The files are equally loud; what comes often is quieter. */
const LEVEL: Record<Effect, number> = { tap: 0.22, good: 0.7, six: 0.75, "jump-up": 0.8, win: 0.8 };
const FILES: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>(["../assets/sounds/*.mp3", "!../assets/sounds/bad.mp3"], { eager: true, query: "?url", import: "default" }))
    .map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1, -4), url]),
);

let ctx: AudioContext | null = null, reading = false;
const buffers = new Map<string, Promise<AudioBuffer | null>>(), playing = new Set<{ src: AudioBufferSourceNode; gain: GainNode }>();

function buffer(name: string): Promise<AudioBuffer | null> {
  let b = buffers.get(name);
  if (!b) {
    b = fetch(FILES[name]).then((r) => r.arrayBuffer()).then((a) => ctx!.decodeAudioData(a)).catch(() => { buffers.delete(name); return null; });
    buffers.set(name, b);
  }
  return b;
}

export function play(name: Effect): void {
  if (!settings.sounds || reading || !ctx) return;
  const c = ctx, asked = performance.now();
  void Promise.all([buffer(name), c.state === "running" ? null : c.resume()]).then(([b]) => {
    if (!b || reading || !settings.sounds || performance.now() - asked > 600) return; // too late to belong to its moment
    const src = c.createBufferSource(), gain = c.createGain(), one = { src, gain };
    gain.gain.value = LEVEL[name];
    src.buffer = b;
    src.connect(gain).connect(c.destination);
    src.onended = () => playing.delete(one);
    playing.add(one);
    src.start();
  }).catch(() => undefined);
}

/** Everything still sounding fades out. */
export function stopSounds(): void {
  if (!ctx) return;
  for (const { src, gain } of playing) {
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    src.stop(ctx.currentTime + 0.3);
  }
  playing.clear();
}

/** A question is being read aloud (true) or no longer. */
export function whileReading(on: boolean): void {
  reading = on;
  if (on) stopSounds();
}

/** Called once, when the app starts. */
export function startSounds(): void {
  const wake = () => {
    if (!settings.sounds) return;
    try {
      if (!ctx) {
        ctx = new AudioContext();
        Object.keys(FILES).forEach((n) => void buffer(n));
      }
      if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    } catch { /* no sound here: the app goes on */ }
  };
  for (const e of ["pointerdown", "keydown", "click"]) addEventListener(e, wake, { capture: true });
  // a soft click on every button; an answer has its own sound, and the loudspeaker the voice
  addEventListener("click", (e) => { if ((e.target as Element | null)?.closest?.("button:not(.qz-opt, .qz-say, [aria-disabled=true])")) play("tap"); }, { capture: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) void ctx?.suspend(); else void ctx?.resume(); });
}
