// Algebra 2 Topic 7: what its chapters share. Angles are kept in degrees, and sides as whole numbers, so that every value is exact.
//   dT, rT     an angle as a text: "225°", "5π/4"                 fv, ex     the value of a function, and its exact text: "−√3/2"
//   T3         right triangles with whole sides                   su         n√m/q in simplest form
//   V          a question with texts; no two options have the same value (val7 reads them)
//   tri, tw, uc, sec, wv    pictures (src/render/art-trig.ts)     rule       "3 sin(2(x − π/4)) + 1"
import type { CountPic } from "../../render/art-count";
import type { WaveF } from "../../render/art-trig";
import type { Level, Question } from "../course";
import { shuffled, type Rnd } from "../gk";
import { N as N0 } from "./quad02";
import { abs, G, gcd, imp, M, nb, type NC, P as P0, sZ, type TC, type XY } from "./shared";

export const PI = Math.PI, D2 = PI / 180, TH = "θ", NO = "No value";
export type Fn = "sin" | "cos" | "tan" | "csc" | "sec" | "cot";
export type Wf = WaveF;

// ---- texts ----
export const dT = (d: number) => `${sZ(d)}°`;
/** d degrees in radians: "5π/6", "−π", "0" */
export const rT = (d: number): string => { const g = gcd(abs(d), 180), n = abs(d) / g, q = 180 / g; return d === 0 ? "0" : `${d < 0 ? M : ""}${n === 1 ? "" : sZ(n)}π${q === 1 ? "" : `/${q}`}`; };
/** n√m/q in simplest form */
export const su = (n: number, m: number, q = 1): string => {
  let k = 1, r = m; for (let i = 2; i * i <= r; i++) while (r % (i * i) === 0) { r /= i * i; k *= i; }
  const g = gcd(abs(n * k), abs(q)) || 1, a = abs(n * k) / g, b = abs(q) / g, s = n * q < 0 ? M : ""; if (!n || !m) return "0";
  return `${s}${r === 1 ? sZ(a) : `${a === 1 ? "" : sZ(a)}√${r}`}${b === 1 ? "" : `/${sZ(b)}`}`;
};
/** the exact text of a value with at most one root */
export const ex = (v: number): string => {
  if (!Number.isFinite(v)) return NO; if (abs(v) < 1e-9) return "0";
  for (const m of [1, 2, 3, 6, 5, 7]) for (let q = 1; q <= (m === 1 ? 400 : 24); q++) { const n = (v * q) / Math.sqrt(m); if (abs(n - Math.round(n)) < 1e-7 && abs(n) < 2e4) return su(Math.round(n), m, q); }
  return "NaN";
};
/** the value of a function for an angle in degrees; NaN where it has none */
export const fv = (f: Fn, d: number): number => {
  const s0 = Math.sin(d * D2), c0 = Math.cos(d * D2), s = abs(s0) < 1e-9 ? 0 : s0, c = abs(c0) < 1e-9 ? 0 : c0, q = (a: number, b: number) => (b ? a / b : NaN);
  return f === "sin" ? s : f === "cos" ? c : f === "tan" ? q(s, c) : f === "csc" ? q(1, s) : f === "sec" ? q(1, c) : q(c, s);
};
/** "sin 150°", "cos(5π/6)" */
export const fd = (f: Fn, d: number) => nb(d < 0 ? `${f}(${dT(d)})` : `${f} ${dT(d)}`);
export const fr = (f: Fn, d: number) => nb(/^[0π]$/.test(rT(d)) ? `${f} ${rT(d)}` : `${f}(${rT(d)})`);
/** a number that may hold π: "π/4", "−3π", "2.5", "3/2" */
export const pT = (v: number): string => {
  const t = v / PI; if (v) for (let k = 1; k <= 144; k++) { const n = t * k; if (abs(n - Math.round(n)) < 1e-9) { const m = abs(Math.round(n)); return `${v < 0 ? M : ""}${m === 1 ? "" : sZ(m)}π${k === 1 ? "" : `/${k}`}`; } }
  return v ? imp(v) : "0";
};
const cf = (v: number) => { const t = pT(abs(v)), s = v < 0 ? M : ""; return s + (t === "1" ? "" : t.includes("/") ? `(${t})` : t); };
/** what stands inside: "x", "2x", "x − π/4", "2(x + π/4)" */
export const ins = (b: number, h = 0) => { const q = abs(h) < 1e-9 ? "x" : `x ${h > 0 ? M : "+"} ${pT(abs(h))}`; return abs(b - 1) < 1e-9 ? q : `${cf(b)}${q === "x" ? q : `(${q})`}`; };
/** a·f(b(x − h)) + k */
export const rule = (f: string, a: number, b: number, h = 0, k = 0) => { const i = ins(b, h), c = cf(a); return nb(`${c}${c && c !== M ? " " : ""}${f}${i === "x" ? " x" : `(${i})`}${k ? ` ${k < 0 ? M : "+"} ${imp(abs(k))}` : ""}`); };
export const W = (f: WaveF["f"], a: number, b: number, h = 0, k = 0): WaveF => ({ f, a, b, h, k });
export const rl = (w: WaveF) => rule(w.f, w.a, w.b, w.h, w.k);
export const Y = (e: string) => nb(`y = ${e}`), F = (e: string, f = "f") => nb(`${f}(x) = ${e}`);
/** the value of a wave, cleaned */
export const at = ({ f, a, b, h, k }: WaveF, x: number) => { const t = b * (x - h), c = Math.cos(t), v = f === "sin" ? Math.sin(t) : f === "cos" ? c : abs(c) < 1e-9 ? NaN : Math.sin(t) / c, y = a * v + k; return abs(y - Math.round(y)) < 1e-9 ? Math.round(y) + 0 : y; };

// ---- right triangles with whole sides: [short leg, long leg, hypotenuse] ----
export const T3: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
/** the exact sides of any angle θ with the ratios, from two legs and the hypotenuse */
export const rat = (f: Fn, o: number, a: number, h: number): number => ({ sin: o / h, cos: a / h, tan: o / a, csc: h / o, sec: h / a, cot: a / o })[f];
export const SAY: Record<Fn, string> = { sin: "opposite leg / hypotenuse", cos: "adjacent leg / hypotenuse", tan: "opposite leg / adjacent leg", csc: "hypotenuse / opposite leg", sec: "hypotenuse / adjacent leg", cot: "adjacent leg / opposite leg" };
export const REC: Record<Fn, Fn> = { sin: "csc", cos: "sec", tan: "cot", csc: "sin", sec: "cos", cot: "tan" };

// ---- the value of a text ----
const TK = /sin|cos|tan|csc|sec|cot|\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?|[²³]|[xθπ√°()+−×/]/g;
export function val7(t0: string, x = 0): number {
  const t = t0.replace(/\u00a0/g, " ").replace(/^(?:[a-zA-Z]\([a-z]\)|[yx]) = /, "").replace(/ (?:cm|m|in\.|ft|inches|feet|centimeters|meters)$/, ""), l = t.match(TK) ?? []; let i = 0, bad = l.join("") !== t.replace(/ /g, "");
  const atom = (): number => {
    const s = l[i++]; if (s === undefined) { bad = true; return NaN; } if (s === "(") { const v = sum(); if (l[i++] !== ")") bad = true; return v; }
    if (/^[sct]/.test(s)) { let v = atom(); if (l[i] === "°") { i++; v *= D2; } const g = fv(s as Fn, v / D2); return Number.isNaN(g) ? 1e99 : g; }
    if (s === "√") return Math.sqrt(atom()); if (s === "π") return PI; if (s === "x" || s === "θ") return x; if (/^\d/.test(s)) return Number(s.replace(/,/g, "")); bad = true; return NaN;
  };
  const pw = () => { let v = atom(); while (/^[²³°]$/.test(l[i] ?? "")) { const s = l[i++]; v = s === "°" ? v * D2 : v ** (s === "²" ? 2 : 3); } return v; };
  const near = () => { let v = pw(); while (i < l.length && !/^[+−×)]$/.test(l[i])) { if (l[i] === "/") { i++; v /= pw(); } else v *= pw(); } return v; };
  const prod = () => { let v = near(); while (l[i] === "×") { i++; v *= near(); } return v; };
  const sum = (): number => { let v: number; if (l[i] === M) { i++; v = -prod(); } else v = prod(); while (l[i] === "+" || l[i] === M) { const o = l[i++], w = prod(); v = o === "+" ? v + w : v - w; } return v; };
  const v = l.length ? sum() : NaN; return bad || i < l.length ? NaN : v;
}
export const same7 = (a: string, b: string) => a === b || [0.37, 1.13, 2.71].every((x) => { const p = val7(a, x), q = val7(b, x); return Number.isFinite(p) && Number.isFinite(q) && abs(p - q) < 1e-7 * Math.max(1, abs(p)); });

// ---- questions ----
/** a question with texts: real mistakes first, `more` only fills up, and no two options have the same value */
export const V = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, more: TC = [], x: Partial<Question> = {}): Question | undefined => {
  const out: TC = []; if (/NaN|undefined/.test(a)) return undefined;
  for (const o of [...shuffled(r, c), ...more]) if (out.length < 3 && o[0] && !/NaN|Infinity|undefined/.test(o[0]) && ![a, ...out.map(([t]) => t)].some((t) => same7(t, o[0]))) out.push(o);
  return out.length < 3 ? undefined : P0(r, l, q, a, out, why, x);
};
export const N = (r: Rnd, l: Level, q: string, a: number, c: NC, why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, l, q, a, c.filter(([v]) => Number.isFinite(v as number)), why, { below: false, ...o });
/** an angle in degrees as the answer */
export const deg = { f: dT, u: 10 };

// ---- pictures ----
type Pc = Partial<Question>;
export const tri = (w: number, h: number, o: object): Pc => ({ pic: { kind: "rtri", w, h, ...o } as CountPic });
export const uc = (d: number, o: object = {}): Pc => ({ pic: { kind: "ucirc", d, ...o } as CountPic });
/** graphs; the ticks are `st` wide, from n0 to n1 */
export const wp = (fs: WaveF[], n: XY, st: number, y: XY, o: { pts?: XY[]; asy?: number[]; mid?: number; sm?: true } = {}): CountPic => ({ kind: "wave", fs, n, st, xl: Array.from({ length: n[1] - n[0] + 1 }, (_, i) => (n[0] + i ? pT((n[0] + i) * st) : "0")), y, ...o }) as CountPic;
/** the window of a wave: its height with one line more, and two lines at least below and above 0 */
export const hi = (...w: WaveF[]): XY => [Math.min(-1, ...w.map((e) => e.k - abs(e.a) - 1)), Math.max(1, ...w.map((e) => e.k + abs(e.a) + 1))];
/** one wave over `p` periods, with ticks of a quarter of its period */
export const wv = (w: WaveF, p = 1.5, o: Parameters<typeof wp>[4] = {}): CountPic => wp([w], [0, Math.round(4 * p)], PI / 2 / w.b, hi(w), o);
/** a graph as an option, named by its first highest and lowest points from x = 0 on */
export const opt = (w: WaveF, n: XY, st: number, y: XY) => {
  const q = PI / 2 / w.b, top = (s: number) => { const o = w.f === "sin" ? (w.a * s > 0 ? q : 3 * q) : w.a * s > 0 ? 0 : 2 * q; let x = o + w.h; while (x < -1e-9) x += 4 * q; while (x - 4 * q > -1e-9) x -= 4 * q; return x; }, t = (s: number) => nb(`(${abs(top(s)) < 1e-9 ? "0" : pT(top(s))}, ${sZ(w.k + s * abs(w.a))})`);
  return { t: `First highest point ${t(1)}, first lowest point ${t(-1)}`, pic: wp([w], n, st, y, { sm: true }) };
};
/** a question whose options are graphs in the same window */
export const GQ = (r: Rnd, l: Level, q: string, a: WaveF, c: [WaveF, string][], why: string, n: XY, st: number) => {
  const all = [a, ...c.map(([w]) => w)], y = hi(...all), A = opt(a, n, st, y); if (y[1] - y[0] > 16) return undefined;
  return G(r, l, q, A, c.map(([w, t]) => [opt(w, n, st, y), t]), why);
};
export const gk = (o: object) => o as Parameters<typeof N0>[6];
