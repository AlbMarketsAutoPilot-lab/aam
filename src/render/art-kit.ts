// Shared pieces for the pictures: palette, ink outlines and reusable motions.
// Motions are CSS animations on transform / opacity only (cheap on phones), tuned per element with CSS variables:
//   --d duration (s), --dl delay (s), --a distance (px), --r angle (deg), --x / --y offset (px), --s scale.

export const INK = "#14304f";
/** Ink outline, normal and thin. */
export const S = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
export const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

export const C = {
  sky: "#cfeaff", water: "#7fc8f8", deep: "#3d74c4", grass: "#a8c94a", leaf: "#4c9a52", pine: "#2f7a45",
  red: "#d8433b", orange: "#e8862f", yellow: "#f2c230", gold: "#f6d55c", brown: "#a0683f", dbrown: "#6b4f34",
  mud: "#7a5c3e", gray: "#b8b2a6", steel: "#8d99a6", dark: "#3a2f45", white: "#fffdf6", snow: "#ffffff",
  skin: "#f5c9a0", pink: "#f08bb4", purple: "#9b59b6", teal: "#2aa198", paper: "#f7f1e3", glass: "#bfe6ff",
  sand: "#f1d9a6", cream: "#f7e2b8",
};

type Motion = "bob" | "sway" | "spin" | "drift" | "slide" | "move" | "puff" | "fall" | "twinkle" | "flicker" | "pulse"
  | "ripple" | "blink" | "hop" | "wave" | "shake" | "dash" | "tilt";

interface MotionOpts {
  d?: number; dl?: number; a?: number; r?: number; x?: number; y?: number; s?: number;
  /** Pivot point on the 100 × 100 grid (rotations and scaling around it); default: the element's own center. */
  o?: [number, number];
  /** Play backwards / alternate the other way. */
  rev?: boolean;
}

/** class + style attributes that give an element one of the shared motions. */
export function A(kind: Motion, o: MotionOpts = {}): string {
  const v: string[] = [];
  if (o.d !== undefined) v.push(`--d:${o.d}`);
  if (o.dl !== undefined) v.push(`--dl:${o.dl}`);
  if (o.a !== undefined) v.push(`--a:${o.a}`);
  if (o.r !== undefined) v.push(`--r:${o.r}`);
  if (o.x !== undefined) v.push(`--x:${o.x}`);
  if (o.y !== undefined) v.push(`--y:${o.y}`);
  if (o.s !== undefined) v.push(`--s:${o.s}`);
  if (o.o) v.push(`transform-box:view-box;transform-origin:${o.o[0]}px ${o.o[1]}px`);
  if (o.rev) v.push("animation-direction:alternate-reverse");
  return ` class="a-${kind}"${v.length ? ` style="${v.join(";")}"` : ""}`;
}

/** The shared motions (added to the page once, with the illustrations). */
export const KIT_CSS = `
.a-bob { animation: k-bob calc(var(--d, 2) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-bob { from { transform: translateY(0); } to { transform: translateY(calc(var(--a, 3) * -1px)); } }
.a-sway { animation: k-sway calc(var(--d, 2) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-sway { from { transform: rotate(calc(var(--r, 5) * -1deg)); } to { transform: rotate(calc(var(--r, 5) * 1deg)); } }
.a-tilt { animation: k-tilt calc(var(--d, 2) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-tilt { from { transform: rotate(0); } to { transform: rotate(calc(var(--r, 5) * 1deg)); } }
.a-spin { animation: k-spin calc(var(--d, 2) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-spin { to { transform: rotate(calc(var(--r, 360) * 1deg)); } }
.a-drift { animation: k-drift calc(var(--d, 6) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-drift { from { transform: translateX(calc(var(--x, 6) * -1px)); } to { transform: translateX(calc(var(--x, 6) * 1px)); } }
.a-slide { animation: k-slide calc(var(--d, 3) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-slide { from { transform: translate(0, 0); } to { transform: translate(calc(var(--x, 10) * 1px), calc(var(--y, 0) * 1px)); } }
.a-move { animation: k-move calc(var(--d, 3) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-move { 0% { transform: translate(0, 0); opacity: 0; } 12%, 85% { opacity: 1; } 100% { transform: translate(calc(var(--x, 20) * 1px), calc(var(--y, 0) * 1px)); opacity: 0; } }
.a-puff { animation: k-puff calc(var(--d, 3) * 1s) ease-out calc(var(--dl, 0) * 1s) infinite; opacity: 0; }
@keyframes k-puff { 0% { transform: translate(0, 0) scale(.4); opacity: 0; } 20% { opacity: .95; } 100% { transform: translate(calc(var(--x, 6) * 1px), calc(var(--y, -18) * 1px)) scale(var(--s, 1.5)); opacity: 0; } }
.a-fall { animation: k-fall calc(var(--d, 3) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-fall { 0% { transform: translate(0, 0); opacity: 0; } 12%, 85% { opacity: 1; } 100% { transform: translate(calc(var(--x, 0) * 1px), calc(var(--y, 40) * 1px)); opacity: 0; } }
.a-twinkle { animation: k-twinkle calc(var(--d, 1.8) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-twinkle { 0%, 100% { transform: scale(.3) rotate(0); opacity: 0; } 50% { transform: scale(1) rotate(45deg); opacity: 1; } }
.a-flicker { animation: k-flicker calc(var(--d, 1.2) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-flicker { from { opacity: .45; } to { opacity: 1; } }
.a-pulse { animation: k-pulse calc(var(--d, 1.2) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite alternate; }
@keyframes k-pulse { from { transform: scale(1); } to { transform: scale(var(--s, 1.12)); } }
.a-ripple { animation: k-ripple calc(var(--d, 2.4) * 1s) ease-out calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-ripple { 0% { transform: scale(.2); opacity: .9; } 100% { transform: scale(var(--s, 1.6)); opacity: 0; } }
.a-blink { animation: k-blink calc(var(--d, 3.6) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(.1); } }
.a-hop { animation: k-hop calc(var(--d, 1) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-hop { 0%, 55%, 100% { transform: translateY(0); } 25% { transform: translateY(calc(var(--a, 6) * -1px)); } }
.a-wave { animation: k-wave calc(var(--d, 1.6) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-wave { from { transform: translateX(0); } to { transform: translateX(20px); } }
.a-shake { animation: k-shake calc(var(--d, .5) * 1s) ease-in-out calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-shake { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(calc(var(--r, 4) * -1deg)); } 75% { transform: rotate(calc(var(--r, 4) * 1deg)); } }
.a-dash { animation: k-dash calc(var(--d, 1.5) * 1s) linear calc(var(--dl, 0) * 1s) infinite; }
@keyframes k-dash { to { stroke-dashoffset: -20; } }
`;
