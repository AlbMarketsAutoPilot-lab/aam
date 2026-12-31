// What the player chose in Settings, on this device: sounds on or off, celebrations full or small. Both on at first.
export interface Settings { sounds: boolean; full: boolean }
const KEY = "aam.settings.v1";

function load(): Settings {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Settings> | null;
    return { sounds: s?.sounds !== false, full: s?.full !== false };
  } catch {
    return { sounds: true, full: true };
  }
}
export const settings: Settings = load();
export function setSetting(k: keyof Settings, on: boolean): void {
  settings[k] = on;
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* not kept: it lasts as long as the page is open */ }
}
/** The device asks for less motion. */
export const still = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Sparks, fireworks and counting: only when wanted here and on the device. */
export const fullShow = (): boolean => settings.full && !still();
