// Grade 5 Topic 11: units, prisms, figures and boxes for the volume questions (used by t11.ts and extra11.ts).
import { int, pick, type Rnd } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { sys } from "./build";
import { type Cand, cm, type Gen, nq, re, X } from "./shared";

export type U = { s: string; c: string; q: string; w: string; w1: string };
export const CM: U = { s: "cm", c: "cubic centimeters", q: "square centimeters", w: "centimeters", w1: "centimeter" }, IN: U = { s: "in.", c: "cubic inches", q: "square inches", w: "inches", w1: "inch" };
export const MT: U = { s: "m", c: "cubic meters", q: "square meters", w: "meters", w1: "meter" }, FT: U = { s: "ft", c: "cubic feet", q: "square feet", w: "feet", w1: "foot" };
export const small = () => (sys.us ? IN : CM), large = () => (sys.us ? FT : MT), any = (rnd: Rnd) => (rnd() < 0.6 ? small() : large());
export type T3 = [number, number, number];
export const vol = ([l, w, h]: T3) => l * w * h;
export const alt = (...f: Gen[]): Gen => (rnd, level) => pick(rnd, f)(rnd, level);
/** a × b × c = product */
export const prod = (...n: number[]) => `${n.map(cm).join(` ${X} `)} = ${cm(n.reduce((a, b) => a * b, 1))}`;
/** a number answer; near mistakes are steps of 10 from 100 on */
export const num = (level: Level, q: string, n: number, cands: Cand[], how: string, extra: Partial<Question> = {}) => nq(level, q, n, cands, how, n >= 100 ? 10 : 1, extra);
export const dims = ([l, w, h]: T3, u: U) => `${l} ${u.s} long, ${w} ${u.s} wide, and ${h} ${u.s} tall`;
export const byBy = ([l, w, h]: T3, u: U) => `${l} ${u.s} by ${w} ${u.s} by ${h} ${u.s}`;
/** the usual slips for the volume of one prism */
export const slips = ([l, w, h]: T3): Cand[] => [[l + w + h, "That adds the three edges; multiply them."], [l * w, "That is only the area of the base."], [(l + w) * h, "That adds the length and the width; multiply them."], [2 * (l * w + l * h + w * h), "That is the area of all the faces, not the volume."], [l * w * (h + 1), "That is one layer too many."], [l * w * (h - 1), "That is one layer too few."]];

// ======================= unit cubes =======================
export type Cell = [number, number, number];
/** heights[y][x] in cubes, y = 0 in front */
export const cellsOf = (hm: number[][]): Cell[] => hm.flatMap((r, y) => r.flatMap((h, x) => Array.from({ length: h }, (_, z): Cell => [x, y, z])));
export const build = (hm: number[][]): { pic: CountPic } => ({ pic: { kind: "build", cells: cellsOf(hm), mid: true } });
export const full = ([l, w, h]: T3) => Array.from({ length: w }, () => Array.from({ length: l }, () => h));
/** the bottom layer of a prism and one column in the back left corner */
export const start = ([l, w, h]: T3) => full([l, w, 1]).map((r, y) => r.map((_, x) => (y === w - 1 && x === 0 ? h : 1)));
/** cubes that show at least one face in the drawing (top, front or right) */
export const shows = (hm: number[][]) => { const c = cellsOf(hm), has = new Set(c.map((p) => p.join())); return c.filter(([x, y, z]) => !(has.has([x, y, z + 1].join()) && has.has([x + 1, y, z].join()) && has.has([x, y - 1, z].join()))).length; };
export const box = (rnd: Rnd, ok: (b: T3) => boolean = () => true): T3 => re(() => { const b: T3 = [int(rnd, 3, 6), int(rnd, 2, 4), int(rnd, 2, 5)]; return b[1] + b[2] <= 8 && ok(b) ? b : undefined; });
export const layers = ([l, w, h]: T3) => `Each layer has ${prod(l, w)} cubes, and there are ${h} layers: ${prod(l * w, h)}.`;
export const CUB = "cubic units";
export const fig = (rnd: Rnd, L: [number, number], W: [number, number], H: [number, number], ok: (hm: number[][]) => boolean = () => true) => re(() => {
  const l = int(rnd, ...L), w = int(rnd, ...W), h = int(rnd, ...H), hm: number[][] = [];
  for (let y = 0; y < w; y++) { hm.push([]); for (let x = l - 1; x >= 0; x--) hm[y][x] = int(rnd, Math.max(x < l - 1 ? hm[y][x + 1] : 0, y ? hm[y - 1][x] : 0), h); }
  const a = hm.flat(), n = a.reduce((p, q) => p + q, 0);
  return hm[w - 1][0] === h && hm[w - 1][l - 1] > 0 && hm[0][0] > 0 && new Set(a).size > 1 && n <= l * w * h - 4 && ok(hm) ? hm : undefined;
});
export const tot = (hm: number[][]) => hm.flat().reduce((a, b) => a + b, 0), lay = (hm: number[][], z: number) => hm.flat().filter((h) => h > z).length, hi = (hm: number[][]) => Math.max(...hm.flat());
export const NG = "There are no gaps under the cubes.", NU = "There are no gaps under these unit cubes.";
export const byLayer = (hm: number[][]) => { const n = Array.from({ length: hi(hm) }, (_, z) => lay(hm, z)); return `Count by layers from the bottom: ${n.join(" + ")} = ${tot(hm)}.`; };
export const iSlips = (hm: number[][]): Cand[] => { const V = tot(hm), T: T3 = [hm[0].length, hm.length, hi(hm)]; return [[shows(hm), "That counts only the cubes that show."], [lay(hm, 0), "That is the bottom layer only."], [vol(T), "That is a full prism around the figure."], [V - lay(hm, hi(hm) - 1), "That leaves out the top layer."], [V + lay(hm, 1), "That counts the second layer twice."]]; };
// ======================= cubes and prisms with units =======================
export const one = (b: T3, u: U, ask?: "l" | "w" | "h"): { pic: CountPic } => ({ pic: { kind: "prism", cols: [[b[0], b[2]]], w: b[1], u: u.s, ...(ask ? { ask } : {}) } });
export const mid = (rnd: Rnd, ok: (b: T3) => boolean = () => true): T3 => re(() => { const b: T3 = [int(rnd, 6, 15), int(rnd, 4, 12), int(rnd, 4, 12)]; return b[0] >= b[1] && vol(b) >= 100 && ok(b) ? b : undefined; });
export type Fg = { cols: [number, number][]; w: number };
export const cp = (f: Fg, u: U, o: { parts?: true; ask?: "hr" } = {}): { pic: CountPic } => ({ pic: { kind: "prism", cols: f.cols, w: f.w, u: u.s, ...o } });
/** two parts of different heights, the taller one on the left or on the right */
export const step = (rnd: Rnd, ok: (f: Fg) => boolean = () => true): Fg => re(() => {
  const h = int(rnd, 6, 12), a: [number, number] = [int(rnd, 3, 8), h], b: [number, number] = [int(rnd, 3, 9), int(rnd, 2, h - 3)], f: Fg = { cols: rnd() < 0.5 ? [a, b] : [b, a], w: int(rnd, 2, 7) };
  return a[0] !== b[0] && ok(f) ? f : undefined;
});
export const pv = (f: Fg) => f.cols.map(([l, h]) => l * f.w * h), sum = (a: number[]) => a.reduce((x, y) => x + y, 0), len = (f: Fg) => sum(f.cols.map(([l]) => l)), top = (f: Fg) => Math.max(...f.cols.map(([, h]) => h));
export const pHow = (f: Fg) => { const p = pv(f); return `${f.cols.map(([l, h]) => prod(l, f.w, h)).join("; ")}. ${p.map(cm).join(" + ")} = ${cm(sum(p))}.`; };
export const cSlips = (f: Fg): Cand[] => { const p = pv(f); return [[len(f) * f.w * top(f), "That is one full prism; the figure is not that tall everywhere."], [Math.max(...p), "That is one of the parts only."], [Math.min(...p), "That is one of the parts only."], [sum(f.cols.map(([l, h]) => l * h)), "That leaves out the width."], [len(f) * f.w * sum(f.cols.map(([, h]) => h)), "That gives every part all the heights; work out each part alone."]]; };
export type Rg = [number, number];
/** a thing: its name, and its length, width and height in the Metric and the US version */
export type Th = { n: string; big?: true; m: [Rg, Rg, Rg]; us: [Rg, Rg, Rg] };
export const SM: Th[] = [
  { n: "shoebox", m: [[28, 34], [15, 20], [10, 13]], us: [[11, 14], [6, 8], [4, 6]] }, { n: "gift box", m: [[14, 25], [8, 14], [5, 12]], us: [[8, 12], [5, 8], [3, 7]] },
  { n: "drawer", m: [[30, 45], [20, 30], [8, 12]], us: [[14, 20], [10, 13], [4, 7]] }, { n: "lunch box", m: [[18, 24], [12, 16], [6, 9]], us: [[8, 11], [6, 7], [3, 5]] },
];
export const BG: Th[] = [
  { n: "storage room", big: true, m: [[5, 12], [3, 5], [3, 4]], us: [[12, 20], [8, 11], [8, 10]] }, { n: "swimming pool", big: true, m: [[12, 25], [5, 10], [2, 3]], us: [[24, 40], [12, 20], [4, 8]] },
  { n: "shipping container", big: true, m: [[6, 12], [2, 3], [2, 3]], us: [[20, 40], [7, 8], [8, 9]] }, { n: "garage", big: true, m: [[6, 9], [4, 5], [3, 4]], us: [[20, 24], [12, 18], [8, 10]] },
];
/** all but the pool, which is deep, not tall */
export const DRY = [...SM, ...BG.filter((t) => t.n !== "swimming pool")];
export const thing = (rnd: Rnd, l: Th[]): [Th, T3, U] => { const t = pick(rnd, l), r = sys.us ? t.us : t.m; return [t, r.map(([a, b]) => int(rnd, a, b)) as T3, t.big ? large() : small()]; };
export const how = (b: T3) => `Length ${X} width ${X} height: ${prod(...b)}.`;
export const tank = (rnd: Rnd): T3 => (sys.us ? [int(rnd, 20, 30), int(rnd, 10, 14), int(rnd, 12, 18)] : [5 * int(rnd, 8, 14), 5 * int(rnd, 5, 8), 5 * int(rnd, 6, 9)]);
export const kBox = (rnd: Rnd): T3 => (sys.us ? [int(rnd, 8, 15), int(rnd, 4, 8), int(rnd, 3, 10)] : [int(rnd, 12, 24), int(rnd, 6, 12), int(rnd, 5, 15)]);
