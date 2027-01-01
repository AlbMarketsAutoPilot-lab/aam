// Algebra 1: the pictures of the introductions, by plain numbers (no import from a Topic, because its introductions are made first).
import type { CountPic } from "../../render/art-count";
import { cut, dot, piece, type R, type Sol, sP } from "./shared";
export { lat, pg, q4, seg, tab, type XY } from "../g8/pics";

const n = (v: number): R => [v, 1];
/** a graph on the number line from `lo` to `hi`: "> 3", "≤ −2" */
export const ray = (w: "<" | ">" | "≤" | "≥", x: number, lo: number, hi: number): CountPic => sP([cut(w, n(x))], lo, hi) as CountPic;
/** the numbers between a and b; `ao`, `bo`: open circles */
export const btw = (a: number, ao: boolean, b: number, bo: boolean, lo: number, hi: number): CountPic => sP([piece(n(a), ao, n(b), bo)], lo, hi) as CountPic;
/** two arrows outward */
export const out = (a: number, ao: boolean, b: number, bo: boolean, lo: number, hi: number): CountPic => sP([{ b: n(a), bo: ao }, { a: n(b), ao: bo }] as Sol, lo, hi) as CountPic;
export const spots = (a: number, b: number, lo: number, hi: number): CountPic => sP([dot(n(a)), dot(n(b))], lo, hi) as CountPic;
/** rows of algebra tiles: "3x −2" → three tiles with x, two with −1 */
export const tiles = (rows: [number, number][], names = ["Left", "Right"]): CountPic => ({ kind: "xbar", rows: rows.map(([a, b]) => [...Array(Math.abs(a)).fill(a < 0 ? "−x" : "x"), ...Array(Math.abs(b)).fill(b < 0 ? "−1" : "1")]), names }) as CountPic;
/** an arrow diagram: numbers on the left and right, and the arrows by their places */
export const arrows = (l: (number | string)[], r: (number | string)[], to: [number, number][]): CountPic => ({ kind: "arrows", l: l.map((x) => String(x).replace("-", "−")), r: r.map((x) => String(x).replace("-", "−")), to }) as CountPic;
/** a scatter plot; dots and lines in numbers of the axes */
export const scat = (o: { nx: number; ny: number; sx: number; sy: number; x0?: number; y0?: number; xl?: string; yl?: string }, pts: [number, number][], lns: { p: [[number, number], [number, number]]; n?: string }[] = [], lab?: string[]): CountPic => ({ kind: "scat", ...o, pts: pts.map(([x, y]) => [(x - (o.x0 ?? 0)) / o.sx, (y - (o.y0 ?? 0)) / o.sy]), ...(lab ? { lab } : {}), lns: lns.map((l) => ({ ...l, p: l.p.map(([x, y]) => [(x - (o.x0 ?? 0)) / o.sx, (y - (o.y0 ?? 0)) / o.sy]) })) }) as CountPic;
/** pieces of a graph with closed and open ends */
export const pieces = (crv: [number, number][][], closed: [number, number][], opn: [number, number][], x = 5, y = 3): CountPic => ({ kind: "quad4", x, y, pts: closed.map(([a, b]) => [a, b, ""]), crv, opn }) as CountPic;
/** half planes: the boundary line through two points, `s` 1 shaded above (or on the right), `d` dashed */
export const half2 = (hp: { p: [[number, number], [number, number]]; s: 1 | -1; d?: 1 }[], x = 5, y = 3, more: object = {}): CountPic => ({ kind: "quad4", x, y, pts: [], hp, ...more }) as CountPic;
type P2 = [number, number];
type P2S = [string, string];
/** curves in a window whose grid has the steps 1 and `sy`; `pts` are marked; a function may be NaN outside its domain */
export const curves = (fs: ((x: number) => number)[], wx: P2, wy: P2, o: { sy?: number; pts?: P2[]; n?: string[]; sm?: true } = {}): CountPic => {
  const r3 = (v: number) => Math.round(v * 1000) / 1000 + 0, one = (f: (x: number) => number): P2[] => {
    const l: P2[] = [], N = Math.round((wx[1] - wx[0]) * 20), inn = (y: number) => y >= wy[0] && y <= wy[1]; let p: P2 | undefined;
    for (let i = 0; i <= N; i++) { const x = wx[0] + i / 20, c: P2 = [x, f(x)]; if (!Number.isFinite(c[1])) { p = undefined; continue; } if (p && inn(p[1]) !== inn(c[1])) { const [lo, hi] = [p, c], e = (inn(p[1]) ? c[1] : p[1]) > wy[1] ? wy[1] : wy[0], t = (e - lo[1]) / (hi[1] - lo[1]); l.push([r3(lo[0] + t * (hi[0] - lo[0])), e]); } if (inn(c[1]) && i % 2 === 0) l.push([r3(c[0]), r3(c[1])]); p = c; }
    return l;
  };
  return { kind: "win", x: wx, y: wy, ...(o.sy ? { sy: o.sy } : {}), crv: fs.map(one), ...(o.n ? { n: o.n } : {}), ...(o.pts ? { pts: o.pts } : {}), ...(o.sm ? { sm: true } : {}) } as CountPic;
};
/** algebra tiles: rows of loose tiles, each with the numbers of x², x and 1 (negative: red tiles) */
export const tiles2 = (sets: number[][], names?: string[], sm?: true): CountPic => ({ kind: "atiles", sets: sets.map((s) => s.flatMap((n) => [Math.max(n, 0), Math.max(-n, 0)])), ...(names ? { names } : {}), ...(sm ? { sm } : {}) }) as CountPic;
/** a rectangle of tiles: its sides as [x-tiles, 1-tiles] */
export const rect = (top: P2, left: P2, o: { bare?: true; open?: true } = {}): CountPic => ({ kind: "atiles", top, left, ...o }) as CountPic;
/** an area model */
export const model = (tops: string[], sides: string[], parts: string[][]): CountPic => ({ kind: "agrid", tops, sides, parts }) as CountPic;
/** a dot plot: how many dots stand above each number */
export const dplt = (from: number, xs: number[], t?: string): CountPic => ({ kind: "dplot", from, xs, ...(t ? { t } : {}) }) as CountPic;
/** a histogram: groups `w` wide, the y-axis in steps of `by`; `ask` hides a bar */
export const hst = (from: number, w: number, vals: number[], by: number, ask?: number, t?: string): CountPic => ({ kind: "hist", from, w, vals, by, ...(ask === undefined ? {} : { ask }), ...(t ? { t } : {}) }) as CountPic;
export const bxp = (from: number, st: number, ...boxes: number[][]): CountPic => ({ kind: "bplot", from, st, boxes, ...(boxes.length > 1 ? { names: ["A", "B"] } : {}) }) as CountPic;
/** a two-way table with its totals */
export const tway = (c: P2S, r: P2S, [a, b, d, e]: number[], s = ""): CountPic => ({ kind: "tway", cols: [...c, "Total"], rows: [...r, "Total"], v: [[a, b, a + b], [d, e, d + e], [a + d, b + e, a + b + d + e]].map((w) => w.map((x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",") + s)) }) as CountPic;
