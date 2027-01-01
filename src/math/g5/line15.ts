// Grade 5 Topic 15: number patterns with two steps, rules with x and y, tables in stories and lines on a graph, used by t15.ts
// and extra15.ts.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Question } from "../course";
import { sys } from "./build";
import { type Cand, cm, form, re, X } from "./shared";
import { f, GX, GY, NB, type Plane, type Pt, t } from "./plane14";

export const ORD = ["first", "second", "third", "fourth", "fifth", "sixth"];
export const nb = (s: string) => s.replace(/ /g, NB);
export const list = (l: (number | string)[]) => l.map((v) => (typeof v === "number" ? cm(v) : v)).join(`,${NB}`);
/** a table alone, or beside a graph */
export const bare = (head: [string, string], rows: Pt[], ask?: Pt): Partial<Question> => ({ pic: { kind: "plane", x: 0, y: 0, bare: true, tab: { head, rows, ...(ask ? { ask } : {}) } } });
export const xy: [string, string] = ["x", "y"];
/** n different numbers from lo to hi, in order */
export const some = (rnd: Rnd, lo: number, hi: number, n: number) => shuffled(rnd, Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, n).sort((a, b) => a - b);
export type St = { m: number; c: number; s: 1 | -1; mf: boolean };
export const ap = (r: St, v: number) => (r.mf ? r.m * v + r.s * r.c : r.m * (v + r.s * r.c));
export const sgn = (r: St) => (r.s > 0 ? "+" : "−");
export const say = (r: St) => { const a = `${r.s > 0 ? "add" : "subtract"} ${r.c}`; return r.mf ? `multiply by ${r.m}, then ${a}` : `${a}, then multiply by ${r.m}`; };
export const how2 = (r: St, v: number) => { const k = r.mf ? r.m * v : v + r.s * r.c; return r.mf ? `${cm(v)} ${X} ${r.m} = ${cm(k)}, and ${cm(k)} ${sgn(r)} ${r.c} = ${cm(ap(r, v))}` : `${cm(v)} ${sgn(r)} ${r.c} = ${cm(k)}, and ${cm(k)} ${X} ${r.m} = ${cm(ap(r, v))}`; };
export const run = (r: St, a: number, n: number) => { const l = [a]; while (l.length < n) l.push(ap(r, l[l.length - 1])); return l; };
export const grows = (l: number[]) => l.every((v, i) => v > 0 && (i === 0 || v > l[i - 1] + 1));
export const twoStep = (rnd: Rnd, n: number, mm = 5): [St, number[]] => re(() => {
  const r: St = { m: int(rnd, 2, mm), c: int(rnd, 1, 9), s: pick(rnd, [1, -1] as const), mf: rnd() < 0.6 }, l = run(r, int(rnd, 2, 12), n);
  return grows(l) && l[n - 1] < 5000 ? [r, l] as [St, number[]] : undefined;
});
/** the slips of one step from v */
export const stepSlips = (r: St, v: number): Cand[] => [[r.m * v, `That leaves out "${r.s > 0 ? "add" : "subtract"} ${r.c}."`], [ap({ ...r, mf: !r.mf }, v), "That does the two steps in the wrong order."], [ap({ ...r, s: r.s > 0 ? -1 : 1 }, v), `That ${r.s > 0 ? "subtracts" : "adds"} ${r.c}; the rule says ${r.s > 0 ? "add" : "subtract"}.`], [v + r.s * r.c, `That leaves out "multiply by ${r.m}."`]];
export type R = { t: string; f: (x: number) => number; xs: number[]; how: (x: number) => string; back: (x: number) => string; bs: (x: number) => Cand[]; sl: (x: number) => Cand[] };
export const one = (rnd: Rnd): R => {
  const k = int(rnd, 0, 2);
  if (k === 0) { const c = int(rnd, 7, 38), f = (x: number) => x - c; return { t: `x − ${c}`, f, xs: some(rnd, c + 3, c + 60, 4), how: (x) => `${x} − ${c} = ${f(x)}`, back: (x) => `${f(x)} + ${c} = ${x}`, bs: (x) => [[f(x) - c, `That subtracts ${c}; go backward and add.`]], sl: (x) => [[x + c, `That adds ${c}; the rule says subtract.`], [f(x) + 10, "Regroup: that is 10 too much."]] }; }
  if (k === 1) { const c = int(rnd, 3, 12), f = (x: number) => x / c; return { t: `x ÷ ${c}`, f, xs: some(rnd, 4, 20, 4).map((x) => x * c), how: (x) => `${x} ÷ ${c} = ${f(x)}`, back: (x) => `${f(x)} ${X} ${c} = ${x}`, bs: (x) => [[f(x) + c, `That adds ${c}; the opposite of dividing is multiplying.`]], sl: (x) => [[x - c, `That subtracts ${c}; the rule says divide.`], [x * c, `That multiplies by ${c}; the rule says divide.`]] }; }
  const c = int(rnd, 40, 90), f = (x: number) => c - x; return { t: `${c} − x`, f, xs: some(rnd, 3, c - 5, 4), how: (x) => `${c} − ${x} = ${f(x)}`, back: (x) => `${c} − ${f(x)} = ${x}`, bs: (x) => [[c + f(x), `That adds; ${c} is the whole.`]], sl: (x) => [[c + x, "That adds; the rule says subtract."], [f(x) + 10, "Regroup: that is 10 too much."]] };
};
export const twoOp = (rnd: Rnd): R => {
  const k = int(rnd, 0, 2), m = int(rnd, 3, 9), c = int(rnd, 2, 9);
  if (k === 0) { const f = (x: number) => m * (x + c); return { t: `${m} ${X} (x + ${c})`, f, xs: some(rnd, 1, 16, 4), how: (x) => `${x} + ${c} = ${x + c}, and ${m} ${X} ${x + c} = ${f(x)}`, back: (x) => `${f(x)} ÷ ${m} = ${x + c}, and ${x + c} − ${c} = ${x}`, bs: (x) => [[x + c, `Take away ${c} too.`], [f(x) - c, `That takes away ${c}, but does not divide by ${m}.`]], sl: (x) => [[m * x + c, `Do the parentheses first: that multiplies only x by ${m}.`], [m * x, `That leaves out + ${c}.`], [m + x + c, "That adds all three numbers."]] }; }
  if (k === 1) { const f = (x: number) => m * (x - c); return { t: `${m} ${X} (x − ${c})`, f, xs: some(rnd, c + 1, c + 15, 4), how: (x) => `${x} − ${c} = ${x - c}, and ${m} ${X} ${x - c} = ${f(x)}`, back: (x) => `${f(x)} ÷ ${m} = ${x - c}, and ${x - c} + ${c} = ${x}`, bs: (x) => [[x - c, `Add ${c} too.`], [f(x) + c, `That adds ${c}, but does not divide by ${m}.`]], sl: (x) => [[m * x - c, `Do the parentheses first: that multiplies only x by ${m}.`], [m * x, `That leaves out − ${c}.`], [m * (x + c), `That adds ${c}; the rule says subtract.`]] }; }
  const f = (x: number) => x / m + c; return { t: `x ÷ ${m} + ${c}`, f, xs: some(rnd, 2, 15, 4).map((x) => x * m), how: (x) => `${x} ÷ ${m} = ${x / m}, and ${x / m} + ${c} = ${f(x)}`, back: (x) => `${f(x)} − ${c} = ${x / m}, and ${x / m} ${X} ${m} = ${x}`, bs: (x) => [[x / m, `Multiply by ${m} too.`], [f(x) * m, `Take away ${c} before you multiply.`]], sl: (x) => [[x / m, `That leaves out + ${c}.`], [x + c, `That leaves out ÷ ${m}.`], [x / m - c, `That subtracts ${c}; the rule says add.`]] };
};
export const rows = (r: R): Pt[] => r.xs.map((x) => [x, r.f(x)]);
export type L = { t: string; f: (x: number) => number };
export const LIN = (): L[] => [...[5, 6, 7, 8, 9].map((c) => ({ t: `${c} − x`, f: (x: number) => c - x })), ...[1, 2, 3, 4].map((c) => ({ t: `x − ${c}`, f: (x: number) => x - c })), ...[1, 2, 3].map((c) => ({ t: `x + ${c}`, f: (x: number) => x + c })), ...[2, 3].map((c) => ({ t: `x ÷ ${c}`, f: (x: number) => x / c })), ...[2, 3].map((c) => ({ t: `${c} ${X} x`, f: (x: number) => c * x })), { t: `2 ${X} x + 1`, f: (x: number) => 2 * x + 1 }, { t: `2 ${X} x − 1`, f: (x: number) => 2 * x - 1 }];
export const on = (r: L): Pt[] => Array.from({ length: GX + 1 }, (_, x): Pt => [x, r.f(x)]).filter(([, y]) => Number.isInteger(y) && y >= 0 && y <= GY);
export const eq = (r: L) => nb(`y = ${r.t}`);
export const EQ: [string, string, string, string, number, number][] = [["Tables", "Chairs", "A hall has the same number of chairs at each table.", "table", 4, 12], ["Teams", "Players", "Every team has the same number of players.", "team", 5, 15], ["Vans", "Children", "Every van takes the same number of children to camp.", "van", 6, 14], ["Shelves", "Books", "Each shelf holds the same number of books.", "shelf", 12, 32], ["Hours", "Dollars", "A gardener earns the same for each hour.", "hour", 11, 25]];
export const eqTab = (rnd: Rnd, n = 3) => { const s = pick(rnd, EQ), k = int(rnd, s[4], s[5]), xs = re(() => { const l = some(rnd, 2, 11, n); return l.some((v, i) => i && v - l[i - 1] > 1) && !l.includes(k) ? l : undefined; }); return { s, k, xs, r: xs.map((x): Pt => [x, k * x]) }; };
export const low = (t: string) => t.toLowerCase();
export type Fx = { xh: string; yh: string; s: string; s0: boolean; lo: number; hi: number };
export const FX = (): Fx[] => [
  { xh: "Minutes", yh: t("Liters", "Gallons"), s: "the water in a tank", s0: true, lo: 2, hi: 200 }, { xh: "Hours", yh: t("Kilometers", "Miles"), s: "how far a truck drives", s0: false, lo: 40, hi: 90 },
  { xh: "Weeks", yh: t("Centimeters", "Inches"), s: "the height of a plant", s0: true, lo: 1, hi: 6 }, { xh: "Boxes", yh: t("Kilograms", "Pounds"), s: "the weight of equal boxes", s0: false, lo: 2, hi: 40 },
];
export type F = { c: Fx; a: number; d: number; h: number; K: number; y: (x: number) => number; head: string; ax: Omit<Plane, "tab" | "kind"> };
/** a line, its start and step in half spaces */
export const line = (rnd: Rnd): F => {
  const c = pick(rnd, FX());
  const [a, d, K, h] = re(() => { const h = pick(rnd, sys.us ? [1, 2, 3, 5, 10, 15, 20, 25] : [1, 2, 5, 10, 15, 20, 25, 50]), a = c.s0 ? int(rnd, 1, 5) : 0, d = int(rnd, 1, 4), K = Math.min(8, Math.floor((GY * 2 - a) / d)); return K >= 3 && d * h >= c.lo && d * h <= c.hi ? [a, d, K, h] : undefined; });
  const y = (x: number) => (a + d * x) * h;
  return { c, a, d, h, K, y, head: `The graph shows ${c.s}.`, ax: { x: 8, y: GY, sy: 2 * h, xl: c.xh, yl: c.yh, lns: [{ p: Array.from({ length: K + 1 }, (_, i): Pt => [i, y(i)]) }] } };
};
export const ft = (f: F, r: Pt[], ask?: Pt): Partial<Question> => ({ pic: { kind: "plane", ...f.ax, tab: { head: [f.c.xh, f.c.yh], rows: r, ...(ask ? { ask } : {}) } } as Plane });
export const ASK = (rnd: Rnd) => form(rnd, "Which number is missing in the table?", "What is the missing number in the table?");
export const fSlips = (f: F, x: number): Cand[] => [[f.y(x + 1), `That is for ${x + 1} on the axis going across.`], [f.y(x - 1), `That is for ${x - 1} on the axis going across.`], [f.y(x) / f.h / 2, `That counts the spaces; each stands for ${2 * f.h}.`], [f.y(x) + 2 * f.h, "That is one space too high."]];
/** y read on a line (half: 0) or halfway between two (half: 1) */
