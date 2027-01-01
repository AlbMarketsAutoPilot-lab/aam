// Grade 5 Topic 14: points, maps, tables, rules and line graphs on the coordinate plane, used by t14.ts to t17.ts and extra14.ts.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { cm, type Gen, re, type TCand, tq, who, X } from "./shared";
import { sys } from "./build";

export type Pt = [number, number];
export type Plane = Extract<CountPic, { kind: "plane" }>;
/** one of two or three question types in the same place of the quiz */
export const alt = (...f: Gen[]): Gen => (rnd, level) => pick(rnd, f)(rnd, level);
export const NB = "\u00a0", GX = 10, GY = 6, AB = ["A", "B", "C", "D"];
export const op = ([x, y]: Pt) => `(${cm(x)},${NB}${cm(y)})`;
export const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];
export const apart = (a: Pt, b: Pt) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) >= 2;
export const inG = ([x, y]: Pt) => x >= 0 && y >= 0 && x <= GX && y <= GY;
export const pl = (pts: [number, number, string?][], more: Partial<Plane> = {}): Partial<Question> => ({ pic: { kind: "plane", x: GX, y: GY, pts, ...more } });
export const lets = (pts: Pt[]) => pts.map(([x, y], i): [number, number, string] => [x, y, AB[i]]);
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const u = (n: number) => `${n} ${n === 1 ? "unit" : "units"}`;
export const goTo = ([x, y]: Pt) => `Go ${x} right and ${y} up from (0,${NB}0).`;
/** a point of the grid whose two numbers are at least 2 apart (so that switching them is a clear mistake) */
export const uneven = (rnd: Rnd, hi = GX): Pt => re(() => { const p: Pt = [int(rnd, 1, hi), int(rnd, 1, GY)]; return Math.abs(p[0] - p[1]) >= 2 ? p : undefined; });
/** n more points, none too near to another one */
export const more = (rnd: Rnd, have: Pt[], n: number, ok: (p: Pt) => boolean = () => true): Pt[] => {
  for (;;) {
    const l = [...have];
    for (let t = 0; l.length < have.length + n && t < 200; t++) { const p: Pt = [int(rnd, 1, GX), int(rnd, 1, GY)]; if (l.every((q) => apart(p, q)) && ok(p)) l.push(p); }
    if (l.length === have.length + n) return l;
  }
};
/** an ordered-pair answer: the slips that are other points, then points one unit off */
export const pq = (level: Level, q: string, a: Pt, cands: [Pt, string][], why: string, ex: Partial<Question> = {}, st: Pt = [1, 1]) => {
  const near: [Pt, string][] = [[[a[0] + st[0], a[1]], "That is one space too far right."], [[a[0], a[1] + st[1]], "That is one space too far up."], [[a[0] - st[0], a[1]], "That is one space too far left."]];
  return tq(level, q, op(a), [...cands, ...near].filter(([p]) => p[0] >= 0 && p[1] >= 0 && !same(p, a)).map(([p, t]): TCand => [op(p), t]), why, ex);
};
export const SW = "The two numbers are switched: the first number goes right, the second goes up.";
export const MAPS: [string, string[]][] = [
  ["a town", ["park", "zoo", "library", "pool", "bank", "museum", "market"]],
  ["a campsite", ["tent", "lake", "cave", "bridge", "tower", "well", "forest"]],
  ["a farm", ["barn", "pond", "gate", "mill", "garden", "stable", "well"]],
];
export type Mp = { t: string; n: string[]; p: Pt[]; ex: Partial<Question> };
/** a map with places in different rows; the first points can be given */
export const map = (rnd: Rnd, first: Pt[], n: number, ok: (p: Pt[]) => boolean = () => true): Mp => re(() => {
  const p = more(rnd, first, n - first.length);
  if (new Set(p.map((q) => q[1])).size < n || !ok(p)) return undefined;
  const [t, l] = pick(rnd, MAPS), nm = shuffled(rnd, l).slice(0, n);
  return { t, n: nm, p, ex: pl(p.map(([x, y], i): [number, number, string] => [x, y, cap(nm[i])])) };
});
export const dir = (d: Pt, j = ", ") => `${Math.abs(d[0])} ${d[0] > 0 ? "right" : "left"}${j}${Math.abs(d[1])} ${d[1] > 0 ? "up" : "down"}`;
export const way = (a: Pt, b: Pt) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
export const t = (m: string, us: string) => (sys.us ? us : m);
/** `m`: the greatest scale that gives sensible amounts */
export type Dx = { xh: string; yh: string; m: number; s: (n: string) => string; up?: true };
export const DX = (): Dx[] => [
  { xh: "Day", yh: "Pages", m: 10, s: (n) => `the pages ${n} reads each day` },
  { xh: "Game", yh: "Points", m: 10, s: (n) => `the points ${n} scores in each game` },
  { xh: "Day", yh: "Visitors", m: 50, s: () => "the visitors of a small museum each day" },
  { xh: "Day", yh: t("Kilometers", "Miles"), m: 10, s: (n) => `the ${t("kilometers", "miles")} ${n} rides each day` },
  { xh: "Week", yh: t("Centimeters", "Inches"), m: 10, s: () => "the height of a plant after each week", up: true },
  { xh: "Hour", yh: t("Liters", "Gallons"), m: 50, s: () => "the water in a tank after each hour", up: true },
];
export type Dt = { c: Dx; w: string; s: number; r: Pt[]; head: string; tab: Plane["tab"]; ax: Partial<Plane> };
/** 5 rows; the second numbers are multiples of the scale `s` (and row `half`, if given, lies halfway between two marks) */
export const data = (rnd: Rnd, S = [2, 5, 10, 20], half = -1): Dt => {
  const c = pick(rnd, DX().filter((c) => c.m >= Math.min(...S))), s = pick(rnd, S.filter((s) => s <= c.m)), xs = shuffled(rnd, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5).sort((a, b) => a - b);
  let js = shuffled(rnd, [1, 2, 3, 4, 5, 6]).slice(0, 5);
  if (c.up) js.sort((a, b) => a - b);
  if (half >= 0) js = js.map((j, i) => (i === half ? j - 0.5 : j));
  const r = xs.map((x, i): Pt => [x, js[i] * s]);
  if (r.some(([x, y]) => x === y)) return data(rnd, S, half);
  const head = `The table shows ${c.s(who(rnd))}.`;
  return { c, w: c.xh.toLowerCase(), s, r, head, tab: { head: [c.xh, c.yh], rows: r }, ax: { x: 8, y: GY, sy: s, xl: c.xh, yl: c.yh } };
};
export const tabOnly = (d: Dt, ask?: Pt): Partial<Question> => ({ pic: { kind: "plane", x: 0, y: 0, bare: true, tab: { ...d.tab!, ...(ask ? { ask } : {}) } } });
export const grid = (d: Dt, pts: [number, number, string?][], ask?: Pt): Partial<Question> => ({ pic: { kind: "plane", ...(d.ax as { x: number; y: number }), pts, tab: { ...d.tab!, ...(ask ? { ask } : {}) } } });
export const other = (rnd: Rnd, d: Dt, i: number) => d.r[pick(rnd, [0, 1, 2, 3, 4].filter((k) => k !== i))];
export type Ru = { k: number; c: number };
export const f = (r: Ru, x: number) => r.k * x + r.c;
export const rt = (r: Ru) => `y = ${r.k === 1 ? "x" : `${r.k} ${X} x`}${r.c ? ` + ${r.c}` : ""}`.replace(/ /g, NB); // on one line
export const calc = (r: Ru, x: number) => `${r.k === 1 ? x : `${r.k} ${X} ${x}`}${r.c ? ` + ${r.c}` : ""} = ${f(r, x)}`;
export const small = (rnd: Rnd): Ru => (rnd() < 0.55 ? { k: int(rnd, 2, 9), c: 0 } : { k: 1, c: int(rnd, 2, 3) });
export const XY: [string, string] = ["x", "y"];
/** a rule's table and its graph: multiples go up in spaces of the factor */
export const rg = (r: Ru, rows: Pt[], pts: [number, number, string?][], ask?: Pt): Partial<Question> => ({ pic: { kind: "plane", x: 8, y: GY, ...(r.k > 1 ? { sy: r.k } : {}), pts, tab: { head: XY, rows, ...(ask ? { ask } : {}) } } });
export const xsFor = (rnd: Rnd, r: Ru, n = 4) => shuffled(rnd, r.k > 1 ? [1, 2, 3, 4, 5, 6] : Array.from({ length: GY - r.c }, (_, i) => i + 1)).slice(0, n).sort((a, b) => a - b);
export type Cx = { xh: string; yh: string; x1: string; y: string; lo: number; hi: number; s: string; how: (n: string, k: string) => string; back: (n: string, v: string) => string; each: string };
export const CX = (): Cx[] => [
  { xh: "Hours", yh: "Dollars", x1: "hour", y: "dollars", lo: 5, hi: 25, s: "the money N earns", each: "each hour", how: (n, k) => `How many dollars does ${n} earn ${k}?`, back: (n, v) => `How many hours does ${n} work to earn ${v}?` },
  { xh: "Packs", yh: "Cards", x1: "pack", y: "cards", lo: 3, hi: 25, s: "the cards in equal packs", each: "in each pack", how: (_, k) => `How many cards are there ${k}?`, back: (_, v) => `How many packs hold ${v}?` },
  { xh: "Days", yh: "Pages", x1: "day", y: "pages", lo: 5, hi: 25, s: "the pages N reads", each: "each day", how: (n, k) => `How many pages does ${n} read ${k}?`, back: (n, v) => `How many days does ${n} need for ${v}?` },
  { xh: "Minutes", yh: t("Liters", "Gallons"), x1: "minute", y: t("liters", "gallons"), lo: 3, hi: 25, s: "the water that flows into a pool", each: "each minute", how: (_, k) => `How many ${t("liters", "gallons")} flow into the pool ${k}?`, back: (_, v) => `How many minutes does it take for ${v}?` },
  { xh: "Days", yh: t("Kilometers", "Miles"), x1: "day", y: t("kilometers", "miles"), lo: 8, hi: 20, s: "how far N rides a bike", each: "each day", how: (n, k) => `How many ${t("kilometers", "miles")} does ${n} ride ${k}?`, back: (n, v) => `How many days does ${n} need for ${v}?` },
  { xh: "Crates", yh: t("Kilograms", "Pounds"), x1: "crate", y: t("kilograms", "pounds"), lo: 4, hi: 25, s: "the weight of equal crates of apples", each: "in each crate", how: (_, k) => `How many ${t("kilograms", "pounds")} of apples are there ${k}?`, back: (_, v) => `How many crates hold ${v}?` },
];
/** [amount for each, scale] */
export const RS: Pt[] = [[3, 3], [4, 4], [6, 3], [8, 4], [5, 5], [10, 10], [15, 10], [20, 10], [25, 25], [6, 6], [10, 5], [20, 20], [9, 9], [12, 6], [8, 8], [12, 12], [18, 9], [16, 8], [5, 10], [15, 15]];
export type Ln = { c: Cx; n: string; r: number; s: number; K: number; head: string; ex: Partial<Question> };
export const xs1 = (c: Cx, k: number) => `${k} ${c.x1}${k === 1 ? "" : "s"}`;
export const line = (rnd: Rnd): Ln => {
  const c = pick(rnd, CX()), n = who(rnd), [r, s] = pick(rnd, RS.filter(([r]) => r >= c.lo && r <= c.hi)), K = Math.min(7, Math.floor((GY * s) / r));
  return { c, n, r, s, K, head: `The graph shows ${c.s.replace("N", n)}.`, ex: { pic: { kind: "plane", x: 8, y: GY, ...(s > 1 ? { sy: s } : {}), xl: c.xh, yl: c.yh, lns: [{ p: Array.from({ length: K + 1 }, (_, k): Pt => [k, k * r]) }] } } };
};
