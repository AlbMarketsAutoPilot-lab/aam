// Algebra 2 Topic 6: what its chapters share: logarithms and powers as texts, the value of such a text (so that no two options are equal),
// questions with them, exponential and logarithmic graphs, and sequences as recursive rules and sums.
//   lg(2, 8) "log₂ 8", lg(10, "x + 1") "log(x + 1)", lg("e", 5) "ln 5", lg("b", 3) "log_b 3", lg(1/2, 8) "log_(1/2) 8"
import type { CountPic } from "../../render/art-count";
import type { Level, Question } from "../course";
import { shuffled, type Rnd } from "../gk";
import { marks } from "./rat04";
import { abs, graph, imp as imp0, isI, M, nb, P as P0, pt, sub, sZ, type TC, type XY } from "./shared";

// ---- texts ----
/** a whole number or a fraction; the shared one stops at the denominator 2,000 */
export const imp = (v: number) => { const d = 1 / v; return abs(d) > 2000 && abs(d - Math.round(d)) < 1e-4 ? `${v < 0 ? M : ""}1/${sZ(Math.round(abs(d)))}` : imp0(v); };
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** an exponent: ⁵, ⁻², ^(2/3), ^(x + 1); 1 is not written */
export const exS = (n: number | string) => (typeof n === "string" ? `^(${n})` : n === 1 ? "" : isI(n) ? (n < 0 ? "⁻" : "") + [...String(abs(n))].map((c) => UP[+c]).join("") : `^(${imp(n)})`);
/** a power; a fraction, a root or a number below 0 as its base gets parentheses */
export const pT = (b: number | string, n: number | string) => { const t = typeof b === "number" ? imp(b) : b; return nb((/^(?:[\d,.]+|[a-z])$/.test(t) ? t : `(${t})`) + exS(n)); };
export const LB = (b: number | string) => (b === 10 ? "log" : b === "e" ? "ln" : typeof b === "number" ? (isI(b) ? `log${sub(b)}` : `log_(${imp(b)})`) : b.length === 1 ? `log_${b}` : `log_(${b})`);
/** a logarithm; anything but a number, a letter or a simple root stands in parentheses */
export const lg = (b: number | string, a: number | string) => { const t = typeof a === "number" ? (isI(a) ? sZ(a) : imp(a)) : a; return nb(LB(b) + (/^(?:\d[\d,]*(?:\.\d+)?|[a-z]|[√∛](?:\d+|[a-z]))$/.test(t) ? ` ${t}` : `(${t})`)); };
/** n times a logarithm: "3 log₂ x", "log₂ x", "−2 ln 5", "1/2 log x" */
export const nl = (n: number, b: number | string, a: number | string) => nb(`${n === 1 ? "" : n === -1 ? M : `${imp(n)} `}${lg(b, a)}`);
/** a sum of such terms; `n` = 0 leaves one out, and a term without `a` is a number */
export const ls = (b: number | string, ...l: [number, (number | string)?][]) => nb(l.filter(([n]) => n).map(([n, a], i) => `${i ? ` ${n < 0 ? M : "+"} ` : n < 0 ? M : ""}${a === undefined ? imp(abs(n)) : nl(abs(n), b, a)}`).join(""));
/** a fraction of two texts */
export const ov = (a: string, b: string) => nb(`${/^[\d,]+$|^[a-z]$/.test(a) ? a : `(${a})`}/${/^[\d,]+$|^[a-z]$/.test(b) ? b : `(${b})`}`);
/** a × b^(x − h) + k */
export const ET = (a: number, b: number | string, h: number, k: number, v = "x") => nb(`${a === 1 ? "" : a === -1 ? M : `${sZ(a)}${b === "e" ? "" : " × "}`}${pT(b, h ? `${v} ${h < 0 ? "+" : M} ${abs(h)}` : v)}${k ? ` ${k < 0 ? M : "+"} ${sZ(abs(k))}` : ""}`);
/** a log_b(x − h) + k */
export const LT = (a: number, b: number | string, h: number, k: number, v = "x") => ls(b, [a, h ? `${v} ${h < 0 ? "+" : M} ${abs(h)}` : v], [k]);
/** 1,500 and 0.25 as they are */
export const de = (v: number) => { const [w, d] = String(Math.round(abs(v) * 1e6) / 1e6).split("."); return (v < 0 ? M : "") + sZ(+w) + (d ? `.${d}` : ""); };
export const rd = (v: number, p = 2) => Math.round(v * 10 ** p + 1e-9) / 10 ** p;

// ---- the value of a text ----
const TK = /log_\([^()]*\)|log_[a-z]|log[₀-₉]*|ln|\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|[⁴-⁹]√|⁻?[⁰¹²³⁴-⁹]+|[a-z√∛()+−×÷·/^]/g;
/** NaN for a text that is no expression; every letter but e has its own value, another one for k = 0, 1 and 2 */
export function val6(t0: string, k = 0): number {
  const t = t0.replace(/\u00a0/g, " ").replace(/^[a-z]\(x\) = /, ""), l = t.match(TK) ?? []; let i = 0, bad = l.join("") !== t.replace(/ /g, "");
  const sup = (s: string) => (s[0] === "⁻" ? -1 : 1) * Number([...s.replace("⁻", "")].map((c) => UP.indexOf(c)).join(""));
  const base = (): number => {
    const s = l[i++]; if (s === undefined) { bad = true; return NaN; }
    if (s === "(") { const v = sum(); if (l[i++] !== ")") bad = true; return v; }
    if (s === "ln") return Math.log(base());
    if (s.startsWith("log")) { const b = s === "log" ? 10 : s[3] === "_" ? val6(s.slice(4), k) : Number([...s.slice(3)].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join("")); return Math.log(base()) / Math.log(b); }
    if (s === "√") return Math.sqrt(base()); if (s === "∛") return Math.cbrt(base()); if (s.endsWith("√")) return base() ** (1 / UP.indexOf(s[0]));
    if (s === "e") return Math.E; if (/^[a-z]$/.test(s)) return 1.43 + ((s.charCodeAt(0) * (7 + 4 * k)) % 53) * 0.0837 + k * 0.41; if (/^\d/.test(s)) return Number(s.replace(/,/g, "")); bad = true; return NaN;
  };
  const pow = (): number => { let v = base(); const s = l[i]; if (s && /^[⁻⁰¹²³⁴-⁹]+$/.test(s)) { i++; v **= sup(s); } else if (s === "^") { i++; v **= base(); } return v; };
  const near = (): number => { let v = pow(); while (i < l.length && !/^[+−×÷·)]$/.test(l[i])) { if (l[i] === "/") { i++; v /= pow(); } else v *= pow(); } return v; };
  const prod = (): number => { let v = near(); while (/^[×÷·]$/.test(l[i] ?? "")) { const o = l[i++], w = near(); v = o === "÷" ? v / w : v * w; } return v; };
  const sum = (): number => { let v: number; if (l[i] === M) { i++; v = -prod(); } else v = prod(); while (l[i] === "+" || l[i] === M) { const o = l[i++], w = prod(); v = o === "+" ? v + w : v - w; } return v; };
  const v = l.length ? sum() : NaN; return bad || i < l.length ? NaN : v;
}
const cl = (a: number, b: number) => abs(a - b) < 1e-9 * Math.max(1, abs(a));
export const same6 = (a: string, b: string) => { if (a === b) return true; const l = [0, 1, 2].map((k) => [val6(a, k), val6(b, k)]).filter(([x, y]) => Number.isFinite(x) || Number.isFinite(y)); return l.length > 0 && l.every(([x, y]) => cl(x, y)); };
/** is an equation true (for all letters)? */
export const isTrue = (t: string) => { const [a, b] = t.split(/[\u00a0 ]=[\u00a0 ]/); return b !== undefined && same6(a, b); };

// ---- questions ----
/** a question with texts: real mistakes first, `more` only fills up, and no two options have the same value */
export const V = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, more: TC = [], x: Partial<Question> = {}): Question | undefined => {
  const out: TC = []; for (const o of [...shuffled(r, c), ...more]) if (out.length < 3 && o[0] && !/NaN|Infinity|undefined/.test(o[0]) && ![a, ...out.map(([t]) => t)].some((t) => same6(t, o[0]))) out.push(o);
  return out.length < 3 ? undefined : P0(r, l, q, a, out, why, x);
};
/** a question whose options are equations: no wrong one is true */
export const Eq = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string) => { const w = c.filter(([t]) => t !== a && !isTrue(t)), s = new Set(w.map(([t]) => t)); return s.size < 3 || s.size < w.length ? undefined : P0(r, l, q, a, w, why); };

// ---- graphs ----
/** the curve of a logarithm runs down (or up) to the edge of the picture beside its asymptote x = h: some more points there */
const steep = (c: XY[], f: (x: number) => number, h: number): XY[] => {
  const l = c.filter((p) => abs(p[0] - h) > 0.11), s = l.some((p) => p[0] > h) ? 1 : -1, xs = Array.from({ length: 24 }, (_, i) => h + s * 0.1 * 0.7 ** i), out: XY[] = [];
  for (const x of xs) { const y = f(x); if (!Number.isFinite(y) || abs(y) > 5) break; out.push([Math.round(x * 1e6) / 1e6, Math.round(y * 1000) / 1000]); } return s > 0 ? [...out.reverse(), ...l] : [...l, ...out];
};
/** a curve with its dashed asymptote y = `y` or x = `x`; an axis is not drawn once more */
export const curve = (f: (x: number) => number, as: { x?: number; y?: number }, pts?: XY[], sm?: true): CountPic => {
  const g = graph([f], { ...(pts ? { pts } : {}), ...(sm ? { sm } : {}) }) as Extract<CountPic, { kind: "win" }>;
  return { ...g, ...(as.x === undefined ? {} : { crv: [steep(g.crv[0], f, as.x)] }), one: true, ...(as.x || as.y ? { asy: { x: as.x ? [as.x] : [], ...(as.y ? { y: as.y } : {}) } } : {}) };
};
export const ef = (a: number, b: number, h: number, k: number) => (x: number) => { const y = a * b ** (x - h) + k; return abs(y - Math.round(y)) < 1e-9 ? Math.round(y) + 0 : y; };
export const lf = (a: number, b: number, h: number, k: number) => (x: number) => { if (x <= h + 1e-9) return NaN; const y = (a * Math.log(x - h)) / Math.log(b) + k; return abs(y - Math.round(y)) < 1e-9 ? Math.round(y) + 0 : y; };
/** two points with whole numbers on the graph */
export const two = (f: (x: number) => number): XY[] | undefined => { const p = marks(f); return p.length === 2 ? p : undefined; };
export const name = (p: XY[], as: { x?: number; y?: number }) => `Through ${pt(p[0])} and ${pt(p[1])}, close to ${as.x === undefined ? `y = ${sZ(as.y!)}` : `x = ${sZ(as.x)}`}`;

// ---- sequences ----
/** the first n terms: aₙ from the term before, the one before that and n */
export const seq = (s: number[], f: (a: number, n: number, b: number) => number, n: number) => { const l = [...s]; while (l.length < n) l.push(f(l[l.length - 1], l.length + 1, l[l.length - 2])); return l; };
export const A1 = "aₙ₋₁", A2 = "aₙ₋₂";
/** "a₁ = 3, aₙ = 2aₙ₋₁ + 1" */
export const rule = (s: number[], e: string) => `${s.map((v, i) => nb(`a${sub(i + 1)} = ${sZ(v)}`)).join(", ")}, ${nb(`aₙ = ${e}`)}`;
/** p·aₙ₋₁ + q */
export const pa = (p: number, q: number, dq = false) => nb(`${p === 1 ? "" : p === -1 ? M : dq ? de(p) : isI(p) ? sZ(p) : `(${imp(p)})`}${A1}${q ? ` ${q < 0 ? M : "+"} ${sZ(abs(q))}` : ""}`);
/** terms with their signs: "2 − 6 + 18" */
export const sumT = (l: number[]) => nb(l.map((v, i) => (i ? ` ${v < 0 ? M : "+"} ${imp(abs(v))}` : imp(v))).join(""));
