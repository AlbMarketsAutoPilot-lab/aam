// Algebra 2 Topic 3: what its chapters share: polynomials as lists of numbers, the highest exponent first ([1, 0, −7, 6] is x³ − 7x + 6),
// their texts, products and divisions, factors and zeros as texts, graphs, and the tables of both kinds of division.
import type { CountPic } from "../../render/art-count";
import type { Level, Question } from "../course";
import { clash } from "../distinct";

import { ex } from "../g8/shared";
import { type Rnd, shuffled } from "../gk";
import { br, ld, P as P0 } from "./quad02";
import { abs, gcd, graph, half, imp, isI, M, nb, pm, sZ, type TC, type XY } from "./shared";

export type Pl = number[];
const r6 = (v: number) => Math.round(v * 1e10) / 1e10 + 0;
// ---- working with them ----
export const trim = (p: Pl): Pl => { let i = 0; while (i < p.length - 1 && !p[i]) i++; return p.slice(i); };
export const ev = (p: Pl, x: number) => r6(p.reduce((s, c) => s * x + c, 0));
export const add = (...l: Pl[]): Pl => { const n = Math.max(...l.map((p) => p.length)), o = Array<number>(n).fill(0); for (const p of l) p.forEach((c, i) => { o[n - p.length + i] += c; }); return trim(o.map(r6)); };
export const sc = (k: number, p: Pl): Pl => p.map((c) => r6(k * c));
export const sub = (p: Pl, q: Pl) => add(p, sc(-1, q));
export const mu = (...f: Pl[]): Pl => f.reduce((p, q) => { const o = Array<number>(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { o[i + j] += a * b; })); return o.map(r6); });
/** a(x − p)(x − q)… multiplied out */
export const fromZ = (a: number, ...z: number[]) => mu([a], ...z.map((v) => [1, -v]));
/** the last row of synthetic division with c: the quotient and, at the end, the remainder */
export const syn = (p: Pl, c: number): Pl => { const o: Pl = []; let s = 0; for (const k of p) { s = s * c + k; o.push(r6(s)); } return o; };
/** [quotient, remainder] */
export const dv = (p: Pl, d: Pl): [Pl, Pl] => { const w = [...p], q: Pl = []; for (let i = 0; i + d.length <= p.length; i++) { const c = w[i] / d[0]; q.push(r6(c)); d.forEach((b, j) => { w[i + j] -= c * b; }); } return [q, trim(w.slice(q.length).map(r6))]; };
/** n over k */
export const ch = (n: number, k: number) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };
export const same = (p: Pl, q: Pl) => { const a = trim(p), b = trim(q); return a.length === b.length && a.every((c, i) => c === b[i]); };

// ---- texts ----
export const up = (n: number, v = "x") => (n === 0 ? "" : n === 1 ? v : v + ex(n));
/** one term: "−3x²" */
export const tm = (c: number, n: number, v = "x") => (n ? ld(c) + up(n, v) : imp(c));
/** terms in the order they stand in: [[number, "x²y"], …] */
export const sum = (l: [number, string][]) => { const t = l.filter(([c]) => c); return nb(!t.length ? "0" : t.map(([c, s], i) => (i ? ` ${c < 0 ? M : "+"} ${s ? ld(abs(c)) + s : imp(abs(c))}` : s ? ld(c) + s : imp(c))).join("")); };
export const T = (p: Pl, v = "x") => sum(p.map((c, i): [number, string] => [c, up(p.length - 1 - i, v)]));
export const B = (p: Pl, v = "x") => `(${T(p, v)})`;
/** in two letters, every term of the same degree: a³ − a²b + … */
export const T2 = (p: Pl, v: [string, string]) => sum(p.map((c, i): [number, string] => [c, up(p.length - 1 - i, v[0]) + up(i, v[1])]));
export const F = (e: string, f = "f") => nb(`${f}(x) = ${e}`);
/** the factor for the zero z */
export const fa = (z: number) => br(1, -z);
/** powers of factors: [["(x − 2)", 3], …] with a number in front */
export const pw = (a: number, l: [string, number][]) => ld(a) + l.map(([t, n]) => t + (n > 1 ? ex(n) : "")).join("");
/** a(x − p)²(x − q)…, zeros that come twice as a power */
export const FZ = (a: number, ...z: number[]) => { const m = new Map<number, number>(); for (const p of [...z].sort((x, y) => Number(y === 0) - Number(x === 0))) m.set(p, (m.get(p) ?? 0) + 1); return nb(pw(a, [...m].map(([p, n]): [string, number] => [fa(p), n]))); };
/** "−2, 3 and 5" in this order */
export const li = (l: (number | string)[]) => { const t = l.map((v) => (typeof v === "number" ? imp(v) : v)); return t.length < 2 ? t[0] : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`; };
export const up0 = (l: number[]) => [...new Set(l)].sort((a, b) => a - b);
/** ∛: a whole number whose cube is n, or 0 */
export const cr = (n: number) => { const c = Math.round(Math.cbrt(n)); return c ** 3 === n ? c : 0; };
export const sq = (n: number) => n >= 0 && isI(Math.sqrt(n));
export const cont = (p: Pl) => p.reduce((a, b) => gcd(a, abs(b)), 0);
const NM = ["the number without x", "the term with x"];
/** the same polynomial with one wrong sign */
export const flips = (p: Pl, v = "x"): TC => p.map((c, i): [string, string] => { const n = p.length - 1 - i; return [c ? T(p.map((d, j) => (j === i ? -d : d)), v) : "", `Check the sign of ${NM[n] ? NM[n].replace("x", v) : `the term with ${up(n, v)}`}.`]; });
/** the same polynomial with one number wrong by a little */
export const near = (p: Pl, r: Rnd, v = "x"): TC => shuffled(r, p.map((_, i) => i).slice(1)).map((i): [string, string] => { const n = p.length - 1 - i, d = half(r) ? 1 : -1; return [T(p.map((c, j) => (j === i ? c + d * (abs(c) > 9 ? 2 : 1) : c)), v), `Work out ${NM[n] ? NM[n].replace("x", v) : `the term with ${up(n, v)}`} once more.`]; });

// ---- questions ----
/** a question with texts: the mistakes of `c` come first, and `more` only fills up; no two options have the same value */
export const Q = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, more: TC = [], x: Partial<Question> = {}): Question | undefined => {
  const out: TC = []; for (const o of [...shuffled(r, c), ...more]) if (out.length < 3 && o[0] && o[0] !== "0" && !/NaN|Infinity|undefined/.test(o[0]) && !clash(o[0], a) && out.every(([t]) => !clash(t, o[0]))) out.push(o);
  return out.length < 3 ? undefined : P0(r, l, q, a, out, why, x);
};
export const WR = "The number is right, but its sign is wrong.";

// ---- graphs ----
/** the graph of f; its heights between `from` and `to` are all in the picture. undefined: it is too steep */
export const gr = (f: (x: number) => number, from: number, to: number, o: { pts?: XY[]; sm?: true; max?: number; x?: XY } = {}): CountPic | undefined => {
  let m = 0; for (let x = Math.min(from, 0); x <= Math.max(to, 0) + 1e-9; x += 0.05) m = Math.max(m, abs(f(x))); for (const [, y] of o.pts ?? []) m = Math.max(m, abs(y));
  const sy = [1, 2, 4, 5, 10, 20].find((s) => s <= (o.max ?? 20) && m <= 4.7 * s); return sy ? graph([f], { x: o.x ?? [-5, 5], y: [-5 * sy, 5 * sy], ...(sy > 1 ? { sy } : {}), ...(o.pts ? { pts: o.pts } : {}), ...(o.sm ? { sm: o.sm } : {}) }) : undefined;
};
/** what both ends do */
export const ENDS = ["Left up, right up", "Left down, right down", "Left down, right up", "Left up, right down"];
export const ends = (deg: number, a: number) => ENDS[deg % 2 ? (a > 0 ? 2 : 3) : a > 0 ? 0 : 1];

// ---- tables of division ----
/** synthetic division; `hide`: places "row,column" with a question mark (row 0 the numbers, 1 the products, 2 the sums; "c" the number on the left) */
export const synT = (p: Pl, c: number, hide: string[] = [], empty = false): CountPic => {
  const s = syn(p, c), t = (v: number, at: string) => (hide.includes(at) ? "?" : sZ(v));
  return { kind: "synd", c: hide.includes("c") ? "?" : sZ(c), rows: [p.map((v, i) => t(v, `0,${i}`)), p.map((_, i) => (!i || empty ? "" : t(s[i - 1] * c, `1,${i}`))), p.map((_, i) => (empty ? "" : t(s[i], `2,${i}`)))] } as CountPic;
};
/** long division with `n` steps written down; "?" stands for the last row */
export const longT = (p: Pl, d: Pl, n: number, ask = false): CountPic => {
  const cell = (c: number, i: number, first: boolean) => { const k = p.length - 1 - i, b = abs(c) === 1 && k ? "" : sZ(abs(c)); return `${first ? (c < 0 ? M : "") : c < 0 ? `${M} ` : "+ "}${b}${up(k)}`; };
  const rows: { at: number; c: string[]; line?: true }[] = [], w = [...p], q: string[] = []; 
  for (let s = 0; s < n; s++) {
    const c = w[s] / d[0], k = p.length - d.length - s; q.push(`${s ? (c < 0 ? `${M} ` : "+ ") : c < 0 ? M : ""}${abs(c) === 1 && k ? "" : sZ(abs(c))}${up(k)}`);
    const m = d.map((b) => b * c); rows.push({ at: s, c: m.map((v, j) => (j ? cell(v, s + j, false) : `${M}(${cell(v, s, true)}`) + (j === m.length - 1 ? ")" : "")), line: true }); m.forEach((v, j) => { w[s + j] -= v; });
    const to = Math.min(p.length, s + 1 + d.length), rest = w.slice(s + 1, to); rows.push({ at: s + 1, c: ask && s === n - 1 ? rest.map((_, j) => (j ? "" : "?")) : rest.map((v, j) => cell(v, s + 1 + j, j === 0)) });
  }
  return { kind: "ldiv", d: T(d).replace(/\u00a0/g, " "), q, p: p.map((c, i) => cell(c, i, i === 0)), rows } as CountPic;
};
/** Pascal's triangle from row 0 to row n; `ask`: [row, place] with a question mark */
export const pasT = (n: number, ask?: XY): CountPic => ({ kind: "pasc", rows: Array.from({ length: n + 1 }, (_, i) => Array.from({ length: i + 1 }, (_, k) => (ask && ask[0] === i && ask[1] === k ? "?" : String(ch(i, k))))) }) as CountPic;
export const pq = (v: number) => (v < 0 ? `(${imp(v)})` : imp(v));
export { pm };
