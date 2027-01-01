// Grade 5 Topic 17: what its makers and the extra questions share: integers with a true minus sign, number lines and quadrants,
// powers, equations, ratios, rates, percents and parallelograms.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import { sys } from "./build";
import { cm, D, D3, re, sup, type TCand, tq, X } from "./shared";
import { F, gcd, type R, type RC, S } from "./frac08";
import { cap, NB } from "./plane14";

export const L4 = ["A", "B", "C", "D"];
/** an integer, or a decimal, with a true minus sign: -7 → "−7" */
export const Z = (n: number) => (n < 0 ? `−${-n}` : cm(n));
export const un = (n: number) => `${n} ${n === 1 ? "unit" : "units"}`;
/** a fraction as it stands, not made a mixed number: [8, 3] → "8/3" */
export const raw = ([t, n]: R) => (n === 1 ? `${t}` : `${t}/${n}`);
export type ZC = [number, string];
/** an integer answer: its own slips, then the integers beside it */
export const zq = (level: Level, q: string, n: number, cands: ZC[], why: string, ex: Partial<Question> = {}) => {
  const near: ZC[] = [[n + 1, `That is 1 more than ${Z(n)}.`], [n - 1, `That is 1 less than ${Z(n)}.`], [n + 2, `That is 2 more than ${Z(n)}.`]];
  return tq(level, q, Z(n), [...cands.filter(([x]) => Number.isInteger(x)), ...near].map(([x, t]): TCand => [Z(x), t]), why, ex);
};
/** a small whole-number answer (an exponent, a base): slips above 0 only */
export const iq = (level: Level, q: string, n: number, cands: ZC[], why: string) => {
  const near: ZC[] = [[n + 1, "That is 1 more than the right number."], [n - 1, "That is 1 less than the right number."], [n + 2, "That is 2 more than the right number."], [n + 3, "That is 3 more than the right number."]];
  return tq(level, q, cm(n), [...cands, ...near].filter(([x]) => Number.isInteger(x) && x > 0).map(([x, t]): TCand => [cm(x), t]), why);
};
export const sgn = (rnd: Rnd, neg = 0.5) => (rnd() < neg ? -1 : 1);
export const cop = (rnd: Rnd, lo: number, hi: number): R => re(() => { const n = int(rnd, lo, hi), k = int(rnd, 2, n - 1); return gcd(k, n) === 1 && n - k > 1 && 2 * k !== n ? [k, n] as R : undefined; });
export type IP = [number, string];
export const across = (pts: IP[]): Partial<Question> => ({ pic: { kind: "iline", lo: -10, hi: 10, st: 1, lab: 2, pts } });
export const upr = (pts: IP[], st = 1): Partial<Question> => ({ pic: { kind: "iline", lo: -5 * st, hi: 5 * st, st, lab: 2, up: true, pts } });
export const negs = (rnd: Rnd, k: number, hi: number) => re(() => { const l = Array.from({ length: k }, () => -int(rnd, 1, hi)); return new Set(l).size === k ? l : undefined; });
export const lst = (l: number[]) => l.map(Z).join(", ");
export type Pt = [number, number];
export const o4 = ([x, y]: Pt) => `(${Z(x)},${NB}${Z(y)})`;
export const q4 = (pts: Pt[]): Partial<Question> => ({ pic: { kind: "quad4", x: 5, y: 3, pts: pts.map(([x, y], i): [number, number, string] => [x, y, L4[i]]) } });
export const eq2 = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];
export const xy = (rnd: Rnd, neg = true): Pt => re(() => { const p: Pt = [int(rnd, 1, 5) * sgn(rnd, 0.6), int(rnd, 1, 3) * sgn(rnd, 0.6)]; return Math.abs(p[0]) !== Math.abs(p[1]) && (!neg || p[0] < 0 || p[1] < 0) ? p : undefined; });
export const pq4 = (level: Level, q: string, a: Pt, cands: [Pt, string][], why: string, ex: Partial<Question> = {}) => tq(level, q, o4(a), [...cands, [[a[0] + 1, a[1]], "That is one space too far right."] as [Pt, string], [[a[0], a[1] + 1], "That is one space too far up."] as [Pt, string]].filter(([p]) => !eq2(p, a)).map(([p, t]): TCand => [o4(p), t]), why, ex);
export const pw = (b: number | string, k: number) => `${b}${sup(k)}`, rep = (b: number | string, k: number) => Array.from({ length: k }, () => b).join(` ${X} `);
export const bk = (rnd: Rnd, bh = 12, kl = 3, kh = 6): [number, number] => re(() => { const b = int(rnd, 2, bh), k = int(rnd, kl, kh); return b !== k && b ** k !== k ** b ? [b, k] : undefined; });
export type Eq = { t: string; f: (x: number) => number; h: (x: number) => string };
export const eAdd = (a: number): Eq => ({ t: `x + ${a}`, f: (x) => x + a, h: (x) => `${x} + ${a}` });
export const eSub = (a: number): Eq => ({ t: `x − ${a}`, f: (x) => x - a, h: (x) => `${x} − ${a}` });
export const eMul = (a: number): Eq => ({ t: `${a}x`, f: (x) => a * x, h: (x) => `${a} ${X} ${x}` });
export const eLin = (a: number, b: number): Eq => ({ t: `${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`, f: (x) => a * x + b, h: (x) => `${a} ${X} ${x} ${b < 0 ? "−" : "+"} ${Math.abs(b)}` });
export const oneStep = (rnd: Rnd, x: number) => pick(rnd, [() => eAdd(int(rnd, 6, 60)), () => eSub(int(rnd, 1, x - 1)), () => eMul(int(rnd, 3, 12))])();
export const pc = (n: number) => `${n}%`, dc = (p: number) => D3(p * 10), sf = (p: number) => S([p, 100]);
export const FD = [4, 5, 10, 20, 25, 50];
/** a ratio written "3 to 5" or "3:5" */
export const rs = ([a, b]: R, dots: boolean) => (dots ? `${a}:${b}` : `${a} to ${b}`);
export const eqv = (p: R, q: R) => p[0] * q[1] === p[1] * q[0];
/** a ratio as the answer: no slip has the same value as the answer or as another slip */
export const rq = (level: Level, q: string, r: R, cands: RC[], why: string, dots: boolean, ex: Partial<Question> = {}) => {
  const out: RC[] = [];
  for (const c of [...cands, [[r[0] + 1, r[1]], "The first number is 1 too great."], [[r[0], r[1] + 1], "The second number is 1 too great."], [[r[0] + 2, r[1]], "The first number is 2 too great."]] as RC[]) if (c[0][0] > 0 && c[0][1] > 0 && !eqv(c[0], r) && !out.some((o) => eqv(o[0], c[0]))) out.push(c);
  return tq(level, q, rs(r, dots), out.map(([x, t]): TCand => [rs(x, dots), t]), why, ex);
};
/** a whole-number answer: its own slips, then the numbers `u` beside it, all above 0 */
export const nn = (level: Level, q: string, n: number, cands: ZC[], why: string, ex: Partial<Question> = {}, u = 1) =>
  tq(level, q, cm(n), [...cands, [n + u, `That is ${u} too much.`] as ZC, [n - u, `That is ${u} too little.`] as ZC, [n + 2 * u, `That is ${2 * u} too much.`] as ZC, [n + 3 * u, `That is ${3 * u} too much.`] as ZC].filter(([x]) => Number.isInteger(x) && x > 0).map(([x, t]): TCand => [cm(x), t]), why, ex);
/** two whole numbers without a common factor, from lo to hi */
export const co2 = (rnd: Rnd, lo: number, hi: number): R => re(() => { const a = int(rnd, lo, hi), b = int(rnd, lo, hi); return a !== b && gcd(a, b) === 1 ? [a, b] : undefined; });
export const half = (rnd: Rnd) => rnd() < 0.5;
export const TAPES: [string, string, string][] = [["red", "blue", "beads"], ["mint", "fruit", "candies"], ["oak", "pine", "trees"], ["long", "short", "pencils"], ["green", "black", "tiles"]];
export const tape = (rnd: Rnd, hi = 7) => { const [a, b] = co2(rnd, 2, hi), [x, y, w] = pick(rnd, TAPES), e = int(rnd, 4, 15); return { a, b, x, y, w, e, both: `${x} and ${y} ${w}` }; };
export const td = (x: string, a: number, y: string, b: number, more: { vals?: (number | "?" | null)[]; all?: number } = {}): Partial<Question> => ({ pic: { kind: "tdia", rows: [[cap(x), a], [cap(y), b]], ...more } });
export const box1 = (v: number, n: number) => `One box is ${v} ${D} ${n} = ${v / n}`;
// ======================= 17.7.1: unit rates, with units =======================
export const km = () => (sys.us ? "miles" : "kilometers"), km1 = () => (sys.us ? "mile" : "kilometer"), li = () => (sys.us ? "gallons" : "liters"), kg = () => (sys.us ? "pounds" : "kilograms"), kg1 = () => (sys.us ? "pound" : "kilogram");
export const usd = (c: number) => `$${c % 100 ? `${cm(Math.floor(c / 100))}.${String(c % 100).padStart(2, "0")}` : cm(c / 100)}`;
/** a money answer from cents: slips above 0 */
export const cq = (level: Level, q: string, c: number, cands: ZC[], why: string) => tq(level, q, usd(c), [...cands, [c + 10, "That is 10 cents too much."] as ZC, [c - 10, "That is 10 cents too little."] as ZC, [c + 100, "That is 1 dollar too much."] as ZC, [c + 20, "That is 20 cents too much."] as ZC].filter(([x]) => Number.isInteger(x) && x > 0).map(([x, t]): TCand => [usd(x), t]), why);
export const HEADS: [string, string][] = [["Red", "Blue"], ["Eggs", "Cakes"], ["Cats", "Dogs"], ["Cars", "Vans"], ["Milk", "Juice"], ["Girls", "Boys"]];
/** base ratio, headings and the columns' multipliers, in order */
export const rTab = (rnd: Rnd, n: number, lo = 2, hi = 9, from = 1) => { const [a, b] = co2(rnd, lo, hi), m = shuffled(rnd, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, from === 1 ? n - 1 : n).sort((x, y) => x - y); return { a, b, hd: pick(rnd, HEADS), ms: from === 1 ? [1, ...m] : m }; };
export const tb = (hd: string[], ...rows: (number | "?")[][]): Partial<Question> => ({ pic: { kind: "rtab", heads: hd, rows } });
export const pair2 = (x: number, y: number) => `${x} and ${y}`;
export const g100 = (...ks: number[]): Partial<Question> => ({ pic: { kind: "dgrid", n: 100, ks } });
export const pOpts = (p: number, c: ZC[]): TCand[] => [...c, [p + 10, "That is 10% too much."] as ZC, [p + 5, "That is 5% too much."] as ZC, [Math.max(1, p - 4), "That is a little too small."] as ZC].filter(([v]) => v !== p && v > 0 && v <= 100 && Number.isInteger(v)).map(([v, t]): TCand => [pc(v), t]);
/** slips of a percent up to 100 */
export const pq = (level: Level, q: string, p: number, cands: ZC[], why: string, ex: Partial<Question> = {}) => tq(level, q, pc(p), pOpts(p, cands), why, ex);
/** k of n equal parts as a percent; thirds as mixed numbers */
export const pl = (k: number, n: number) => (n === 3 ? (k === 3 ? "100%" : `${k * 33} ${k}/3%`) : `${(100 * k) / n}%`);
export const strip = (n: number, k: number, more: { part?: number | "?"; whole?: number | "?" } = {}, pct?: "?"): Partial<Question> => ({ pic: { kind: "pstrip", n, k, pct: pct ?? pl(k, n), ...more } });
/** parts of the strip: k not at the end of a strip of 10, or the labels touch */
export const nk = (rnd: Rnd, ns: number[], lo = 1): [number, number] => re(() => { const n = pick(rnd, ns), k = int(rnd, lo, n - 1); return n === 10 && (k === 1 || k === 9 || k % 2 === 0) || (n > 2 && 2 * k === n) ? undefined : [n, k]; });
export const kn = (rnd: Rnd, ns = FD): [number, number, number] => re(() => { const [k, n] = F(rnd, ns, 1), p = (100 * k) / n; return p >= 5 && p <= 95 && p !== 50 ? [k, n, p] : undefined; });
export const each = (n: number) => `100 ${D} ${n} = ${100 / n}`;
/** base, height and slanted side, the side a little longer than the height */
export const bhs = (rnd: Rnd, lo = 6, hi = 20): [number, number, number] => re(() => { const h = int(rnd, 4, hi - 4), s = h + int(rnd, 1, 3), b = int(rnd, lo, hi); return b !== h && b !== s && Math.abs(b - s) < 14 ? [b, h, s] : undefined; });
export const pr = (b: number, h: number, sd?: number, u = "", more: { ask?: "b" | "h" } = {}): Partial<Question> => ({ pic: { kind: "para", b, h, ...(sd ? { sd } : {}), ...(u ? { u } : {}), ...more } });
export const unit = (rnd: Rnd): [string, string] => pick(rnd, sys.us ? [["in.", "inches"], ["ft", "feet"]] : [["cm", "centimeters"], ["m", "meters"]]);
