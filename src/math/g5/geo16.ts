// Grade 5 Topic 16: triangles and quadrilaterals on the grid and as cards, their names and sides, used by t16.ts and extra16.ts.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import { turn14 } from "../g1";
import { KITE15, PG15 } from "../g3/t15";
import type { CountPic, GeoShape } from "../../render/art-count";
import { sys } from "./build";
import { D3, re, type TCand, tq as tq0 } from "./shared";
import { GX, GY, op, pl, type Pt, same,  } from "./plane14";

/** `tq` for answers that are sentences too: one period, not two */
export const tq: typeof tq0 = (...a) => { const q = tq0(...a); return { ...q, right: q.right.replace(/\.\. /, ". ") }; };
export type P = Pt[];
export const sub = (a: Pt, b: Pt): Pt => [b[0] - a[0], b[1] - a[1]];
export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const crs = (u: Pt, v: Pt) => u[0] * v[1] - u[1] * v[0];
export const dot = (u: Pt, v: Pt) => u[0] * v[0] + u[1] * v[1];
export const l2 = (u: Pt) => u[0] ** 2 + u[1] ** 2;
export const side = (p: P, i: number) => sub(p[i % p.length], p[(i + 1) % p.length]);
export const convex = (p: P) => { const s = p.map((_, i) => Math.sign(crs(side(p, i), side(p, i + 1)))); return s[0] !== 0 && s.every((x) => x === s[0]); };
/** a move in words: [3, −1] → "right 3, down 1" */
export const mv = ([x, y]: Pt) => [x ? `${x > 0 ? "right" : "left"} ${Math.abs(x)}` : "", y ? `${y > 0 ? "up" : "down"} ${Math.abs(y)}` : ""].filter(Boolean).join(", ");
export const an = (w: string) => (/^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`);
/** "A", "A and C", "A, C, and E" */
export const and = (l: (string | number)[]) => (l.length < 3 ? l.join(" and ") : `${l.slice(0, -1).join(", ")}, and ${l[l.length - 1]}`);

// ======================= figures on the coordinate plane =======================
export type AK = "acute" | "right" | "obtuse";
export type SK = "isosceles" | "scalene";
export const angK = (p: P, i: number): AK => { const n = p.length, d = dot(sub(p[i], p[(i + n - 1) % n]), sub(p[i], p[(i + 1) % n])); return d > 0 ? "acute" : d === 0 ? "right" : "obtuse"; };
export const triA = (p: P): AK => (p.some((_, i) => angK(p, i) === "right") ? "right" : p.some((_, i) => angK(p, i) === "obtuse") ? "obtuse" : "acute");
export const triS = (p: P): SK => (new Set(p.map((_, i) => l2(side(p, i)))).size < 3 ? "isosceles" : "scalene");
/** two lengths that look different */
export const far = (a: number, b: number) => Math.min(a, b) / Math.max(a, b) < 0.82;
/** an angle that is a right angle or clearly not one, and not too narrow */
export const clear = (u: Pt, v: Pt) => { const c = dot(u, v) ** 2 / (l2(u) * l2(v)); return c === 0 || (c > 0.05 && c < 0.85); };
export const size = (p: P): Pt => [Math.max(...p.map((v) => v[0])) - Math.min(...p.map((v) => v[0])), Math.max(...p.map((v) => v[1])) - Math.min(...p.map((v) => v[1]))];
export const fits = (p: P) => { const [w, h] = size(p); return w >= 2 && h >= 2 && w <= 9 && h <= 5; };
/** a figure somewhere on the grid, off the axes */
export const put = (rnd: Rnd, p: P): P => { const [w, h] = size(p), x0 = Math.min(...p.map((v) => v[0])), y0 = Math.min(...p.map((v) => v[1])), dx = int(rnd, 1, GX - w), dy = int(rnd, 1, GY - h); return p.map(([x, y]): Pt => [x - x0 + dx, y - y0 + dy]); };
export const VS: P = [];
for (let x = -6; x <= 6; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y >= 4) VS.push([x, y]);
export let TRIS: Record<string, P[]> | undefined;
/** triangles whose kinds are clear to the eye, by both names */
export const tris = () => {
  if (TRIS) return TRIS;
  TRIS = {};
  for (const u of VS) for (const v of VS) {
    const p: P = [[0, 0], u, v], l = [l2(u), l2(v), l2(sub(u, v))];
    if (crs(u, v) < 6 || !fits(p) || l[2] < 4 || p.some((_, i) => !clear(sub(p[i], p[(i + 1) % 3]), sub(p[i], p[(i + 2) % 3])))) continue;
    if ([[0, 1], [0, 2], [1, 2]].some(([i, j]) => l[i] !== l[j] && !far(l[i], l[j]))) continue;
    const k = `${triA(p)}, ${triS(p)}`; (TRIS[k] ??= []).push(p);
  }
  return TRIS;
};
export const tri = (rnd: Rnd, a: AK, s: SK = pick(rnd, ["isosceles", "scalene"] as const)): P => put(rnd, pick(rnd, tris()[`${a}, ${s}`]));
export type Cat = "square" | "rectangle" | "rhombus" | "parallelogram" | "trapezoid" | "quadrilateral";
export const CATS: Cat[] = ["square", "rectangle", "rhombus", "parallelogram", "trapezoid"];
export const nPar = (p: P) => [0, 1].filter((i) => crs(side(p, i), side(p, i + 2)) === 0).length;
export const nRt = (p: P) => p.filter((_, i) => angK(p, i) === "right").length;
export const allEq = (p: P) => p.every((_, i) => l2(side(p, i)) === l2(side(p, 0)));
export const catOf = (p: P): Cat => (nPar(p) === 2 ? (nRt(p) === 4 ? (allEq(p) ? "square" : "rectangle") : allEq(p) ? "rhombus" : "parallelogram") : nPar(p) === 1 ? "trapezoid" : "quadrilateral");
/** every name that fits a shape with that best name */
export const FITS: Record<Cat, Cat[]> = { square: ["quadrilateral", "parallelogram", "rectangle", "rhombus", "square"], rectangle: ["quadrilateral", "parallelogram", "rectangle"], rhombus: ["quadrilateral", "parallelogram", "rhombus"], parallelogram: ["quadrilateral", "parallelogram"], trapezoid: ["quadrilateral", "trapezoid"], quadrilateral: ["quadrilateral"] };
export let QUADS: Record<Cat, P[]> | undefined;
export const quads = () => {
  if (QUADS) return QUADS;
  QUADS = { square: [], rectangle: [], rhombus: [], parallelogram: [], trapezoid: [], quadrilateral: [] };
  for (const u of VS) for (const v of VS) {
    if (crs(u, v) < 4 || !clear(u, v)) continue;
    const p: P = [[0, 0], u, add(u, v), v];
    if (fits(p) && (l2(u) === l2(v) || far(l2(u), l2(v)))) QUADS[catOf(p)].push(p);
    // the side across from u longer or shorter, still parallel to it
    for (const k of [0.5, 1.5, 2, 1 / 3, 2 / 3]) {
      const w: Pt = [u[0] * k, u[1] * k], t: P = [[0, 0], u, add(v, w), v];
      if (!w.every(Number.isInteger) || !fits(t) || !convex(t) || nPar(t) !== 1 || l2(side(t, 1)) < 4 || t.some((_, i) => !clear(side(t, i), side(t, i + 1)))) continue;
      const a = side(t, 1), b = side(t, 3);
      if (crs(a, b) ** 2 / (l2(a) * l2(b)) > 0.08) QUADS.trapezoid.push(t);
    }
  }
  return QUADS;
};
/** a quadrilateral with no parallel sides, clearly */
export const plain = (rnd: Rnd): P => re(() => {
  const p = Array.from({ length: 4 }, (): Pt => [int(rnd, 1, GX), int(rnd, 1, GY)]);
  if (!fits(p) || !convex(p) || p.some((_, i) => l2(side(p, i)) < 4 || !clear(side(p, i), side(p, i + 1)))) return undefined;
  return [0, 1].every((i) => crs(side(p, i), side(p, i + 2)) ** 2 / (l2(side(p, i)) * l2(side(p, i + 2))) > 0.08) ? p : undefined;
});
export const quad = (rnd: Rnd, c: Cat): P => { if (c === "quadrilateral") return plain(rnd); const p = put(rnd, pick(rnd, quads()[c])), k = int(rnd, 0, 3); return [...p.slice(k), ...p.slice(0, k)]; };
export const L4 = ["A", "B", "C", "D"];
export const fig = (p: P): Partial<Question> => pl(p.map(([x, y], i): [number, number, string] => [x, y, L4[i]]), { loop: p });
export const on = (p: Pt) => p[0] >= 0 && p[1] >= 0 && p[0] <= GX && p[1] <= GY;
export const PARW = ["no parallel sides", "exactly 1 pair of parallel sides", "2 pairs of parallel sides"];
export const hasW = (p: P) => { const r = nRt(p), k = nPar(p); return k < 2 ? `It has ${PARW[k]}.` : `It has 2 pairs of parallel sides, ${r ? "4 right angles" : "no right angles"}, and ${allEq(p) ? "4 equal sides" : "sides that are not all equal"}.`; };
export const DEFW: Record<Cat, string> = {
  square: "A square needs 4 right angles and 4 equal sides.", rectangle: "A rectangle needs 4 right angles.", rhombus: "A rhombus needs 4 equal sides.",
  parallelogram: "A parallelogram needs 2 pairs of parallel sides.", trapezoid: "A trapezoid has exactly 1 pair of parallel sides.", quadrilateral: "Every shape with 4 sides is a quadrilateral.",
};
/** the best name of a quadrilateral */
export function bestQ(rnd: Rnd, level: Level, q: string, c: Cat, why: string, ex: Partial<Question> = {}) {
  const o = shuffled(rnd, ([...CATS, "quadrilateral"] as Cat[]).filter((x) => x !== c));
  return tq(level, q, c, o.map((x): TCand => [x, FITS[c].includes(x) ? "That name fits, but another one says more." : DEFW[x]]), why, ex);
}
/** Which point? The right one, and near points that do not work (`ok` is false), each with what is wrong with it (`bad`). */
export function ptQ(rnd: Rnd, level: Level, q: string, a: Pt, slips: Pt[], ok: (p: Pt) => boolean, bad: (p: Pt) => string, why: string, ex: Partial<Question>, given: P) {
  const near: P = [], wide: P = [];
  for (let x = -5; x <= 5; x++) for (let y = -4; y <= 4; y++) (Math.abs(x) < 3 && Math.abs(y) < 3 ? near : wide).push([a[0] + x, a[1] + y]);
  const use = [...shuffled(rnd, slips), ...shuffled(rnd, near), ...shuffled(rnd, wide)].filter((p) => on(p) && !same(p, a) && !given.some((g) => same(g, p)) && !ok(p));
  return tq(level, q, op(a), use.map((p): TCand => [op(p), bad(p)]), why, ex);
}
export const hcf = (a: number, b: number): number => (b ? hcf(b, a % b) : Math.abs(a));
export const prim = ([x, y]: Pt): Pt => { const h = hcf(x, y); return [x / h, y / h]; };
export const times = ([x, y]: Pt, k: number): Pt => [x * k, y * k];
/** two points of the grid, a slanted or straight side */
export const seg = (rnd: Rnd, lo = 2): [Pt, Pt] => re(() => { const a: Pt = [int(rnd, 1, GX), int(rnd, 1, GY)], u: Pt = [int(rnd, -5, 5), int(rnd, -4, 4)], b = add(a, u); return on(b) && b[0] > 0 && b[1] > 0 && l2(u) >= lo * lo && u[0] !== 0 && u[1] !== 0 && l2(u) <= 26 ? [a, b] : undefined; });
export const AT = ["A", "B", "C"];
export const pts = (p: P): [number, number, string][] => p.map(([x, y], i) => [x, y, AT[i]]);
export const kindA = (l: number[]): AK => { const m = Math.max(...l); return m > 90 ? "obtuse" : m === 90 ? "right" : "acute"; };
export const saysA = (l: number[]) => { const m = Math.max(...l), k = kindA(l); return `The largest angle is ${m}°, so the triangle is ${k}.`; };
export const fr = (v: number) => { const w = Math.floor(v / 4), r = v % 4, f = ["", "1/4", "1/2", "3/4"][r]; return r ? `${w ? `${w} ` : ""}${f}` : String(w); };
/** a length kept in tenths (Metric) or in quarters (sys.us) */
export const len = (v: number) => (sys.us ? fr(v) : D3(v * 100));
/** the same length written another way: 2.5 → 2.50, 1/2 → 2/4 */
export const alias = (v: number) => (sys.us ? fr(v).replace("1/2", "2/4").replace("1/4", "2/8").replace("3/4", "6/8") : v % 10 ? `${D3(v * 100)}0` : `${D3(v * 100)}.0`);
export const un = () => (sys.us ? "inches" : "centimeters");
export const canT = (l: number[]) => 2 * Math.max(...l) < l.reduce((a, b) => a + b, 0) - 3;
export const three = (rnd: Rnd, k: SK, lo: number, hi: number): number[] => re(() => { const a = int(rnd, lo, hi), b = int(rnd, lo, hi), c = k === "isosceles" ? a : int(rnd, lo, hi); return canT([a, b, c]) && new Set([a, b, c]).size === (k === "isosceles" ? 2 : 3) ? [a, b, c] : undefined; });
export const dots = (rnd: Rnd, c: Cat): P => turn14(pick(rnd, c === "quadrilateral" ? KITE15 : (PG15 as Record<Cat, P[]>)[c]), int(rnd, 0, 7)) as P;
export const card = (rnd: Rnd, ps: P[]): CountPic => { const cs = shuffled(rnd, [0, 1, 2, 3, 4, 5]); return { kind: "geoMany", items: ps.map((p, i): GeoShape => ({ pts: p, c: cs[i], ticks: true, rt: true })), letters: true, grid: true }; };
export const LT = "ABCDEF";
export const letters = (ps: P[], f: (p: P) => boolean) => ps.map((p, i) => (f(p) ? LT[i] : "")).filter(Boolean);
export const onlyL = (l: string[]) => (l.length === 1 ? `only ${l[0]}` : and(l));
export const deg = (l: number[]) => l.map((v) => `${v}°`).join(", ");
export const pluralQ = (c: string) => (c === "rhombus" ? "rhombuses" : `${c}s`);
export const sd = (i: number) => `${L4[i % 4]}${L4[(i + 1) % 4]}`;
export const goes = (p: P, i: number) => `${sd(i)} goes ${mv(side(p, i))}`;
